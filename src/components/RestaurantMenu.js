import { useState } from "react";
import useRestaurantMenu from "../common/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {

    const { resId } = useParams();

    const { resInfo, error } = useRestaurantMenu(resId);

    const [showIndex, setShowIndex] = useState(0);

    if (error) {
        return <p role="alert">Unable to load this restaurant menu: {error}</p>;
    }

    if (!resInfo) return <Shimmer />;

    const menus = resInfo.menus;
    const categories = Array.isArray(menus?.foods) && Array.isArray(menus?.drinks)
        ? [
            { title: "Foods", items: menus.foods },
            { title: "Drinks", items: menus.drinks },
        ].filter((category) => category.items.length > 0)
        : null;

    if (!resInfo.name || !Array.isArray(resInfo.categories) || !Array.isArray(categories)) {
        return <p role="alert">The restaurant menu response is missing expected data.</p>;
    }

    return (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{resInfo.name}</h1>
            <p className="font-bold text-lg">
                {resInfo.categories.map((category) => category.name).join(", ")} · {resInfo.city} · {resInfo.rating} Stars
            </p>
            <p className="mx-auto max-w-2xl">{resInfo.description}</p>
            {categories.map((category, index) => (
                <RestaurantCategory
                    key={category.title}
                    data={category}
                    showItems={index === showIndex}
                    setShowIndex={() => setShowIndex(index)}
                    hideItems={(hide) => setShowIndex(hide)}
                />
            ))}
        </div>
    );
}

export default RestaurantMenu;