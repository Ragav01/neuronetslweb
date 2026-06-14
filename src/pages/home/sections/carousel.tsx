import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { useEffect } from 'react'
import SlideCover1 from '../../../assets/img/event-cover.jpg'
import SlideCover2 from '../../../assets/img/about-who-we-are-cover.jpg'
import SlideCover3 from '../../../assets/img/about-memebers-cover.jpg'

const Carousel = () => {
    const [emblaRef, emblaApi] = useEmblaCarousel({}, [Autoplay()])
    
    useEffect(() => {
        if (!emblaApi) return
        emblaApi.plugins().autoplay?.play()
    }, [emblaApi])

    return (
        <>
            <main className="embla">
                <div className="embla__viewport" ref={emblaRef}>
                    <div className='embla__container'>
                        <div className="embla__slide h-145 w-fill my-16 md:my-20">
                            <img src={SlideCover2} alt="" className='w-full h-full rounded-2xl object-cover' />
                        </div>
                        <div className="embla__slide h-145 w-fill my-16 md:my-20">
                            <img src={SlideCover1} alt="" className='w-full h-full rounded-2xl object-cover' />
                        </div>
                        <div className="embla__slide h-145 w-fill my-16 md:my-20">
                            <img src={SlideCover3} alt="" className='w-full h-full rounded-2xl object-cover' />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Carousel