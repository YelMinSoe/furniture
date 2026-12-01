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
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export default CartSheet
