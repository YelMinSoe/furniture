/* eslint-disable react-hooks/incompatible-library */
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { toast } from "sonner";
import { Button } from "../ui/button";
import { Icons } from "../icons";
import { cn } from "cn";
import { useCartStore } from "@/store/cartStore";
import { useEffect } from "react";

// Local imports

// zod
const quantitySchema = z.object({
  quantity: z
    .string()
    .min(1, "Must not be empty")
    .max(4, "Too Many! Is it real?")
    .regex(/^\d+$/, "Must be a number"),
});
// types
interface ShowBuyNowProps {
  canBuy: boolean;
  onHandleCart: (quantity: number) => void;
  idInCart: number;
}

const AddToCardForm = ({ canBuy, onHandleCart, idInCart }: ShowBuyNowProps) => {
  const cartItem = useCartStore((state) =>
    state.carts.find((item) => item.id === idInCart)
  );
  const {
    // register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<z.infer<typeof quantitySchema>>({
    resolver: zodResolver(quantitySchema),
    defaultValues: {
      quantity: cartItem ? cartItem.quantity.toString() : "1",
    },
  });

  const currentQuantity = Number(watch("quantity"));

  // To update ui
  useEffect(() => {
    if (cartItem) {
      setValue("quantity", cartItem.quantity.toString(), {
        shouldValidate: true,
      });
    }
  }, [cartItem, setValue]);

  // decrease
  const handleDecrease = () => {
    const newQuantity = Math.max(currentQuantity - 1, 0); // Mininum limit 0;
    setValue("quantity", newQuantity.toString(), { shouldValidate: true });
  };
  // increase
  const handleIncrease = () => {
    const newQuantity = Math.min(currentQuantity + 1, 9999); // Mininum limit 0;
    setValue("quantity", newQuantity.toString(), { shouldValidate: true });
  };
  const onSubmit = (values: z.infer<typeof quantitySchema>) => {
    onHandleCart(Number(values.quantity));
    toast.success(
      cartItem
        ? "Updated cart successfully"
        : "Product is added to cart successfully"
    );
  };
  return (
    <form
      className="flex w-fit max-w-65 flex-col"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Quantity stepper */}
      <div className="flex items-center">
        <Button
          type="button"
          aria-label="Decrease quantity"
          className="size-8 shrink-0 cursor-pointer rounded-r-none"
          variant="outline"
          size="icon"
          onClick={handleDecrease}
          disabled={currentQuantity <= 1}
        >
          <Icons.minus className="size-3" naria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>

        <input
          type="number"
          min={1}
          max={9999}
          defaultValue={1}
          aria-label="Quantity"
          inputMode="numeric" // mobile phone
          className="h-8 w-16 [appearance:textfield] rounded-none text-center [&::-webkit-inner-spin-button]:appearance-none"
        />

        <Button
          type="button"
          aria-label="Increase quantity"
          className="size-8 shrink-0 cursor-pointer rounded-l-none"
          variant="outline"
          onClick={handleIncrease}
          disabled={currentQuantity >= 9999}
        >
          <Icons.plus className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>
      </div>
      {errors.quantity && (
        <p className="text-red-500">{errors.quantity.message}</p>
      )}

      {/* Actions */}
      <div className="mt-3 flex items-center space-x-5">
        <Button
          type="button"
          className={cn(
            "w-full cursor-pointer bg-own font-bold",
            !canBuy && "bg-slate-300"
          )}
          aria-label="Buy now"
        >
          Buy now
        </Button>
        <Button
          type="button"
          variant={canBuy ? "outline" : "default"}
          className="w-full cursor-pointer font-semibold"
        >
          {cartItem ? "Update cart" : "Add to cart"}
        </Button>
      </div>
    </form>
  );
};

export default AddToCardForm;
