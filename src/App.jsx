import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./Layouts/RootLayout";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Stays from "./pages/Stays";
import AboutUs from "./pages/AboutUs";
import SignIn from "./pages/SignIn";
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    children:[
      {
        index: true,
        element:<Home/>
      },

      {
        path:"/experience",
        element:<Experience/>
      },
      {
        path:"/stays",
        element:<Stays/>
      },
      {
        path:"/aboutus",
        element:<AboutUs/>
      },
      {
        path:"/signin",
        element:<SignIn/>
      }
    ]
  }
])
const App = () => {
  return <>
    <RouterProvider router={router}></RouterProvider>
  </>;
};

export default App;
