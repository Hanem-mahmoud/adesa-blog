import { Outlet } from "react-router"
import Navbar from "../componenet/Navbar"
import Footer from "../componenet/Footer"
export default function LayOut(){
    return <>
   <Navbar/>
   <Outlet/>
   <Footer/>
    </>
}