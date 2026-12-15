import { useQuery } from "@tanstack/react-query";
import getPlans from "../../services/casePlansService";

const usePlans = () => {
    return ( 
        useQuery({
            queryKey: ["plans"],
            queryFn: getPlans,
            staleTime: 1000 * 60 * 5
        })
     );
}
 
export default usePlans;