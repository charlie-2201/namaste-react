import { useState, useEffect } from "react";
import { RESTAURANT_API } from "../common/constant";

const useRestaurantMenu = (resId) => {
    const [resInfo, setResInfo] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchMenu = async () => {
            setResInfo(null);
            setError(null);

            try {
                const response = await fetch(`${RESTAURANT_API}/detail/${encodeURIComponent(resId)}`, {
                    signal: controller.signal,
                });
                const json = await response.json();

                if (!response.ok || json.error || !json.restaurant) {
                    throw new Error(json.message || `Menu request failed with status ${response.status}.`);
                }

                setResInfo(json.restaurant);
            } catch (fetchError) {
                if (!controller.signal.aborted) {
                    setError(fetchError instanceof Error ? fetchError.message : "An unexpected error occurred.");
                }
            }
        };

        fetchMenu();
        return () => controller.abort();
    }, [resId]);

    return { resInfo, error };
}

export default useRestaurantMenu;