export type Product = {
  id: number | string;
  title: string;
  category: string;
  productImage: string;
  price: number;
  isDiscounted: boolean;
};

export type SlideProductProps ={
  image: string,
  title: string,
  subTitle: string,
  description: string
}