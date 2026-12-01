import Skeleton from "react-loading-skeleton";

type ProductsCardSkeletonProps = {
  count?: number;
};

const ProductsCardSkeleton = ({ count = 6}: ProductsCardSkeletonProps) => {
  return (
    <main className="grid grid-cols-3 gap-6 container mx-auto">
      {Array.from({ length: count }).map((_, index) =>( 
        <article key={index} className="cursor-pointer">
          <div className="relative overflow-hidden w-sm">
            <Skeleton height={200} baseColor="gray" borderRadius={10} />
          </div>
          <div className="flex flex-col justify-center items-center gap-y-1 mt-3">
            <Skeleton width={150} height={25} baseColor="gray" borderRadius={10}/>
            <Skeleton width={150} height={25} baseColor="gray" borderRadius={10}/>
          </div>
        </article>
      ))}
    </main>
  );
};

export default ProductsCardSkeleton;
