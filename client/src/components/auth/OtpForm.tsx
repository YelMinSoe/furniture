import { RefreshCwIcon } from "lucide-react";
import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmit, useActionData, useNavigation, Link } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Icons } from "../icons";

// Schemas
const FormSchema = z.object({
  otp: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
});

export function OtpForm() {
  const submit = useSubmit();
  const navigation = useNavigation();
  const actionData = useActionData() as { error?: string } | undefined;
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: "",
    },
  });
  //   OnSubmit
  function onSubmit(data: z.infer<typeof FormSchema>) {
    console.log(data);
    submit(data, { method: "post", action: "/register/otp" });
  }
  return (
    <form className="" onSubmit={handleSubmit(onSubmit)}>
      <Card className="mx-auto max-w-md">
        <CardHeader>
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
            <h1 className="text-xl font-bold">Welcome to Funiture Shop</h1>
          </div>
        </CardHeader>
        <CardContent className="mt-4">
          <Field>
            <div className="flex items-center justify-between"></div>
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <InputOTP
                  maxLength={6}
                  pattern={REGEXP_ONLY_DIGITS}
                  id="otp-verification"
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                >
                  <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator className="mx-2" />
                  <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              )}
            ></Controller>
            {errors.otp && (
              <p className="mb-2 text-sm text-red-500">{errors.otp.message}</p>
            )}
            {actionData && (
              <p className="text-xs text-red-400">{actionData?.error}</p>
            )}
          </Field>
          <FieldDescription>
            Please enter one-time password sent to your email
          </FieldDescription>
        </CardContent>
        <CardFooter>
          <Field>
            <Button type="submit" className="w-full">
              {navigation.state === "submitting" ? "Submitting" : "Verify"}
            </Button>
          </Field>
        </CardFooter>
      </Card>
    </form>
  );
}
