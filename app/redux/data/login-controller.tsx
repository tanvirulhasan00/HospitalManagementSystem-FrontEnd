import axios from "axios";
import { baseUrl } from "~/components/data";
import type { LoginReq } from "~/components/types";

export const LoginCon = async (req: LoginReq) => {
  try {
    const { data } = await axios.post(`${baseUrl}/api/v1/auth/login`, req, {
      headers: {
        Accept: "text/plain",
        "Content-Type": "application/json",
      },
    });
    return data; // your user data
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      if (error.code === "ERR_NETWORK") {
        console.error("Network error – server unreachable or CORS issue");
      } else {
        console.error("Axios error:", error.response?.data || error.message);
      }
    } else {
      console.error("Unexpected error:", error);
    }
    return error;
  }
};
