import DrBimsara from '../../../assets/doc-bimsara.png'

const Vision = () => {
  return (
    <section>
        <h2 className="text-center">The Visionary Mind Behind NeuRONet</h2>
        <div className='mt-10 flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-26 bg-[#C8F0FF] rounded-2xl overflow-hidden'>
            <img src={DrBimsara} alt="Dr.Bimsara Senanayake"/>
            <div className="p-4 md:p-10 space-y-8 lg:space-y-18">
                <div className='space-y-3'>
                    <h3>Dr. Bimsara Senanayake</h3>
                    <p className='text-sm font-medium text-text-base/70 '>MBBS, MD (Colombo.), FRCP (London), FCCP Consultant Neurologist <br /> Institute of Neurology National Hospital of Sri Lanka (NHSL)</p>
                </div>
                <p className='text-lg italic font-normal text-text-base'>NeuRONet was founded with a vision to create a vibrant platform for neurologists, researchers, and trainees to connect, collaborate, and grow. In a rapidly evolving field, our strength lies in unity bridging local expertise with global knowledge to advance neurological science and patient care in Sri Lanka and beyond.</p>
            </div>
        </div>
    </section>
  )
}

export default Vision