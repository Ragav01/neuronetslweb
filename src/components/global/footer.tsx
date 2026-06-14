import { Link } from 'react-router-dom'
import LogoDark from '../../assets/logo-dark.svg'

interface NavItem {
    name: string,
    link: string
}
const Footer = () => {
    const footerNavigation: NavItem[] = [
        { name: 'Home', link: '/' },
        { name: 'About', link: '/about' },
        { name: 'Research', link: '/research' },
        { name: 'Events', link: '/events' },
        { name: 'Publication ', link: '/publication' },
        { name: 'Contact', link: '/Contact' },
    ];
    return (
        <footer className='bg-primary mt-20'>
            <section className='flex flex-wrap justify-between gap-10'>
                <div className='space-y-10'>
                    <img src={LogoDark} alt="" />
                    <div className='flex flex-wrap gap-6 md:gap-10'>
                        <div className='space-y-2'>
                            <p className='text-text-mute font-semibold text-xs uppercase'>Address</p>
                            <p className='text-text-invert/80 text-sm'>Institute of Neurology, <br /> The National Hospital of Sri Lanka, <br /> Colombo 10, Sri Lanka.</p>
                        </div>
                        <div className='space-y-2'>
                            <p className='text-text-mute font-semibold text-xs uppercase'>Email</p>
                            <p className='text-text-invert/80 text-sm'>neuronetsl@gmail.com</p>
                        </div>
                    </div>
                </div>
                <div className='flex flex-wrap gap-5 md:gap-10'>
                    {footerNavigation.map((item) => (
                        <Link
                            key={item.name}
                            to={item.link}
                            className='text-text-invert font-normal text-sm hover:underline underline-offset-1'
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </section>
            <section className='p-0'>
                {/* <div className='hidden md:block md:h-50 mt-20'>
                    <h1 className='text-white/10 text-[17vw]'>NeuRONet</h1>
                </div> */}
                <div className='p-4 border-t border-border-mute/20 flex flex-col md:flex-row justify-between gap-2'>
                    <p className='text-sm text-text-invert'>© 2026 NeuRONet | All Rights Reserved.</p>
                    <div className='space-x-4'>
                        <Link to={'/'} className='text-sm hover:text-text-invert'>Privacy Policy</Link>
                        <Link to={'/'} className='text-sm hover:text-text-invert'>Terms of Use</Link>
                    </div>
                </div>
            </section>
        </footer>
    )
}

export default Footer