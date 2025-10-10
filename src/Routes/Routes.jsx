import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Home from "../Pages/Home";
import AllApps from "../Components/AllApps";
import AppDetail from "../Components/AppDetail";
import Installation from "../Components/Installation";




export const router = createBrowserRouter([
  {
    path: "/",
    
    element: <MainLayout />,
    errorElement: <ErrorPage></ErrorPage>,
    children: [ {
    index: true,
    
    element: <Home />,
    
  },
  {
    path:"/all-apps" ,
    element:<AllApps />,
  },
  {
    path: "app/:id",
    element: <AppDetail />,
  },
  {
    path: "installation",
    element: <Installation />,
  }


]
  },


   

]);

