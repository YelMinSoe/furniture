// Library imports
import { Link } from "react-router";

// Local imports
import type { Product } from "@/types/type";
import { Icons } from "../icons";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AspectRatio } from "../ui/aspect-ratio";
import { Button } from "../ui/button";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

// types
interface ProductProps extends React.HtmlHTMLAttributes<HTMLDivElement> {
  product: Product;
}

const imageUrl = import.meta.env.VITE_IMG_URL;

const ProductCard = ({ product, className }: ProductProps) => {
  const { carts, addItem } = useCartStore();
  const cartItem = carts.find((item) => item.id === product.id);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0].path,
      quantity: 1,
    });
  };
  return (
    <Card
      className={cn(
        "size-full overflow-hidden rounded-lg shadow-md",
        className
      )}
    >
      <Link to={`/products/${product.id}`} aria-label={product.name}>
        <CardHeader className="border-b p-0">
          <AspectRatio ratio={1 / 1} className="bg-muted">
            <img
              src={imageUrl + product.images[0].path}
              alt="product image"
              className="size-full object-contain"
              loading="lazy"
              decoding="async"
            />
          </AspectRatio>
        </CardHeader>
      </Link>
      <CardContent className="space-y-1.5 p-4">
        <CardTitle>{product.name}</CardTitle>
        <CardDescription className="line-clamp-1">
          {formatPrice(product.price)}
          {product.discount > 0 && (
            <span className="ml-2 font-extralight line-through">
              {formatPrice(product.discount)}
            </span>
          )}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-1">
        {product.status === "INACTIVE" ? (
          <Button
            size="sm"
            disabled={true}
            aria-label="Sold out"
            className="h-8 w-full cursor-pointer rounded-sm font-bold"
          >
            Sold Out
          </Button>
        ) : (
          <Button
            size="sm"
            className="h-8 w-full cursor-pointer rounded-sm bg-own font-bold"
            onClick={handleAddToCart}
            disabled={!!cartItem}
          >
            {!cartItem && <Icons.addToCart className="" />}{" "}
            {!cartItem ? "Add to cart" : "Added to cart"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
