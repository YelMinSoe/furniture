import { authApi } from "@/api";
import useAuthStore, { Status } from "@/store/authStore";
import { redirect, type LoaderFunctionArgs } from "react-router";

import {
  categoryTypeQuery,
  onePostQuery,
  oneProductQuery,
  postInfiniteQuery,
  postQuery,
  productInfiniteQuery,
  productQuery,
  queryClient,
} from "@/api/query";
import { noop } from "@tanstack/react-query";

// export const homeLoader = async () => {
//   try {
//     const products = await api.get("users/products?limit=8");
//     const posts = await api.get("users/posts/infinite?limit=3");

//     // const [products, posts] = await Promise.all([
//     //   //run (call api )at the same time but should not use because of if refresh token is expired, it is refreshed at the same time
//     //   api.get("users/products?limit=8"),
//     //   api.get("users/posts/infinite?limit=3"),
//     // ]);

//     return { productData: products.data, postData: posts.data };
//   } catch (error) {
//     console.log("Home Loader error : ", error);
//   }
// };

export const homeLoader = async () => {
  queryClient.query(productQuery("?limit=8"));
  queryClient.query(postQuery("?limit=3"));
  return null;
};

// Login loader
export const loginLoader = async () => {
  try {
    const response = await authApi.get("auth-check");
    if (response.status !== 200) {
      return null;
    }
    return redirect("/");
  } catch (error) {
    console.log("Login Loader error : ", error);
  }
};

// Otp loader
export const otpLoader = async () => {
  const authStore = useAuthStore.getState();

  if (authStore.status !== Status.otp) {
    return redirect("/register");
  }
  return null;
};

// Confirm loader
export const confirmLoader = async () => {
  const authStore = useAuthStore.getState();

  if (authStore.status !== Status.confirm) {
    return redirect("/register");
  }
  return null;
};

export const blogInfiniteLoder = async () => {
  await queryClient.infiniteQuery(postInfiniteQuery());
  return null;
};

// post loader
export const postLoader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.postId) {
    throw new Error("No Post ID provided");
  }
  await queryClient.query(postQuery("?limit=6"));
  await queryClient.query(onePostQuery(Number(params.postId)));
  return { postId: params.postId };
};

// Product infinte loader

export const productInfiniteLoader = async () => {
  await queryClient.query(categoryTypeQuery());
  await queryClient.infiniteQuery(productInfiniteQuery()).catch(noop);
  return null;
};

//  Product loader
export const productLoader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.productId) {
    throw new Error("No Product ID provided");
  }
  await queryClient.query(productQuery("?limit=4"));
  await queryClient.query(oneProductQuery(Number(params.productId)));
  return { productId: params.productId };
};

// Verify otp loader
export const verifyLoader = async () => {
  const authStore = useAuthStore.getState();

  if (authStore.status !== Status.verify) {
    return redirect("/reset");
  }
  return null;
};

// New password loader
export const newPasswordLoader = async () => {
  const authStore = useAuthStore.getState();

  if (authStore.status !== Status.reset) {
    return redirect("/reset");
  }
  return null;
};
