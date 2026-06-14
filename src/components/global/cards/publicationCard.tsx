import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

interface PublicationProps {
    title: string,
    date: string,
    readingTime: number,
    contributor: string[],
    path: string
}
const PublicationCard = ({ title, date, readingTime, contributor, path }: PublicationProps) => {
  return (
    <div className="relative group p-5 space-y-6 bg-background-base/70 hover:bg-background-base rounded-xl transition-all duration-200">
      <h3 className="font-medium leading-8 max-w-5xl">{title}</h3>
      <div className="flex items-center gap-3">
        <p className="text-sm font-medium">{date}</p>
        <span className="h-1 w-1 block bg-text-mute rounded-full"></span>
        <p className="text-sm font-medium">{readingTime}min read</p>
      </div>
      <div className="mb-0 max-w-2/3 flex flex-wrap gap-2 text-sm text-text-base font-medium">
        {contributor.map((name, index)=>(
            <h5 key={index}>{name} {index < name.length - 1 && ","}</h5>
        ))}
      </div>
      <Link to={path} className="h-10 w-10 absolute right-5 bottom-5 flex justify-center items-center bg-background-surface group-hover:bg-primary group-hover:text-text-invert rounded-full transition-all duration-200">
        <ArrowUpRight size={20} strokeWidth={1.5} />
      </Link>
    </div>
  )
}

export default PublicationCard