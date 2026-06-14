import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import Avatar from '../../../assets/img/avatar.png'

interface CaseStudyProps {
    title: string,
    date: string,
    readingTime: number,
    name: string,
    des: string,
    path: string
}
const CaseStudyCard = ({ title, date, readingTime, name, des, path }: CaseStudyProps) => {
    return (
        <div className="relative group p-5 space-y-6 bg-background-base/70 hover:bg-background-base rounded-xl transition-all duration-200">
            <h4 className="font-medium leading-7 max-w-5xl">{title}</h4>
            <div className="flex items-center gap-3">
                <p className="text-sm font-medium">{date}</p>
                <span className="h-1 w-1 block bg-text-mute rounded-full"></span>
                <p className="text-sm font-medium">{readingTime}min read</p>
            </div>
            <div className="mb-0 flex items-center gap-3">
                <div className="h-9 w-9 overflow-hidden rounded-full bg-amber-50">
                    <img src={Avatar} alt="" className="object-cover"/>
                </div>
                <div className="space-y-1">
                    <h5 className="text-sm font-medium">{name}</h5>
                    <p className="text-xs font-medium">{des}</p>
                </div>
            </div>
            <Link to={path} className="h-10 w-10 absolute right-5 bottom-5 flex justify-center items-center bg-background-surface group-hover:bg-primary group-hover:text-text-invert rounded-full transition-all duration-200">
                <ArrowUpRight size={20} strokeWidth={1.5} />
            </Link>
        </div>
    )
}

export default CaseStudyCard