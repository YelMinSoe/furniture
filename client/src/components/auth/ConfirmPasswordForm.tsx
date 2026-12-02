import { cn } from "cn";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Link, useActionData, useNavigation, useSubmit } from "react-router";

// Local imports
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
import { Icons } from "../icons";
import { PasswordInput } from "./PasswordInput";
import { useState } from "react";
import { Input } from "../ui/input";

// Schemas
// const passwordRules = z
//   .string()
//   .length(8, "Password must be 8 digits")
//   .regex(/^\d+$/, "Password must be numbers");
const FormSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be 8 digits")
    .max(8, "Password must be 8 digits")
    .regex(/^\d+$/, "Password must be numbers"),
  confirmPassword: z
    .string()
    .min(8, "Password must be 8 digits")
    .max(8, "Password must be 8 digits")
    .regex(/^\d+$/, "Password must be numbers"),
});
// .refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords do not match",
//   path: ["confirmPassword"],
// });

export function ConfirmPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [clientError, setClientError] = useState<string | null>(null);
  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData() as { error: string; message: string };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });
  //   OnSubmit
  const onSubmit = (values: z.infer<typeof FormSchema>) => {
    if (values.password !== values.confirmPassword) {
      setClientError("Passwords do not much");
      return;
    }
    setClientError(null);
    console.log(values);
    submit(values, { method: "post", action: "/register/confirm-password" }); // "." means current route because we using index : true in routes.tsx
  };
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <Link
              to="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <Icons.logo />
              </div>
              <span className="sr-only">Funiture Shop</span>
            </Link>
            <h1 className="text-xl font-bold">Please Confirm Your Password</h1>
            <FieldDescription>
              Password must be 8 digits long and contain only numbers
            </FieldDescription>
          </div>
          <Field>
            <FieldLabel htmlFor="phone">Password</FieldLabel>

            <PasswordInput
              {...register("password")}
              id="password"
              inputMode="numeric"
              required
            />
          </Field>
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
            <PasswordInput
              {...register("confirmPassword")}
              id="confirmPassword"
              inputMode="numeric"
              required
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
          </Field>
          {actionData && (
            <div className="">
              <p className="text-xs text-red-400">{actionData?.message}</p>
              <Link
                to="/register"
                className="text-sm underline underline-offset-4"
              >
                Go back to register
              </Link>
            </div>
          )}
          {clientError && <p className="text-xs text-red-400">{clientError}</p>}

          <Field>
            <Button type="submit">
              {navigation.state === "submitting" ? "Submitting..." : "Sign Up"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
