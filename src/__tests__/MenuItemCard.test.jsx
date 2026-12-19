import { describe, it, expect, vi } from "vitest";
import { getByText, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MenuItemCard from "../components/MenuItemCard";

const item = {
  id: "bilal-item-1",
  name: "Ayam Gepuk",
  description: "Fried chicken with sambal",
  price: 7.5,
  category: "Rice",
  available: true,
};

describe("MenuItemCard", () => {
  it("shows the name and the price with two decimals", () => {
    render(<MenuItemCard item={item} onAdd={() => {}} />);
    expect(screen.getByText("Ayam Gepuk")).toBeInTheDocument();
    expect(screen.getByText("RM 7.50")).toBeInTheDocument();
  });

  it("calls onAdd with the item when Add to cart is clicked", async () => {
    const onAdd = vi.fn();
    render(<MenuItemCard item={item} onAdd={onAdd} />);
    await userEvent.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(onAdd).toHaveBeenCalledWith(item);
    expect(onAdd).toHaveBeenCalledWith(item);
  });

  it("disables the button when the item is sold out", () => {
    render(
      <MenuItemCard item={{ ...item, available: false }} onAdd={vi.fn()} />,
    );
    expect(screen.getByRole("button", { name: /sold out/i })).toBeDisabled();
  });
});
