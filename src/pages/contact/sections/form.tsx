import ContactFormImage from '../../../assets/img/contact-cover.jpg'

const Form = () => {
  return (
    <section className='p-0 md:my-20 bg-cover bg-center overflow-hidden md:rounded-3xl' style={{backgroundImage: `url(${ContactFormImage})`}}>
      <div className='md:w-1/2 space-y-10 py-14 p-6 md:p-10 bg-background-base md:rounded-r-3xl'>
        {/* header */}
        <div className='space-y-4'>
          <h3>Get in Touch</h3>
          <div className='space-y-1'>
            <p className='text-sm md:text-base'>Have a question or feedback?</p>
            <p className='text-sm md:text-base'>Fill out the form below, and we’ll respond promptly!</p>
          </div>
        </div>

        <form className='space-y-4'>
          <div className='flex flex-col md:flex-row gap-4'>
            <div className='md:w-1/2'>
              <label>Full name</label>
              <input type="text" placeholder='e.g. John Smith'/>
            </div>
            <div className='md:w-1/2'>
              <label>Email Address</label>
              <input type="text" placeholder='e.g. john@emailcom'/>
            </div>
          </div>
          <div className='flex flex-col md:flex-row gap-4'>
            <div className='md:w-1/2'>
              <label>Phone number</label>
              <input type="text" placeholder='e.g. John Smith'/>
            </div>
            <div className='md:w-1/2'>
              <label>Company name</label>
              <input type="text" placeholder='e.g. Execor'/>
            </div>
          </div>
          <div>
            <label>Your message</label>
            <textarea rows={5} placeholder='Type here..'/>
          </div>
          <button className='w-full py-3.5 bg-primary text-text-invert hover:bg-primary/90 rounded-lg'>Submit</button>
        </form>
      </div>
    </section>
  )
}

export default Form