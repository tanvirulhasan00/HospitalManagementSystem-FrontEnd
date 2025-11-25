import { tokenCookie } from "cookie.server";
import { redirect, type LoaderFunctionArgs } from "react-router";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const cookieHeader = request.headers.get("Cookie");
  const token = (await tokenCookie.parse(cookieHeader)) || null;
  console.log("token", token);
  if (!token) {
    return redirect("/auth/login");
  } else {
    return redirect("/dashboard");
  }
};
