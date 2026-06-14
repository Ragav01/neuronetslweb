import Research from '../../../assets/icons/research.svg'
import Training from '../../../assets/icons/training.svg'
import Innovetion from '../../../assets/icons/innovation.svg'
import Global from '../../../assets/icons/globule.svg'

interface Highlight{
    icon:string,
    title: string,
    description: string
}

const Highlight = () => {
  const highlight: Highlight[]=[
    {icon: Research, title: 'Neurology Research', description: 'Access cutting-edge studies and collaborative research initiatives'},
    {icon: Training, title: 'Medical Training', description: 'Develop expertise through structured programs and mentorship'},
    {icon: Innovetion, title: 'Innovation', description: 'Discover breakthrough technologies and methodologies'},
    {icon: Global, title: 'Global collaboration', description: 'Connect with global experts and expand your network worldwide'},
  ]
  return (
    <section className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {
            highlight.map((item, index) => (
            <div key={index} className='group space-y-5 px-6 md:px-10 py-8 bg-background-base rounded-3xl'>
                <div className='space-y-6 flex flex-col justify-center items-center'>
                    <div className='h-14 w-14 flex justify-center items-center bg-background-base shadow-xl shadow-[#caf1ff] transition-all duration-500 rounded-full'>
                        <img src={item.icon} alt="icon" />
                    </div>
                    <h4 className='text-center'>{item.title}</h4>
                </div>
                <p className='text-center'>{item.description}</p>
            </div>
            ))
        }
    </section>
  )
}

export default Highlight