export type Product = {
  id: number | string;
  title: string;
  category: string;
  productImage: string;
  price: number;
  isDiscounted: boolean;
};

export type SlideProductProps = {
  image: string,
  title: string,
  subTitle: string,
  description: string
}

export type CasePlanData = {
  id: string;
  title: string;
  price: number;
  billingPeriod: string;
  cpu: string;
  ram: string;
  gpu: string;
  ssd: string;
};

export type PlanCardProps = CasePlanData;