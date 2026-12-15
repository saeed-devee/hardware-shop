import type { CasePlanData } from "../types/types";

const getPlans = async (): Promise<CasePlanData[]> => {
    const response = await fetch("http://localhost:3001/plans");
    if (!response.ok) {
        throw new Error("Failed To Get Products.");
    }

    return response.json();
}
 
export default getPlans;