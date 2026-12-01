import useProducts from "../../../hooks/queries/useProducts";
import ProductCard from "./ProductCard";
import ProductsCardSkeleton from "../../ui/ProductsCardSkeleton/ProductsCardSkeleton";

const ProductsCard = () => {
  const { data, isPending, isError } = useProducts();

  if (isPending) {
    return <ProductsCardSkeleton count={6} />;
  }

  if (isError) {
    return <p>خطا در دریافت محصولات</p>;
  }
  return (
    <main className="grid grid-cols-3 gap-6 container mx-auto pb-10">
      {data.map((product) => (
       <ProductCard key={product.id} product={product} />
      ))}
    </main>
  );
};

export default ProductsCard;
