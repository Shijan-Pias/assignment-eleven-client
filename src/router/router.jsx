import {
  createBrowserRouter,
} from "react-router"; 

import RootLayout from "../layout/RootLayout";
import Home from "../page/Home/Home";
import Signup from "../Signup/Signup";
import Login from "../Login/Login";
import FoodDetails from "../page/foodDetails/FoodDetails";
import PrivateRoutes from "./PrivateRoutes";
import AddFood from "../AddFood/AddFood";
import AvailableFood from "../AvailableFood/AvailableFood";
import MyFoods from "../page/MyFoods/MyFoods";
import MyRequestedFoods from "../MyRequestedFoods/MyRequestedFoods";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/foods/:id',
        element: <FoodDetails />,
        loader: ({ params }) =>
          fetch(`https://food-shearing-server.vercel.app/foods/${params.id}`),
      },
      {
        path: '/addFood',
        element: <PrivateRoutes><AddFood /></PrivateRoutes>,
      },
      {
        path: '/available-food',
        element: <AvailableFood />,
      },
      {
        path: '/my-foods',
        element: <PrivateRoutes><MyFoods /></PrivateRoutes>,
      },
      {
        path: "/my-requests",
        element: <PrivateRoutes><MyRequestedFoods /></PrivateRoutes>,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);

export default router;
