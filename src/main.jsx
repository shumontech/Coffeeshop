import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import MainLayout from './layout/MainLayout.jsx';
import Home from './components/Home.jsx';
import AddCoffee from './components/AddCoffee.jsx';
import UpdateCoffee from './components/UpdateCoffee.jsx';
import CoffeeDetails from './components/CoffeeDetails.jsx';

let router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children:[
      {
        index: true,
        loader: ()=>fetch ('http://localhost:3000/coffees'),
        element: <Home />
      },
      {
        path: "add-coffee",
        loader: ()=>fetch ('http://localhost:3000/coffees'),
        element: <AddCoffee />
      },
      {
        path:"/coffee/id",
        element:CoffeeDetails
      },
      {
        path: "UpdateCoffee/:id",
        loader: ({params})=>fetch(`http://localhost:3000/coffees/${params.id}`),
        element: <UpdateCoffee />
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
