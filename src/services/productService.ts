import type { Product } from "../types/types";

const getProducts = async (): Promise<Product[]> => {
    // await new Promise((resolve) =>
    //     setTimeout(resolve, 2000)
    // );
    const response = await fetch("http://localhost:3001/product");
    if (!response.ok) {
        throw new Error("Failed To Get Products.");
    }

    return response.json();
}

export default getProducts;