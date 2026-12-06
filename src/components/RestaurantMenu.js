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

    const restaurantInfo = resInfo?.cards?.[2]?.card?.card?.info;
    const categories = resInfo?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards
        ?.filter((card) => card.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");

    if (!restaurantInfo || !Array.isArray(categories)) {
        return <p role="alert">The restaurant menu response is missing expected data.</p>;
    }

    const { name, cuisines, costForTwoMessage } = restaurantInfo;
    return (
        <div className="text-center">
            <h1 className="font-bold my-6 text-2xl">{name}</h1>
            <p className="font-bold text-lg">{cuisines.join(", ")} - {costForTwoMessage}</p>
            {categories.map((category, index) => (
                <RestaurantCategory
                    key={category.card.card.title}
                    data={category?.card?.card}
                    showItems={index === showIndex}
                    setShowIndex={() => setShowIndex(index)}
                    hideItems={(hide) => setShowIndex(hide)}
                />
            ))}
        </div>
    );
}

export default RestaurantMenu;