import { cn } from "cn";
import { useIsFetching, useMutation } from "@tanstack/react-query";
import type React from "react";
// Local imports
import { Icons } from "../icons";
import { Button } from "../ui/button";
import api from "@/api";
import { queryClient } from "@/api/query";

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
  const fetching = useIsFetching() > 0;
  let favourite = isFavourite;
  const { isPending, mutate } = useMutation({
    mutationFn: async () => {
      const data = {
        productId: +productId,
        favourite: !isFavourite,
      };
      const response = await api.patch("users/products/toggle-favourite", data);
      if (response.status !== 200) {
        console.log(response.data);
      }
      return response.data;
    },
    // onSuccess: () => {},
    // onError: () => {},
    // both success also fail
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", "detail", productId],
      });
    },
  });

  if (isPending || fetching) {
    favourite = !isFavourite;
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      title={favourite ? "Remove from favourite" : "Add to favourite"}
      className={cn("size-8 shrink-0 cursor-pointer", className)}
      {...props}
      onClick={() => mutate()}
    >
      <Icons.favorite
        className={cn(
          "size-5 transition-colors",
          favourite ? "fill-red-500 stroke-red-500" : "stroke-gray-500"
        )}
      />
    </Button>
  );
};

export default AddToFavorite;
