import {useState} from 'react'
import Logo from "../assets/Logo.png"
import { RxCross2 } from "react-icons/rx";
import { HiMiniBars2 } from "react-icons/hi2";
import {Link} from "react-router"
const Navbar = () => {
  const [toggle, setToggle] = useState(false)
  return (
    <nav className='md:py-3 flex p-2 justify-around items-center absolute w-full z-999'>
      <div>
        <img src={Logo} alt="Logo.png" className='object-contain md:w-50 w-25 ' />
      </div>
      <div>
        <ul className='md:flex gap-10 text-sm font-bold text-white hidden'>
          <li> <Link to="/about" >ABOUT</Link></li>
          <li> <Link to="/management" >MANAGEMENT</Link></li>
          <li> <Link to="/contact">CONTACT</Link></li>
        </ul>
      </div>
      {toggle && <div className='h-screen md:hidden'>
        <ul className='absolute right-0 top-16 bg-white font-bold text-black w-full h-3/4 flex 
        flex-col justify-center items-end-safe gap-20 '>
          <div onClick={()=>setToggle(false)}>
            <RxCross2 size={32} />
          </div>
          <div className='text-end p-2 text-3xl'>
          <li className='py-1'>ABOUT</li>
          <li className='py-1'>MANAGEMENT</li>
          <li className='py-1'>CONTACT</li>
          </div> 
        </ul>
      </div> }
      <div onClick={()=>setToggle(true)}>
        <HiMiniBars2 className='text-white md:text-5xl text-2xl md:hidden ' />
      </div>
      
    </nav>
  )
}

export default Navbar