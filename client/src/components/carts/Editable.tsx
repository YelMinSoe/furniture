/* eslint-disable react-hooks/incompatible-library */
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
// import { toast } from "sonner";
import { Button } from "../ui/button";
import { Icons } from "../icons";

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
interface EditableProps {
  quantity: number;
  onUpdate: (quantity: number) => void;
  onDelete: () => void;
}

const Editable = ({ quantity, onUpdate, onDelete }: EditableProps) => {
  const {
    // register,
    // handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<z.infer<typeof quantitySchema>>({
    resolver: zodResolver(quantitySchema),
    defaultValues: {
      quantity: quantity.toString(),
    },
  });
  // const onSubmit = (values: z.infer<typeof quantitySchema>) => {
  //   toast.success("Added to cart");
  // };
  const currentQuantity = Number(watch("quantity"));
  // decrease
  const handleDecrease = () => {
    const newQuantity = Math.max(currentQuantity - 1, 0); // Mininum limit 0;
    setValue("quantity", newQuantity.toString(), { shouldValidate: true });
    onUpdate(newQuantity);
  };
  // increase
  const handleIncrease = () => {
    const newQuantity = Math.min(currentQuantity + 1, 9999); // Mininum limit 0;
    setValue("quantity", newQuantity.toString(), { shouldValidate: true });
    onUpdate(newQuantity);
  };
  return (
    <form
      className="flex w-full justify-between"
      // onSubmit={handleSubmit(onSubmit)}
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
          disabled={currentQuantity === 0}
        >
          <Icons.minus className="size-3" naria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>

        <input
          type="number"
          min={0}
          defaultValue={1}
          aria-label="Quantity"
          inputMode="numeric" // mobile phone
          className="h-8 w-16 [appearance:textfield] rounded-none text-center [&::-webkit-inner-spin-button]:appearance-none" //[appearance:textfield] that remove default increase and decrease button in input text
        />

        <Button
          type="button"
          aria-label="Increase quantity"
          className="size-8 shrink-0 cursor-pointer rounded-l-none"
          variant="outline"
          onClick={handleIncrease}
          disabled={currentQuantity === 9999}
        >
          <Icons.plus className="size-3" aria-hidden="true" />
          <span className="sr-only">Remove one item</span>
        </Button>
      </div>
      {errors.quantity && (
        <p className="text-red-500">{errors.quantity.message}</p>
      )}

      {/* Actions */}

      <Button
        type="button"
        className="size-8"
        aria-label="Delete cart item"
        variant="outline"
        onClick={onDelete}
      >
        <Icons.trash className="size-3" aria-hidden="true" />
        <span className="sr-only"></span>
      </Button>
    </form>
  );
};

export default Editable;
