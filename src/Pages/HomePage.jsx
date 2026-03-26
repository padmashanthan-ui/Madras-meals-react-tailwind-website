import React from 'react'
import Img1 from "../assets/Homepage-Img/1.webp"
import Img2 from "../assets/Homepage-Img/2.webp"
import Img3 from "../assets/Homepage-Img/3.webp"
import Img4 from "../assets/Homepage-Img/4.webp"
import Img5 from "../assets/Homepage-Img/5.webp"
import Img6 from "../assets/Homepage-Img/6.webp"
import img1 from "../assets/Homepage-Img/Variety/1.webp"
import img2 from "../assets/Homepage-Img/Variety/2.webp"
import img3 from "../assets/Homepage-Img/Variety/3.webp"
import img4 from "../assets/Homepage-Img/Variety/4.webp"
import img5 from "../assets/Homepage-Img/Variety/5.webp"
import img6 from "../assets/Homepage-Img/Variety/6.webp"
import img7 from "../assets/Homepage-Img/Variety/7.webp"
import img8 from "../assets/Homepage-Img/Variety/8.webp"
import img9 from "../assets/Homepage-Img/Variety/9.webp"
import img10 from "../assets/Homepage-Img/Variety/10.webp"
import { useNavigate } from "react-router";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className='Homepage flex items-center'>
        <div className='md:ps-20 md:w-3/4 ps-1 text-white'>
          <h1 className='lg:text-[120px] md:text-6xl text-5xl font-bold'>It’s More Than Just Food.</h1>
          <p className='text-xl pt-5'>We Celebrate Food, Family & Community</p>
        </div>
      </section>
      <section className=' flex flex-col justify-center  items-center p-1'>
         <div className='lg:w-1/2 text-center md:py-5 text-gray-800'>
          <h1 className='md:text-4xl text-xl'>IT'S <del> NOT ONLY </del> ABOUT FOOD</h1>
          <p className='md:text-[18px] py-3 md:py-5'>Advantage Foods Pvt. Ltd. (AFPL) is an organised Food & Beverage Retail Company headquartered in Chennai, Tamil Nadu, founded by serial restaurateur and entrepreneur M.Mahadevan. AFPL has ties to over 150+ retail F&B outlets across multiple formats such as bakeries, cafes, QSRs, fine dining restaurants, and cloud kitchens.</p>
          <p className='md:text-[18px] md:pb-5'>​By allowing customers to Purchase with a Purpose, AFPL works with multiple not-for-profit organizations aimed at the upliftment of the underprivileged and many other community-oriented concepts, bridging the gaps in society.</p>
          <button className='my-3 md:my-0' onClick={()=>navigate("/about")} >
            <span class="transition"></span>
            <span class="gradient"></span>
            <span class="label">READ MORE</span>
          </button>
        </div>
      </section>
      <section className='flex md:flex-row flex-col gap-5 bg-gray-800 text-white md:px-20 py-5 p-1'>
        <div className='text-center'>
          <h1 className='md:text-2xl text-xl'>FINE DINE & QSR</h1>
          <p className='md:pt-5'>Keeping in mind families with premium experiences at our fine dining restaurants, and the young people who are on the go with our cafe concepts!</p>
        </div>
        <div className='text-center'>
          <h1 className='md:text-2xl text-xl'>CATERING & PARTIES</h1>
          <p className='md:pt-5'>Everything from corporate catering to family celebrations with a customizable menu from Thai to Continental to South Indian cuisine.</p>
        </div>
        <div className='text-center'>
          <h1 className='md:text-2xl text-xl'>CLOUD KITCHENS</h1>
          <p className='md:pt-5'>Keeping up with the times and moving on with efficient operations, catering to modern food demand.</p>
        </div>
      </section>
      <section className='md:px-20 px-5 py-5 flex justify-between'>
        <div className='w-[30%] flex flex-col gap-10'>
          <img src={Img1} alt="" className='object-contain' />
          <img src={Img2} alt="" className='object-contain' />
        </div>
        <div className='w-[30%] flex flex-col gap-10'>
          <img src={Img3} alt="" className='object-contain' />
          <img src={Img4} alt="" className='object-contain' />
        </div>
        <div className='w-[30%] flex flex-col gap-10'>
          <img src={Img5} alt="" className='object-contain' />
          <img src={Img6} alt="" className='object-contain' />
        </div>
      </section>
      <section className=' bg-gray-800 '>
        <div className='lg:w-1/2 text-center m-auto py-5'>
          <h1 className='text-white md:text-4xl'>We aim to empower lives through innovative and sustainable culinary concepts.</h1>
        </div>
      </section>
      <section className='pb-10'>
        <div className='md:flex'>
          <div className='text-center'>
            <img src={img1} alt="No Image" />
            <p>Seafood (Fine Dine)</p>
          </div>
          <div className='text-center'>
            <img src={img2} alt="No Image" />
            <p>Thai (Fine Dine)</p>
          </div>
          <div className='text-center'>
            <img src={img3} alt="No Image" />
            <p>Kerala Cuisine (Fine Dine)</p>
          </div>
          <div className='text-center'>
            <img src={img4} alt="No Image" />
            <p>Chinese (Fine Dine)</p>
          </div>
          <div className='text-center'>
            <img src={img5} alt="No Image" />
            <p>Japanese (Fine Dine)</p>
          </div>
        </div>
        <div className='md:flex'>
          <div className='text-center'>
            <img src={img6} alt="No Image" width={750} />
            <p>Continental (Café)</p>
          </div>
          <div className='text-center'>
            <img src={img7} alt="No Image" />
            <p>Oriental (Cloud)</p>
          </div>
          <div className='text-center'>
            <img src={img8} alt="No Image" />
            <p>Oriental (Cloud)</p>
          </div>
          <div className='text-center'>
            <img src={img9} alt="No Image" />
            <p>Kerala Cuisine (Cloud)</p>
          </div>
          <div className='text-center'>
            <img src={img10} alt="No Image" />
            <p>Bakery & Confectionery</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage