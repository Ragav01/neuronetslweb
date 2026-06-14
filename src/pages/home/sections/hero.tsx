import '../../../style/animation.css'

const Hero = () => {
  return (
    <main className='md:mt-28'>
      <div className='space-y-6 lg:max-w-5xl mx-auto'>
        <h1 className='md:text-center'>Neurology Research in Sri Lanka Through Collaboration & Innovation</h1>
        <p className='md:text-lg md:text-center text-text-base'>NeuRONet is a professional and academic network dedicated to advancing research in <br className='hidden lg:block'/> clinical neurology in Sri Lanka through international collaboration.</p>
        <div className='p-0.5 max-w-fit md:mx-auto hero-spin rounded-full'>
          <div className='py-2 px-3 md:py-4 md:px-6 bg-background-base rounded-full'>
            <h4 className='text-base md:text-xl text-center'>Advancing Research in Clinical Neurology</h4>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Hero