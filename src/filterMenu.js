export function filterMenu(menu, category) {
  if (!category || category === "All") return menu;
  return menu.filter((item) => item.category === category);
}