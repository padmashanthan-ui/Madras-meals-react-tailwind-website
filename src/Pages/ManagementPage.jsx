import React from 'react'
import Img from "../assets/Management-Img/Img.jpg"

const ManagementPage = () => {
  return (
    <>
        <section className='bg-gray-800'>
            <div className='md:pt-34 pt-20 text-white'>
                <h1 className='text-center text-5xl font-bold pb-10'>Management</h1>
                <div>
                    <div className='lg:px-25 px-5 flex md:flex-row-reverse flex-col gap-20 items-center'>
                        <div>
                            <img src={Img} alt="" className='object-cover w-400' />
                        </div>
                        <div>
                            <h1 className='text-2xl font-semibold'>N. Mahalingam</h1>
                            <p className='md:py-10 py-5'>Founder & Chairman</p>
                            <div>
                                <p>Chennaites would most certainly know of Hot Breads or the fine dining restaurants like Ente Keralam, Benjarong, Teppan, etc…, but little less known is the architect of this ‘world on a plate ‘is the change’ that he wished for the culinary scene in Chennai. </p>
                                <p className='py-3'>The stand-alone restaurants are specific, artistic, hygienic & the food ‘unparalleled’. He eschewed the familiar cookie-cutter mentality of fast food chains and chose to open multiple brands of specialty restaurants. In hindsight, the drive came from Arthur Hailey’s ‘Hotel’. This intense passion kicked off moonlighting as a Professor by day and as a trainee at a hotel by night.</p>
                                <p>In 1981, while still teaching, he opened a Chinese takeaway ‘China Garden’ with an investment of Rs. 60,000/-, appropriately when Chinese cuisine was a craze in the city. Today, he has operations across 18 countries and has a finger in the pie of more than 300 eateries across the globe. Mahadevan’s templates to be adhered to are diligence, quality control, hygiene & authenticity.</p>
                            </div>
                        </div>
                    </div>
                    <div className='lg:px-25 px-5 flex md:flex-row flex-col gap-20 items-center md:py-20 md:border-b-1'>
                        <div>
                            <img src={Img} alt="" className='object-cover w-260' />
                        </div>
                        <div>
                            <h1 className='text-2xl font-semibold'>K. Ramaraj</h1>
                            <p className='md:py-10 py-5'>Managing Director & Chief Executive Officer</p>
                            <div>
                                <p>Ramaraj, now heads the Indian arm of operations under the parent, Advantage Foods Pvt. Ltd. Ram holds a BSc. (Hons) in Business Administration from the University of Bath. </p>
                                <p className='py-3'>​Prior to joining the Family Business, Tarun was working in Financial Services having gained experience with an investment services company before switching over to the buy side and gaining exposure with a UK based mid-market private equity firm.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default ManagementPage