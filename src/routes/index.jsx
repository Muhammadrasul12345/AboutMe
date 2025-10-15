import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";

export const routes = createBrowserRouter([
    {
    path: "/",
    element: <RootLayout />,
    children:[
        {
           index: "true",
           element: <Home />
        },
        {
            path: "/about",
            element: <About />
        },
        {
            path: "/contact",
            element: <Contact />
        }
    ],
   },
])