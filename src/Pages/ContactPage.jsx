 

const ContactPage = () => {
  return (
    <>
        <section className='bg-gray-800 text-white'>
            <div className='pt-35 lg:px-25 px-5 md:flex  gap-40'>
                <div>
                    <h1 className='text-6xl'>Contact Us</h1>
                    <p className='py-10 border-b-1'>Please contact us for any support, feedback, complains and jobs. </p>
                    <div className='w-50 pt-10'>
                        <p>3/133 North Avenue, Thoraipakkam, Chennai, Tamil Nadu 600028, India</p>
                        <p className='py-5'>(044) 4210 0724</p>
                        <p>info@madrasmeals.in</p>
                    </div>
                </div>
                <div>
                    <form>
                        <div className='flex  gap-5'>
                            <div>
                                <label>First Name</label>
                                <input type="text" />
                            </div>
                            <div>
                                <label>Second Name</label>
                                <input type="text" />
                            </div>
                        </div>
                        <div className='my-5'>
                            <label>Email</label>
                            <input type="email" />
                        </div>
                        <div>
                            <label>Subject</label>
                            <input type="text" />
                        </div>
                        <div className='my-5'>
                            <label>Message</label>
                            <input type="text" />
                        </div> 
                        <button class="button">
                            <p class="text">Submit</p>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    </>
  )
}

export default ContactPage