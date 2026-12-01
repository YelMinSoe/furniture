// Local imports

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "../ui/button"
import { Icons } from "../icons"
import { Badge } from "../ui/badge"
import { cartItems } from "@/data/carts"
import { Separator } from "../ui/separator"

const CartSheet = () => {
  const itemCount = 4
  const amountTotal = 190
  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            className="relative"
            aria-label="Open cart"
            variant="outline"
            size="icon"
          >
            <Badge
              variant="destructive"
              className="absolute -top-3 -right-2 size-6 justify-center rounded-full bg-red-500 p-2.5 text-white"
            >
              {itemCount}
            </Badge>
            <Icons.cart className="size-4" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent className="data-[side=right]:w-full">
          <SheetHeader className="mb-2">
            <SheetTitle>Cart - {itemCount}</SheetTitle>
          </SheetHeader>
          <Separator />
          {cartItems.length > 0 ? (
            <></>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center">
              <Icons.cart className="mb-4 size-16 text-muted-foreground" />
              <div className="font-medium text-muted-foreground">
                Your cart is empty
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default CartSheet
