import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom";
import useRestaurantMenu from "../../common/useRestaurantMenu";
import RestaurantMenu from "../RestaurantMenu";

jest.mock("../../common/useRestaurantMenu");

test("renders menu data from the restaurant detail API", () => {
    useRestaurantMenu.mockReturnValue({
        resInfo: {
            id: "rqdv5juczeskfw1e867",
            name: "Melting Pot",
            city: "Medan",
            rating: 4.2,
            description: "Sample restaurant description.",
            categories: [{ name: "Italian" }],
            menus: {
                foods: [{ name: "Paket rosemary" }],
                drinks: [{ name: "Es kopi" }],
            },
        },
        error: null,
    });

    render(
        <MemoryRouter initialEntries={["/restaurants/rqdv5juczeskfw1e867"]}>
            <Routes>
                <Route path="/restaurants/:resId" element={<RestaurantMenu />} />
            </Routes>
        </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Melting Pot" })).toBeInTheDocument();
    expect(screen.getByText("Foods (1)")).toBeInTheDocument();
    expect(screen.getByText("Paket rosemary")).toBeInTheDocument();
});
