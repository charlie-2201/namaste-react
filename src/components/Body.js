import RestaurantCard from "./RestaurantCard";
import { useContext, useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../common/useOnlineStatus";
import UserContext from "../common/UserContext";
import { RESTAURANT_API } from "../common/constant";

const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);
    const [filteredRestaurant, setFilteredRestaurant] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(null);

    const {loggedInUser, setUserName} = useContext(UserContext);

    useEffect(() => {
        const controller = new AbortController();

        const fetchData = async () => {
            try {
                const response = await fetch(`${RESTAURANT_API}/list`, {
                    signal: controller.signal,
                });
                const json = await response.json();

                if (!response.ok || json.error || !Array.isArray(json.restaurants)) {
                    throw new Error(json.message || `Restaurant request failed with status ${response.status}.`);
                }

                setListOfRestaurants(json.restaurants);
                setFilteredRestaurant(json.restaurants);
            } catch (error) {
                if (!controller.signal.aborted) {
                    setLoadError(error instanceof Error ? error.message : "An unexpected error occurred.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchData();
        return () => controller.abort();
    }, []);

    const onlineStatus = useOnlineStatus();

    if(onlineStatus === false){
        return (<h1>Looks like you're offline. Please check your internet connection.</h1>)
    }
    if (isLoading) return <Shimmer />;
    if (loadError) return <p role="alert">Unable to load restaurants: {loadError}</p>;

    return (
        <div className="body">
            <div className="flex">
                <div className="m-4 p-4">
                    <input type="text" className="border border-solid border-black" value={searchText} onChange={(e) => {
                        setSearchText(e.target.value);
                    }} />
                    <button className="px-4 py-2 m-4 bg-green-100 rounded-lg" onClick={() => {
                        const filteredRes = listOfRestaurants.filter((res) => {
                            return res.name.toLowerCase().includes(searchText.toLowerCase());
                        });
                        setFilteredRestaurant(filteredRes);
                    }}>Search</button>
                </div>
                <div className="m-4 p-4 flex items-center">
                <button className="px-4 py-2 bg-gray-100 rounded-lg" onClick={() => {
                    let filteredList = listOfRestaurants.filter((res) => res.rating > 4.4);
                    setFilteredRestaurant(filteredList)
                }}>Top rated Restaurants</button>
                </div>
                <div className="m-4 p-4 flex items-center">
                    <label>Username :</label>
                <input className="border m-2" value={loggedInUser} onChange={(e) => setUserName(e.target.value)} />
                </div>
            </div>
            <div className="flex flex-wrap">
                {
                    filteredRestaurant.map((restaurant) => (
                        <Link key={restaurant.id} to={"/restaurants/" + restaurant.id}>
                            <RestaurantCard resData={restaurant}/>
                        </Link>
                    ))
                }
                {filteredRestaurant.length === 0 && <p>No restaurants found.</p>}
            </div>
        </div>
    )
}

export default Body;
