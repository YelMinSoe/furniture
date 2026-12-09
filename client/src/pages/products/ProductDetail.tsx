import { useLoaderData, useNavigate } from "react-router";
import Autoplay from "embla-carousel-autoplay";

// Local imports
// import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import ProductCard from "@/components/products/ProductCard";
import { Icons } from "@/components/icons";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import Rating from "@/components/products/Rating";
// import AddToFavorite from "@/components/products/AddToFavorite";
import AddToFavorite from "@/components/products/TanstackOptimistic";
import AddToCardForm from "@/components/products/AddToCardForm";
import { useSuspenseQuery } from "@tanstack/react-query";
import { oneProductQuery, productQuery } from "@/api/query";
import type { Image, Product } from "@/types/type";
import { useCartStore } from "@/store/cartStore";
// import { productInfiniteLoader } from "../../router/loader/index";

const imgUrl = import.meta.env.VITE_IMG_URL;

const ProductDetail = () => {
  // const { productId } = useParams()
  // const product = products.find((product) => product.id === productId)
  const navigate = useNavigate();
  const { productId } = useLoaderData();
  const { data: productData } = useSuspenseQuery(productQuery("?limit=4"));
  const { data: productDetail } = useSuspenseQuery(oneProductQuery(productId));
  const { addItem } = useCartStore();

  // Handle  cart
  const handleCart = (quantity: number) => {
    addItem({
      id: productDetail.product?.id,
      name: productDetail.product?.name,
      price: productDetail.product?.price,
      image: productDetail.product?.images[0].path,
      quantity: 1,
    });
  };
  return (
    <div className="container mx-auto px-4 md:px-0">
      <Button className="mt-8" variant="outline" onClick={() => navigate(-1)}>
        {" "}
        // why -1? because of current page is 1.
        <Icons.back /> All Products
        {/* <Link to="/products">
        </Link> */}
      </Button>
      <section className="my-6 flex flex-col gap-16 md:flex-row md:gap-16">
        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
            }),
          ]}
          className="w-full md:w-1/2"
        >
          <CarouselContent>
            {productDetail.product?.images.map(
              (image: Image, index: number) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <img
                      src={imgUrl + image.path}
                      alt={productDetail.product.name}
                      className="size-full rounded-md object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </CarouselItem>
              )
            )}
          </CarouselContent>
        </Carousel>
        <Separator className="mt-4 md:hidden" />
        <div className="flex flex-col gap-4 md:w-1/2">
          <div className="space-y-0.5">
            <h2 className="mb-2 line-clamp-1 text-2xl font-bold">
              {productDetail.product?.name}
            </h2>
            <p className="text-base text-muted-foreground">
              {formatPrice(Number(productDetail.product?.price))}
            </p>
          </div>
          <Separator className="my-1.5" />
          <p className="text-base text-muted-foreground">
            {productDetail.product?.inventory} in stock
          </p>
          <div className="flex items-center justify-between">
            <Rating rating={Number(productDetail.product?.rating)} />
            <AddToFavorite
              productId={String(productDetail.product?.id)}
              rating={Number(productDetail.product?.rating)}
              isFavourite={productDetail.product.users.length === 1}
            />
          </div>
          <AddToCardForm
            canBuy={productDetail.product?.status === "ACTIVE" ? true : false}
            onHandleCart={handleCart}
            idInCart={productDetail.product?.id}
          />
          <Separator className="my-5" />
          <Accordion
            type="multiple"
            defaultValue={["shipping"]}
            className="max-w-lg"
          >
            <AccordionItem value="shipping" className="border-none">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent>
                {productDetail.product?.description ??
                  "No description is available for this product"}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
      <section className="space-y-6 overflow-hidden">
        <h2 className="line-clamp-1 text-2xl font-bold">
          More Products From Funiture Shop
        </h2>
        <ScrollArea className="w-full rounded-md border pb-8 whitespace-nowrap lg:w-full">
          <div className="flex w-max gap-4 space-x-4 p-4">
            {productData.products.slice(0, 5).map((item: Product) => (
              <ProductCard product={item} key={item.id} className="min-w-65" />
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </section>
    </div>
  );
};

export default ProductDetail;
