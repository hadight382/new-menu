import { useState } from "react";
import data from "./data";
import MenuItems from "./components/MenuItems";
import Categories from "./components/Categories";

const App = () => {
  const [menuItems, setMenuItems] = useState(data);
  const [newCategories, setNewCategories] = useState();
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [menuType, setMenuType] = useState(null);

  const filteredByType = data.filter((item) => item.kind === menuType);
  const categoryByTypeAll = [
    "همه",
    ...new Set(filteredByType.map((item) => item.category)),
  ];
  const categoryByType = [
    ...new Set(filteredByType.map((item) => item.category)),
  ];

  const filterItems = (category) => {
    setSelectedCategory(category);
    if (category === "همه") {
      setMenuItems(filteredByType);
      setNewCategories(categoryByType);
      return;
    }
    const newItems = data.filter((item) => item.category === category);
    setMenuItems(newItems);
    setNewCategories([category]);
  };
  if (!menuType) {
    return (
      <div className="select-page">
        <img src="./images/Logo.jpg" alt="Logo" className="logo" />
        <div className="select-buttons">
          <button
            onClick={() => {
              setMenuType("کافه");
              const cafeItems = data.filter((item) => item.kind === "کافه");
              setNewCategories([
                ...new Set(cafeItems.map((item) => item.category)),
              ]);
            }}
          >
            کافه
          </button>

          <button
            onClick={() => {
              setMenuType("رستوران");
              const restaurantItems = data.filter(
                (item) => item.kind === "رستوران",
              );
              setNewCategories([
                ...new Set(restaurantItems.map((item) => item.category)),
              ]);
            }}
          >
            رستوران
          </button>
        </div>
      </div>
    );
  }

  return (
    <main>
      <div>
        <button
          className="switch-menu-btn"
          onClick={() => {
            const newType = menuType === "کافه" ? "رستوران" : "کافه";

            setMenuType(newType);

            const filteredItems = data.filter((item) => item.kind === newType);

            setMenuItems(filteredItems);

            setNewCategories([
              ...new Set(filteredItems.map((item) => item.category)),
            ]);

            setSelectedCategory("همه");
          }}
        >
          {menuType === "کافه" ? "رفتن به منوی رستوران" : "رفتن به منوی کافه"}
        </button>
        <Categories
          categories={categoryByTypeAll}
          filterItems={filterItems}
          selectedCategory={selectedCategory}
        />
        <MenuItems items={menuItems} categories={newCategories} />
      </div>
    </main>
  );
};
export default App;
