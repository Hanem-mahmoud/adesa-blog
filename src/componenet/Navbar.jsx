import { NavLink } from "react-router";
import logo from "../assets/logo-GdqARQRt.png";

export default function Navbar(){
    function isActive(isActive){
      return isActive
    }
    return <nav dir="rtl" className="bg-black fixed  top-0 z-5 w-full">
        <div className="flex justify-between container items-center mx-auto p-4" > 
             <div className="flex items-center gap-2">
               <div className="">
                    <img src={logo} alt="log" className="w-12" />
                  </div>
                  <div className="">
                  <span className="flex justify-start font-semibold text-white text-xl">عدسة</span>
                    <p className="text-[#ff8904cc] font-[400px] text-xs">عالم التصوير الفوتوغرافي</p>
                      
                  </div>
               
              </div>

              <div className="">
                <ul className="flex gap-8 text-sm font-medium text-gray-300  border p-4 rounded-4xl  border-gray-800">
                    <li>
                        <NavLink to='/' className={({isActive})=> {return `hover:text-white px-5 ${isActive?"bg-linear-to-r from-[#F66E14] to-[#ED5E0E] text-white p-3  rounded-3xl":""}`}}>الرئيسية</NavLink>
                    </li>
                   <li>
                        <NavLink to='/blog' className={({isActive})=> {return `hover:text-white px-5 ${isActive?"bg-linear-to-r from-[#F66E14] to-[#ED5E0E] text-white p-3  rounded-3xl":""}`}}>المدونة</NavLink>
                    </li>
                    <li>
                        <NavLink to='' className="hover:text-white px-5 ">من نحن</NavLink>
                    </li>
                </ul>
              </div>

  <div className="flex gap-6 ">
                <button className=" text-gray-400 cursor-pointer border border-transparent hover:border-gray-700  px-3 rounded-2xl  hover:text-[#fd7d22]  transition duration-500">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                <NavLink to="" className="text-white font-semibold text-sm p-4 px-6 rounded-4xl bg-linear-to-r from-[#F66E14] to-[#ED5E0E]">ابدأ القراءة</NavLink>
              </div>
              
              
        </div>
    </nav>
}