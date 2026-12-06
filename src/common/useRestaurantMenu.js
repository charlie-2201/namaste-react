import { useState, useEffect } from "react";
import { MENU_API } from "../common/constant";

const useRestaurantMenu = (resId) => {
    const [resInfo, setResInfo] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchMenu = async () => {
            setResInfo(null);
            setError(null);

            try {
                const response = await fetch(MENU_API + resId, {
                    signal: controller.signal,
                });
                const responseText = await response.text();

                if (!response.ok) {
                    throw new Error(`Menu request failed with status ${response.status}.`);
                }

                let json;
                try {
                    json = JSON.parse(responseText);
                } catch {
                    throw new Error("The menu service returned an empty or invalid response.");
                }

                if (!json?.data) {
                    throw new Error("The menu service did not return restaurant data.");
                }

                setResInfo(json.data);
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