// Local imports
import { formatPrice } from "@/lib/utils"
import type { Cart } from "@/types/type"
import { Separator } from "../ui/separator"
import Editable from "./Editable"

// types
interface CartProps {
  cart: Cart
}
const CartItem = ({ cart }: CartProps) => {
  return (
    <div className="mt-4 space-y-3">
      <div className="mt-4 mb-2 flex gap-4">
        <img
          src={cart.image.url}
          alt="cart pic"
          className="w-16 object-cover"
        />
        <div className="flex flex-col space-y-1">
          <span className="line-clamp-1 text-sm font-medium">{cart.name}</span>
          <span className="text-xs text-muted-foreground">
            {formatPrice(cart.price)} x {cart.quantity} ={" "}
            {formatPrice(cart.price * cart.quantity)}
          </span>
          <span className="line-clamp-1 text-xs text-muted-foreground capitalize">
            {`${cart.category} / ${cart.subcategory}`}
          </span>
        </div>
      </div>
      <Editable />
      <Separator className="mb-4" />
    </div>
  )
}

export default CartItem
