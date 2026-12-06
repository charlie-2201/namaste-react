import { useContext } from "react";
import { RESTAURANT_IMAGE_URL } from "../common/constant";
import UserContext from "../common/UserContext";

const RestaurantCard = (props) => {
  const { resData } = props;
  const { name, rating, pictureId, city } = resData;
  const { loggedInUser } = useContext(UserContext)
  return (
    <div className="m-4 p-4 w-[250px] bg-gray-100 rounded-lg hover:bg-gray-300">
      <img className="rounded-lg" src={RESTAURANT_IMAGE_URL + pictureId} alt={name} />
      <h3 className="font-bold py-4 text-lg">{name}</h3>
      <h4>{rating} Stars</h4>
      <h4>{city}</h4>
      <h4>User : {loggedInUser}</h4>
    </div>
  )
}

export default RestaurantCard;