import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest"
import {userEvent} from "@testing-library/user-event";
import routes from "../routes"
import { createMemoryRouter, RouterProvider } from "react-router";
import ProductCard from "../components/ProductCard";

afterEach(()=>{
    cleanup();
    vi.unstubAllGlobals();
})

describe("product quantity in card testing",()=>{
it("product quantity increments correctly",async ()=>{
    const user = userEvent.setup();
    const handleBuyBtn = vi.fn();
    const product = {
        id: 1,
        title: "fake",
        price: "6767",
        image:"abc.jpg"
    }
    render(
        <ProductCard
        product={product}
        handleBuyBtn={handleBuyBtn}
        />
    );
    const plusBtn = screen.getByRole("button",{name:"+"});
    const inputBar = screen.getByRole("spinbutton");
    await user.click(plusBtn);
    await user.click(plusBtn);

    expect(inputBar).toHaveValue(2);

    const buyBtn = screen.getByRole("button",{name:"Add to Cart"});

    await user.click(buyBtn);

    expect(handleBuyBtn).toHaveBeenCalled();
})

it("product quantity decrements correctly but doesnt go down zero",async ()=>{
    const user = userEvent.setup();
    const handleBuyBtn = vi.fn();
    const product = {
        id: 1,
        title: "fake",
        price: "6767",
        image:"abc.jpg"
    }
    render(
        <ProductCard
        product={product}
        handleBuyBtn={handleBuyBtn}
        />
    );
    const plusBtn = screen.getByRole("button",{name:"+"});
    const inputBar = screen.getByRole("spinbutton");
    await user.click(plusBtn);
    await user.click(plusBtn);
    const minusBtn = screen.getByRole("button",{name:"-"});
    expect(inputBar).toHaveValue(2);
    await user.click(minusBtn);
    expect(inputBar).toHaveValue(1);
    await user.click(minusBtn);
    expect(inputBar).toHaveValue(0);
    await user.click(minusBtn);
    expect(inputBar).toHaveValue(0);
})

it("manual input increases quantity",async ()=>{
    const user = userEvent.setup();
    const handleBuyBtn = vi.fn();
    const product = {
        id: 1,
        title: "fake",
        price: "6767",
        image:"abc.jpg"
    }
    render(
        <ProductCard
        product={product}
        handleBuyBtn={handleBuyBtn}
        />
    );
    const inputBar = screen.getByRole("spinbutton");
    await user.type(inputBar,"4");
    expect(inputBar).toHaveValue(4);
})

it("Clicking Add to Cart calls the handler with the correct product and quantity.",async ()=>{
    const user = userEvent.setup();
    const handleBuyBtn = vi.fn();
    const product = {
        id: 1,
        title: "fake",
        price: "6767",
        image:"abc.jpg"
    }
    render(
        <ProductCard
        product={product}
        handleBuyBtn={handleBuyBtn}
        />
    );
    const inputBar = screen.getByRole("spinbutton");
    await user.type(inputBar,"4");
    expect(inputBar).toHaveValue(4);
    const buyBtn = screen.getByRole("button",{name:"Add to Cart"});
    await user.click(buyBtn);
    expect(handleBuyBtn).toHaveBeenCalledWith(product,4);
})
})

