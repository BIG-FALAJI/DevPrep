import CategoriesDetails from "../Pages/CategoriesDetails";
import Home from "../Pages/Home";
import Questions from "../Pages/Questions";
import { allPaths } from "./allPaths";

export const route = [
  {
    path: allPaths.home,
    component: Home,
  },
  {
    path: allPaths.categoriesDetails,
    component: CategoriesDetails,
  },
  {
    path: allPaths.questions,
    component: Questions,
  },
];
