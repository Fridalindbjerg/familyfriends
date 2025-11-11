import { Suspense } from "react";
import CategoryElement from "./CategoryElement";

const MenuList = () => {
  return (
    <Suspense>
      <FetchCategories />
    </Suspense>
  );
};

const FetchCategories = async () => {
  const response = await fetch("https://dummyjson.com/products/category-list");
  const categories = await response.json();
  return categories.map((category) => (
    <CategoryElement key={category} category={category} />
  ));
};

export default MenuList;
