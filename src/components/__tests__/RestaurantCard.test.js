import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserContext from "../../common/UserContext";
import RestaurantCard from "../RestaurantCard";

test("renders a restaurant list item without detail-only categories", () => {
    const restaurant = {
        name: "Melting Pot",
        rating: 4.2,
        pictureId: "14",
        city: "Medan",
    };

    render(
        <UserContext.Provider value={{ loggedInUser: "Test User" }}>
            <RestaurantCard resData={restaurant} />
        </UserContext.Provider>
    );

    expect(screen.getByRole("heading", { name: "Melting Pot" })).toBeInTheDocument();
    expect(screen.getByText("4.2 Stars")).toBeInTheDocument();
    expect(screen.getByText("Medan")).toBeInTheDocument();
});
