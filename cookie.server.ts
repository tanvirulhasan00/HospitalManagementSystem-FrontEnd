import { createCookie } from "react-router";

export const tokenCookie = createCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  //maxAge: 60 * 60 * 24 * 7, // 7 days
});

export const userIdCookie = createCookie("userId", {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  //maxAge: 60 * 60 * 24 * 7, // 7 days
});
