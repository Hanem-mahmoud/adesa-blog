import { createHashRouter, RouterProvider } from "react-router";
import BlogDetails from "./pages/BlogDetails"
import Blog from "./pages/Blog";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import LayOut from "./pages/Layout";
export default function(){
  const router = createHashRouter([
         {path:"/", element:<LayOut/> ,children:[
        {index:true, element:<Home/> },
        {path:"blog", element:<Blog/> },
          {path: "blog/details/:id",element: <BlogDetails />},
         
        {path:"*" , element:<NotFound/>},

   
          
         ]},
  ])

  return <>
<RouterProvider router={router}/>
  </>
}