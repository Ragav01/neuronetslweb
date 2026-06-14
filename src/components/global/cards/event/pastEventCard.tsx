import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

interface PastEventList {
    cover: string,
    title: string,
    description: string,
    path: string
}
const pastEventCard = ({ cover, title, description, path }: PastEventList) => {
    return (
            <div className='bg-background-base rounded-2xl'>
                <img src={cover} alt="cover-image" className='w-full h-50 md:h-60 object-cover rounded-t-xl' />
                <div className="space-y-4 p-4">
                    <p className="text-xs uppercase font-semibold text-text-base">Research</p>
                    <div className="space-y-3">
                        <h4>{title}</h4>
                        <p className="text-sm line-clamp-2">{description}</p>
                    </div>
                    <Link to={path}  className='w-full flex justify-between items-center px-6 py-3 bg-primary hover:bg-primary/90 text-text-invert rounded-lg'>
                        Event details
                        <ArrowRight size={18}/>
                    </Link>
                </div>
            </div>
    )
}

export default pastEventCard