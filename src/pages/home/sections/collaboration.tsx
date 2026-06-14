import Mayo from '../../../assets/img/mayo.png'
import Fox from '../../../assets/img/fox.png'
import Gp from '../../../assets/img/gp.png'
import Stanford from '../../../assets/img/su.png'
import Queen from '../../../assets/img/queen.png'

const Collaboration = () => {
  return (
    <section className='space-y-10'>
        <div className='text-center space-y-2 lg:max-w-xl mx-auto'>
            <h2>Collaboration Without Borders</h2>
            <p className='text-lg'>Our international collaborations</p>
        </div>
        <div className='flex flex-wrap justify-center gap-10 md:gap-20'>
            <img src={Mayo} alt="Mayo-clinic" />
            <img src={Fox} alt="Fox-fundation" />
            <img src={Gp} alt="Global-Parkinsons" />
            <img src={Stanford} alt="Stanford-University" />
            <img src={Queen} alt="Queen-square" />
        </div>
    </section>
  )
}

export default Collaboration