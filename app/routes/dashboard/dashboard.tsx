import { tokenCookie, userIdCookie } from "cookie.server";
import { Outlet, redirect, type LoaderFunctionArgs } from "react-router";

import DashboardComponent from "~/components/route-components/dashboard/DashboardComponent";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const cookieHeader = request.headers.get("Cookie");
  const token = (await tokenCookie.parse(cookieHeader)) || null;
  if (!token) {
    return redirect("/auth/login");
  }
  return null;
};

export async function action() {
  return redirect("/auth/login", {
    headers: {
      "Set-Cookie": [
        await tokenCookie.serialize("", {
          maxAge: 0,
        }),
        await userIdCookie.serialize("", {
          maxAge: 0,
        }),
      ].join(", "),
    },
  });
}

const Dashboard = () => {
  return (
    <DashboardComponent>
      <Outlet />
    </DashboardComponent>
  );
};

export default Dashboard;
