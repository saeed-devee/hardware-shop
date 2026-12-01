import ProductsCard from "../productsCard/ProductsCard";

const SpecialProducts = () => {
  return (
    <section className="mt-15">
      <div className="mb-12">
        <h4 className="font-bold text-2xl font-yekanBakh text-center">
          محصولات ویژه
        </h4>
        <p className="text-center mt-2">
          لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده
          از طراحان گرافیک است.
        </p>
      </div>
      <ProductsCard />
    </section>
  );
};

export default SpecialProducts;
