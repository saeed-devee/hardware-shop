import type { PlanCardProps } from "../../../types/types";

const CasePlan = ({
  id,
  title,
  price,
  billingPeriod,
  cpu,
  ram,
  gpu,
  ssd,
}: PlanCardProps) => {
  const isPremium = id === "gaming-basic-3";

  return (
    <div
      className={`group relative flex flex-col justify-between h-110 mt-20 py-5 border border-gray-100/40 rounded-lg transition-colors duration-300 ease-in-out hover:border-accent-color 
    ${
      isPremium
        ? "border-2 border-accent-color bg-accent-color/10 scale-105"
        : "border border-gray-100/40 hover:border-accent-color"
    }`}
    >
      <header className="px-10">
        <h2 className="absolute -top-15 left-16 translate-y-15 text-center text-2xl font-bold tracking-wide opacity-0 invisible transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-hover:visible">
          {title}
        </h2>
        <p className="mt-2 font-semibold">
          {price.toLocaleString("fa-IR")} تومان / {billingPeriod}
        </p>
      </header>

      <ul className="px-5 flex flex-col items-center justify-center gap-y-7 *:border-b *:border-b-gray-600 *:">
        <li className="w-full text-center font-semibold text-base">{cpu}</li>
        <li className="w-full text-center font-semibold text-base">{ram}</li>
        <li className="w-full text-center font-semibold text-base">{gpu}</li>
        <li className="w-full text-center font-semibold text-base">{ssd}</li>
      </ul>

      <footer className="pt-3 border-t border-t-gray-600 flex justify-center">
        <button className="flex items-center justify-center bg-accent-color text-white px-4 py-1.5 w-30 rounded transition-colors hover:bg-accent-color/90">
          خرید
        </button>
      </footer>
    </div>
  );
};

export default CasePlan;
