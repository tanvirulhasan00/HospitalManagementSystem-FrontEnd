import ThemeToggler from "~/components/dark-mode/mode-toggler";
import { LogIn } from "lucide-react";
import { LoginForm } from "~/components/route-components/auth/login-form";
import { Form, redirect } from "react-router";
import type { Route } from "./+types/login";
import { LoginCon } from "~/redux/data/login-controller";
import type { LoginReq } from "~/components/types";
import { tokenCookie, userIdCookie } from "cookie.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login | HMS" },
    {
      name: "description",
      content: "Welcome to Tanvirul's digital world!",
    },
  ];
}

export const loader = async ({ request }: Route.LoaderArgs) => {
  const cookieHeader = request.headers.get("Cookie");
  const token = (await tokenCookie.parse(cookieHeader)) || null;
  if (token) {
    return redirect("/dashboard");
  }
};

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const userName = formData.get("userName") as string;
  const password = formData.get("password") as string;
  const rememberMe = formData.get("rememberMe") === "on";

  let loginRes;
  if (userName && password) {
    loginRes = await LoginCon({
      userName,
      password,
      rememberMe,
    } as LoginReq);

    if (loginRes?.success) {
      const expireAt = new Date(loginRes.result.tokenExpire).getTime();
      const now = Date.now();
      const maxAgeSeconds = Math.floor((expireAt - now) / 1000);

      return redirect("/dashboard", {
        headers: {
          "Set-Cookie": [
            await tokenCookie.serialize(loginRes.result.token, {
              maxAge: maxAgeSeconds,
            }),
            await userIdCookie.serialize(loginRes.result.userId, {
              maxAge: maxAgeSeconds,
            }),
          ].join(", "),
        },
      });
    }
  }

  return loginRes;
}

const Login = ({ actionData }: Route.ComponentProps) => {
  console.log("from com", actionData);
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <LogIn className="size-4" />
            </div>
            Hospital Management System.
            <ThemeToggler />
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <Form action="/auth/login" method="post" className="w-full max-w-xs">
            <LoginForm />
          </Form>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="/asset.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
};

export default Login;
