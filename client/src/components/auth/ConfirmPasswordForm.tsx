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
  FieldSeparator,
} from "@/components/ui/field";
// import { Input } from "@/components/ui/input";
import { Icons } from "../icons";
import { PasswordInput } from "./PasswordInput";

// Schemas
const passwordRules = z
  .string()
  .length(8, "Password must be 8 digits")
  .regex(/^\d+$/, "Password must be numbers");
const FormSchema = z
  .object({
    password: passwordRules,
    confirmPassword: passwordRules,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export function ConfirmPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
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
    // console.log(values);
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
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
            <PasswordInput
              {...register("confirmPassword")}
              id="confirmPassword"
              inputMode="numeric"
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">
                {errors.confirmPassword.message}
              </p>
            )}
            {actionData && (
              <p className="text-xs text-red-400">{actionData?.error}</p>
            )}
          </Field>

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
