
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./Layout/Layout";
import Home from "./Pages/Home/Home";
import Category from "./Pages/Category/Category.jsx";
import SingleNewsPage from "./Pages/SingleNewsPage/SingleNewsPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "news/:id",
        element: <SingleNewsPage />,
      },
      {
        path: "category",
        element: <Category />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
