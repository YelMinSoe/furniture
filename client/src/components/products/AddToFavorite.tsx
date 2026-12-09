import { cn } from "cn";
// Local imports
import { Icons } from "../icons";
import { Button } from "../ui/button";
import type React from "react";
import { useFetcher } from "react-router";

// types
interface FavoriteProps extends React.HtmlHTMLAttributes<HTMLButtonElement> {
  productId: string;
  rating: number;
  isFavourite: boolean;
}
const AddToFavorite = ({
  productId,
  // rating,
  isFavourite,
  className,
  ...props
}: FavoriteProps) => {
  const fetcher = useFetcher({ key: `product:${productId}` });

  // Optimistic update ui
  let favourite = isFavourite;
  if (fetcher.formData) {
    favourite = fetcher.formData.get("favourite") === "true";
  }
  return (
    <fetcher.Form method="post">
      <Button
        variant="secondary"
        size="icon"
        name="favourite"
        value={favourite ? "false" : "true"}
        title={favourite ? "Remove from favourite" : "Add to favourite"}
        className={cn("size-8 shrink-0 cursor-pointer", className)}
        {...props}
      >
        <Icons.favorite
          className={cn(
            "size-5 transition-colors",
            favourite ? "fill-red-500 stroke-red-500" : "stroke-gray-500"
          )}
        />
      </Button>
    </fetcher.Form>
  );
};

export default AddToFavorite;
