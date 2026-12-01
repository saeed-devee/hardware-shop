import { useQuery } from "@tanstack/react-query";
import getProducts from "../../services/productService";

const useProducts = () => {
    return ( 
        useQuery({
            queryKey: ["product"],
            queryFn: getProducts,
            staleTime: 1000 * 60 * 5
        })
     );
}
 
export default useProducts;