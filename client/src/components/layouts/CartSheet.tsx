// Local imports

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { Icons } from "../icons";
import { Badge } from "../ui/badge";
// import { cartItems } from "@/data/carts";
import { Separator } from "../ui/separator";
import { Link } from "react-router";
import { ScrollArea } from "../ui/scroll-area";
import CartItem from "../carts/CartItem";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

const CartSheet = () => {
  const itemCount = useCartStore((state) => state.getTotalItems());
  const amountTotal = useCartStore((state) => state.getTotalPrice());
  const { carts } = useCartStore();
  // const itemCount = 4;
  // const amountTotal = 190;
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
            {itemCount > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-3 -right-2 size-6 justify-center rounded-full bg-red-500 p-2.5 text-white"
              >
                {itemCount}
              </Badge>
            )}
            <Icons.cart className="size-4" aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent className="px-4 data-[side=right]:w-full">
          <SheetHeader className="mb-2">
            <SheetTitle>
              Cart {itemCount > 0 ? `- ${itemCount}` : ""}
            </SheetTitle>
          </SheetHeader>
          <Separator className="my-2" />

          {carts.length > 0 ? (
            <>
              <ScrollArea className="my-4 h-[68vh] pb-8">
                <div className="flex-1">
                  {carts.map((cart) => (
                    <CartItem cart={cart} />
                  ))}
                </div>
              </ScrollArea>

              <div className="space-y-4">
                <Separator />
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes</span>
                    <span>Calcuated at checkout</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span>{formatPrice(Number(amountTotal.toFixed(2)))}</span>
                  </div>
                </div>
                <SheetFooter>
                  <SheetClose asChild>
                    <Button type="submit" asChild>
                      <Link to="/checkout" aria-label="Check out">
                        Continue to checkout
                      </Link>
                    </Button>
                  </SheetClose>
                </SheetFooter>
              </div>
            </>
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
  );
};

export default CartSheet;
