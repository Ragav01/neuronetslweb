import FacilitiesImage from '../../../assets/img/Facilities.jpg'
import Analytics from '../../../assets/icons/analytics.svg'
import Data from '../../../assets/icons/data.svg'
import Experience from '../../../assets/icons/experience.svg'

const Facilities = () => {
    return (
        <section className='space-y-10 lg:space-y-16'>
            <div className='flex flex-col-reverse lg:flex-row justify-between items-center gap-10'>
                <div className='lg:w-5/12 lg:space-y-16 space-y-8'>
                    <div className='space-y-6'>
                        <h2>We offer comprehensive facilities for advanced research.</h2>
                        <p>At NeuRONet, we foster research excellence through cutting edge technology and facilities, enabling researchers to transform innovative ideas into impactful neurological breakthroughs.</p>
                    </div>
                    <button className='px-6 py-3 text-text-invert bg-primary hover:bg-primary/80 rounded-lg'>Explore Facilities</button>
                </div>
                <div className='lg:w-6/12 relative'>
                    <img src={FacilitiesImage} alt="Facilities" className='w-full lg:w-11/12 rounded-2xl' />
                    {/* <div className='lg:w-10/12 w-full h-full bg-linear-to-tr to-cyan-300 from-blue-500 absolute top-3 -right-3 lg:top-8 lg:right-2 -z-10 rounded-2xl'></div> */}
                </div>
            </div>
            <div className='grid lg:grid-cols-3 gap-4'>
                <div className='p-3 pr-6 flex items-center gap-5 bg-background-base rounded-full'>
                    <div className='h-14 w-14 flex justify-center items-center bg-background-base shadow-md shadow-[#caf1ff] transition-all duration-500 rounded-full'>
                        <img src={Experience} alt="icon" />
                    </div>
                    <h4>Experience and Expertise</h4>
                </div>
                <div className='p-3 pr-6 flex items-center gap-5 bg-background-base rounded-full'>
                    <div className='h-14 w-14 flex justify-center items-center bg-background-base shadow-md shadow-[#caf1ff] transition-all duration-500 rounded-full'>
                        <img src={Analytics} alt="icon" />
                    </div>
                    <h4>Advanced Analytics</h4>
                </div>
                <div className='p-3 pr-6 flex items-center gap-5 bg-background-base rounded-full'>
                    <div className='h-14 w-14 flex justify-center items-center bg-background-base shadow-md shadow-[#caf1ff] transition-all duration-500 rounded-full'>
                        <img src={Data} alt="icon" />
                    </div>
                    <h4>Data Intelligence</h4>
                </div>
            </div>
        </section>
    )
}

export default Facilities