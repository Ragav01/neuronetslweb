import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface ResearchList{
    cover: string,
    title: string,
    description: string,
    path: string
}

const ResearchCard = ({cover,title,description,path}:ResearchList) => {
  return (
    <div className='space-y-6 p-4 bg-background-base rounded-2xl'>
        <img src={cover} alt="cover-image" className='w-full object-cover rounded-xl' />
        <div className='space-y-2'>
            <h4>{title}</h4>
            <p>{description}</p>
        </div>
        <Link to={path} className='flex justify-between items-center px-6 py-3 bg-primary hover:bg-primary/90 text-text-invert rounded-lg'>
            Research Details
            <ArrowRight size={18}/>
        </Link>
    </div>
  )
}

export default ResearchCard