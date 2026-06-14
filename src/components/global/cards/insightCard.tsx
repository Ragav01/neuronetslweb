import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

interface Insight {
    cover: string,
    title: string,
    date: string,
    readingTime: number,
    path: string
}
const InsightCard = ({ cover, title, date, readingTime, path }: Insight) => {
  return (
    <div className='bg-background-base rounded-2xl'>
                <img src={cover} alt="cover-image" className='w-full h-50 md:h-60 object-cover rounded-t-xl' />
                <div className="space-y-4 p-4">
                    <div className="flex items-center gap-3">
                        <p className="text-sm font-medium">{date}</p>
                        <span className="h-1 w-1 block bg-text-mute rounded-full"></span>
                        <p className="text-sm font-medium">{readingTime}min read</p>
                    </div>
                    <h5 className="text-lg font-medium leading-6 line-clamp-2">{title}</h5>
                    <Link to={path}  className='w-full flex justify-between items-center px-6 py-3 bg-primary hover:bg-primary/90 text-text-invert rounded-lg'>
                        Continue Reading
                        <ArrowRight size={18}/>
                    </Link>
                </div>
            </div>
  )
}

export default InsightCard