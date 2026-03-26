import React from 'react'
import Logo from "../assets/Logo.png"
const Footer = () => {
  return (
    <footer className=' bg-gray-800 text-white md:flex justify-between md:p-15 p-5'>
        <div className='text-center'>
            <img src={Logo} alt="Logo Image" className='object-contain' width={300} />
            <p className='text-center pt-2'>More Than Just Food</p>
        </div>
        <div className='md:flex md:w-90 gap-5 text-center'>
            <div>
                <p className='py-2 md:py-0'> 3/133 North Avenue, Thoraipakkam, Chennai, Tamil Nadu 600028, India</p>
            </div>
            <div>
                <p>(044) 4210 0724</p>
                <p>info@madrasmeals.in</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer