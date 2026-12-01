import { redirect } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { AxiosError } from "axios";

// Local imports
import api, { authApi } from "@/api";

// Log in Action
export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = request.formData();
  const authData = {
    phone: (await formData).get("phone"),
    password: (await formData).get("password"),
  };
  try {
    const response = await authApi.post("login", authData);
    if (response.status !== 200) {
      return { error: response.data || "Login Failed!" };
    }
    const redirectTo = new URL(request.url).searchParams.get("redirect") || "/";
    console.log("redirecting to:", redirectTo);
    return redirect(redirectTo);
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Login Failed!" };
    }
    throw error;
  }
};

// Log out Action
export const logoutAction = async () => {
  try {
    await api.post("logout");
    return redirect("/login");
  } catch (error) {
    console.log("Logout Error : ", error);
  }
};
