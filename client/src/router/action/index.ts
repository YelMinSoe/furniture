import { redirect } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { AxiosError } from "axios";

// Local imports
import api, { authApi } from "@/api";
import useAuthStore, { Status } from "@/store/authStore";
import { queryClient } from "@/api/query";

// Log in Action
export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);
  // const authData = {
  //   phone: (await formData).get("phone"),
  //   password: (await formData).get("password"),
  // };
  try {
    const response = await authApi.post("login", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Login Failed!" };
    }

    // Fetch Method
    // const response = fetch(`${import.meta.env.VITE_API_URL}login`, {
    //   method: "post",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    //   body: JSON.stringify(credentials),
    //   credentials: "include",
    // });
    const redirectTo = new URL(request.url).searchParams.get("redirect") || "/";
    console.log("redirecting to:", redirectTo);
    return redirect(redirectTo);
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Login Failed!" };
    } else {
      throw error;
    }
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

// Register Action
export const registerAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);

  try {
    const response = await authApi.post("register", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Sending OTP Failed!" };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.otp);

    return redirect("/register/otp");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Sending OTP Failed!" };
    } else {
      throw error;
    }
  }
};

// OTP action
export const otpAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = {
    phone: authStore.phone,
    otp: formData.get("otp"),
    token: authStore.token,
  };
  try {
    const response = await authApi.post("verify-otp", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Verify OTP Failed!" };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.confirm);

    return redirect("/register/confirm-password");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Verifying OTP Failed!" };
    } else {
      throw error;
    }
  }
};

// Confirm Action
export const confirmAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = {
    phone: authStore.phone,
    password: formData.get("password"),
    token: authStore.token,
  };
  try {
    const response = await authApi.post("confirm-password", credentials);
    if (response.status !== 201) {
      return { error: response.data || "Registration Failed!" };
    }

    authStore.clearAuth();
    return redirect("/");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Registration Failed!" };
    } else {
      throw error;
    }
  }
};

// Favourite action
export const favouriteAction = async ({
  request,
  params,
}: ActionFunctionArgs) => {
  const formData = await request.formData();

  if (!params.productId) {
    throw new Error("No Product ID provided");
  }

  const data = {
    productId: Number(params.productId),
    favourite: formData.get("favourite") === "true",
  };
  try {
    const response = await api.patch("users/products/toggle-favourite", data);
    if (response.status !== 200) {
      return { error: response.data || "Setting Favourite Failed!" };
    }
    // to change ui or call api in that page
    await queryClient.invalidateQueries({
      queryKey: ["products", "detail", params.productId],
    });
    return null;
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Setting Favourite Failed!" };
    } else {
      throw error;
    }
  }
};

// Reset action
export const resetAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);

  try {
    const response = await authApi.post("forget-password", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Sending OTP Failed!" };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.verify);
    return redirect("/reset/verify");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Sending OTP Failed!" };
    } else {
      throw error;
    }
  }
};

// Verify otp action
export const verifyAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = {
    phone: authStore.phone,
    otp: formData.get("otp"),
    token: authStore.token,
  };
  try {
    const response = await authApi.post("verify", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Verify OTP Failed!" };
    }

    authStore.setAuth(response.data.phone, response.data.token, Status.reset);

    return redirect("/reset/new-password");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Verifying OTP Failed!" };
    } else {
      throw error;
    }
  }
};

// New password action

export const newPasswordAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = {
    phone: authStore.phone,
    password: formData.get("password"),
    token: authStore.token,
  };
  try {
    const response = await authApi.post("reset-password", credentials);
    if (response.status !== 200) {
      return { error: response.data || "Resetting Failed!" };
    }

    authStore.clearAuth();
    return redirect("/");
  } catch (error) {
    if (error instanceof AxiosError) {
      return error.response?.data || { error: "Resetting Failed!" };
    } else {
      throw error;
    }
  }
};
