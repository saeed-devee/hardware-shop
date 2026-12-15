import CasePlan from "./CasePlan";
import usePlans from "../../../hooks/queries/usePlans";
import ProductsCardSkeleton from "../../ui/ProductsCardSkeleton/ProductsCardSkeleton";

const CasePlans = () => {
  const {data, isPending, isError} = usePlans();

  if (isPending) {
    return <ProductsCardSkeleton count={6} />;
  }

  if (isError) {
    return <p role="alert">دریافت پلن‌ها ناموفق بود.</p>;
  }

  return (
    <main className="max-h-screen container mx-auto mt-12 mb-4 pb-4">
      <section className="flex flex-col gap-4">
        <header className="flex flex-col items-center gap-4">
          <h5>مثل یه حرفه ای بازی کن!</h5>
          <h1>کیس های آماده</h1>
          <p>
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است.
          </p>
        </header>
        <article className="pt-12 flex justify-center items-center space-x-16">
            {data?.map((plan) => (
              <CasePlan key={plan.id} id={plan.id} title={plan.title} billingPeriod={plan.billingPeriod} cpu={plan.cpu} ram={plan.ram} gpu={plan.gpu} ssd={plan.ssd} price={plan.price}/>
            ))}
        </article>
      </section>
    </main>
  );
};

export default CasePlans;
