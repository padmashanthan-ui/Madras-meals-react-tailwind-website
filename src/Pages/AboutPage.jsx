import React from 'react'
import sectionimg from "../assets/Aboutpage-Img/sectionimg.webp"
import Img from "../assets/Homepage-Img/4.webp"
const AboutPage = () => {
  return (
    <>
    <section>
        <div className="relative h-100 ">
            <img src={sectionimg}  className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
        </div>        
    </section>
    <section className='md:flex gap-10 lg:px-25 p-2 md:py-5'>
        <div>
            <h1 className='md:text-6xl text-3xl font-bold text-gray-800'>DISCOVER OUR PHILOSOPHY.</h1>
        </div>
        <div className='text-gray-800 md:text-left text-center'>
            <p>Advantage Foods (AFPL) works with multiple Not for Profits to bridge gaps in society. Through Writer’s Cafe, it provides a platform for “The Spastic Society of Tamil Nadu”, by providing vocational training for its students in the art of pastry making, ice cream crafting, and popcorn production. The students are then provided with full-time opportunities with AFPL and its affiliate companies.​</p>
            <p className='py-5'>The special women of PCVC (International Foundation for Prevention of Crime and Victim Care) and SANKALP – a school that nurtures children with special learning difficulties (SLD) and autism spectrum disorders (ASD) as well as facilitating work skill acquisitions. Profits go to supporting their cause and improvement towards their self-reliance.​</p>
            <p>We also currently employ acid burnt and domestically abused victims who have been training with us, honing their culinary skills in baking and confectionery. The aim of our project is set on Inclusivity, which breaks social norms.</p>
        </div>
    </section>
    <section className='Border'>
        <div className='md:w-3/4 text-center m-auto py-2'>
            <h1 className='text-gray-800 text-4xl font-semibold'>The <span>Mis</span>sion</h1>
            <p className='py-3'>Serve Customers globally with freshly prepared, great tasting and reasonably priced products in a hygienic manner with innovation and transparency at our core.</p>
        </div>
        <div className='md:w-3/4 text-center m-auto py-10'>
            <h1 className='text-gray-800 text-4xl font-semibold'>The <span>Vis</span>ion</h1>
            <p className='py-3'>Empower Customers globally to    <i>“Purchase with a Purpose” </i> through food, thereby creating an everlasting and impactful business legacy.</p>
        </div>
        <div className='md:w-3/4 text-center m-auto py-2'>
            <h1 className='text-gray-800 text-4xl font-semibold'>Core <span>Val</span>ues</h1>
            <p className='py-3'> <b>Ownership:</b> We promote ownership and passion by cultivating a sense of entrepreneurship.</p>
            <p className='py-3'> <b>Teamwork: </b> We operate as a family, one team with one dream, to satisfy our customers.</p>
            <p className='py-3'> <b>Food Safety:</b> We follow industry leading and best in class methods of production with a centricity on hygiene and food safety.</p>
            <p className='py-3'> <b>Innovation: </b> We ensure innovation is a key ingredient in all the dishes we serve.</p>
            <p className='py-3'> <b>Empowerment: </b> We aim to empower lives by providing viable economic platforms for them to control their narratives. </p>
            <p className='py-3'> <b>Sustainability:</b> We support sustainable growth and hygienic methods of production.</p>
        </div>
    </section>
    <section>
        <img src={Img} alt=""  className='object-cover w-full overflow-hidden h-60' />
    </section>

    </>
  )
}

export default AboutPage