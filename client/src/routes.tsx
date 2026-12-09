// Library imports
import { createBrowserRouter, redirect } from "react-router";
import { lazy, Suspense } from "react";

// Local imports
import RootLayout from "./pages/RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Error from "./pages/Error";
// import Blog from "./pages/blogs/Blog"
// import BlogDetail from "./pages/blogs/BlogDetail"
// import BlogRootLayout from "./pages/blogs/BlogRootLayout"
const BlogRootLayout = lazy(() => import("./pages/blogs/BlogRootLayout"));
const Blog = lazy(() => import("./pages/blogs/Blog"));
const BlogDetail = lazy(() => import("./pages/blogs/BlogDetail"));

// import ProductRootLayout from "./pages/products/ProductRootLayout"
// import Product from "./pages/products/Product"
// import ProductDetail from "./pages/products/ProductDetail"
const ProductRootLayout = lazy(
  () => import("./pages/products/ProductRootLayout")
);
const Product = lazy(() => import("./pages/products/Product"));
const ProductDetail = lazy(() => import("./pages/products/ProductDetail"));

import AuthRootLayout from "@/pages/auth/AuthRootLayout";
// import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";

// loaders
import {
  blogInfiniteLoder,
  confirmLoader,
  homeLoader,
  loginLoader,
  newPasswordLoader,
  otpLoader,
  postLoader,
  productInfiniteLoader,
  productLoader,
  verifyLoader,
} from "./router/loader";
import {
  confirmAction,
  // favouriteAction,
  loginAction,
  logoutAction,
  newPasswordAction,
  otpAction,
  registerAction,
  resetAction,
  verifyAction,
} from "./router/action";
import Otp from "./pages/auth/Otp";
import ConfirmPassword from "./pages/auth/ConfirmPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";
import NewPassword from "./pages/auth/NewPassword";

const SuspenseFallback = () => <div className="text-center">Loading...</div>;
export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: Error,
    children: [
      {
        index: true,
        Component: Home,
        loader: homeLoader,
      },
      { path: "contact", Component: About },
      {
        path: "blogs",
        Component: () => (
          <Suspense fallback={<SuspenseFallback />}>
            <BlogRootLayout />
          </Suspense>
        ),
        // lazy: async () => {
        //   const mod = await import("./pages/blogs/BlogRootLayout")

        //   return { Component: mod.default }
        // },
        children: [
          {
            index: true,
            Component: () => (
              <Suspense fallback={<SuspenseFallback />}>
                <Blog />
              </Suspense>
            ),
            loader: blogInfiniteLoder,
          },
          {
            path: ":postId",
            Component: () => (
              <Suspense fallback={<SuspenseFallback />}>
                <BlogDetail />
              </Suspense>
            ),
            loader: postLoader,
          }, // blogs/1 => we got 1
        ],
      },
      {
        path: "products",
        Component: () => (
          <Suspense fallback={<SuspenseFallback />}>
            <ProductRootLayout />
          </Suspense>
        ),
        children: [
          {
            index: true,
            Component: () => (
              <Suspense fallback={<SuspenseFallback />}>
                <Product />
              </Suspense>
            ),
            loader: productInfiniteLoader,
          },
          {
            path: ":productId",
            Component: () => (
              <Suspense fallback={<SuspenseFallback />}>
                <ProductDetail />
              </Suspense>
            ),
            loader: productLoader,
            // action: favouriteAction,
          }, // blogs/1 => we got 1
        ],
      },
    ],
  },
  {
    path: "/register",
    Component: AuthRootLayout,
    children: [
      {
        index: true,
        Component: SignUp,
        loader: loginLoader,
        action: registerAction,
      },
      { path: "otp", Component: Otp, loader: otpLoader, action: otpAction },
      {
        path: "confirm-password",
        Component: ConfirmPassword,
        loader: confirmLoader,
        action: confirmAction,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
    loader: loginLoader,
    action: loginAction,
  },
  { path: "/logout", action: logoutAction, loader: () => redirect("/") },
  {
    path: "/reset",
    Component: AuthRootLayout,
    children: [
      { index: true, Component: ResetPassword, action: resetAction },
      {
        path: "verify",
        Component: VerifyOtp,
        loader: verifyLoader,
        action: verifyAction,
      },
      {
        path: "new-password",
        Component: NewPassword,
        loader: newPasswordLoader,
        action: newPasswordAction,
      },
    ],
  },
]);