describe("test the whole app",()=>{

    it("Adding a product updates the navbar count and cart contents.",async ()=>{
        const router = createMemoryRouter(routes,{
        initialEntries: ["/shop"],
        });
        const product = {
            id: 1,
            title: "Backpack",
            price: 25,
            image: "abc.jpg"
        };

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => [product]
        }));
        render(
            <RouterProvider router={router}/>
        )
        const user = userEvent.setup();
        const navBarCountDiv = screen.getByTestId("navBarItemCount");
        const buyBtn = await screen.findByRole("button",{name:"Add to Cart"});
        const addBtn = await screen.findByRole("button",{name:"+"});
        
        await user.click(addBtn);
        await user.click(addBtn);
        await user.click(buyBtn);

        await user.click(
            screen.getByRole("link",{name: /cart/i})
        );
        
        expect(navBarCountDiv).toHaveTextContent("2");

        expect(
            screen.getByText("Backpack")
        ).toBeInTheDocument();

    })
    it("Adding twice",async ()=>{
        const router = createMemoryRouter(routes,{
            initialEntries: ["/shop"],
        });
        const product = {
            id: 1,
            title: "Backpack",
            price: 25,
            image: "abc.jpg"
        };

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => [product]
        }));
        render(
            <RouterProvider router={router}/>
        )
        const user = userEvent.setup();
        const navBarCountDiv = screen.getByTestId("navBarItemCount");
        const buyBtn = await screen.findByRole("button",{name:"Add to Cart"});
        const addBtn = await screen.findByRole("button",{name:"+"});
        
        await user.click(addBtn);
        await user.click(addBtn);
        await user.click(buyBtn);

        await user.click(
            screen.getByRole("link",{name: /cart/i})
        );

        await user.click(
            screen.getByRole("link",{name: /shop/i})
        );

        const newbuyBtn = await screen.findByRole("button",{name:"Add to Cart"});
        const newaddBtn = await screen.findByRole("button",{name:"+"});
        await user.click(newaddBtn);
        await user.click(newaddBtn);
        await user.click(newbuyBtn);

        await user.click(
            screen.getByRole("link",{name: /cart/i})
        );

        expect(
            screen.getAllByText("Backpack").length
        ).toBe(1);

        expect(
            screen.getByTestId("CartCardQuantityTestId")
        ).toHaveTextContent("4");

    })
    it("Adding with zero",async ()=>{
        const router = createMemoryRouter(routes,{
            initialEntries: ["/shop"],
        });
        const product = {
            id: 1,
            title: "Backpack",
            price: 25,
            image: "abc.jpg"
        };

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => [product]
        }));
        render(
            <RouterProvider router={router}/>
        )
        const user = userEvent.setup();
        const navBarCountDiv = screen.getByTestId("navBarItemCount");
        const buyBtn = await screen.findByRole("button",{name:"Add to Cart"});
        const addBtn = await screen.findByRole("button",{name:"+"});
        
        await user.click(buyBtn);
        await user.click(buyBtn);

        await user.click(
            screen.getByRole("link",{name: /cart/i})
        );

        expect(navBarCountDiv).toHaveTextContent("0");
        expect(screen.queryByText("Backpack")).not.toBeInTheDocument();

    })
    it("Changing cart quantity",async ()=>{
        const router = createMemoryRouter(routes,{
            initialEntries: ["/shop"],
        });
        const product = {
            id: 1,
            title: "Backpack",
            price: 25,
            image: "abc.jpg"
        };

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
            ok: true,
            json: async () => [product]
        }));
        render(
            <RouterProvider router={router}/>
        )
        const user = userEvent.setup();
        const navBarCountDiv = screen.getByTestId("navBarItemCount");
        const buyBtn = await screen.findByRole("button",{name:"Add to Cart"});
        const addBtn = await screen.findByRole("button",{name:"+"});
        
        await user.click(addBtn);
        await user.click(addBtn);
        await user.click(buyBtn);

        await user.click(
            screen.getByRole("link",{name: /cart/i})
        );
        const cartPlusBtn = await screen.findByRole("button",{name:"+"});
        const cartMinusBtn = await screen.findByRole("button",{name:"-"});
        const cartQuantityDiv = screen.getByTestId("CartCardQuantityTestId");


        await user.click(cartPlusBtn)
        expect(navBarCountDiv).toHaveTextContent("3");

        await user.click(cartMinusBtn);
        await user.click(cartMinusBtn);
        expect(cartQuantityDiv).toHaveTextContent("1");
        await user.click(cartMinusBtn);

        expect(
            screen.queryByText("Backpack")
        ).not.toBeInTheDocument();

    })
    it("error page upon not fetching",async ()=>{
        const router = createMemoryRouter(routes,{
            initialEntries: ["/shop"],
        });

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
            new Error("Network Error")
        ));
        render(
            <RouterProvider router={router}/>
        )

        expect(await screen.findByText(/error/i)).toBeInTheDocument();

    })
})