import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

interface MemberData {
  profile: string,
  name:string,
  position: string,
  link: string
}
const MemberCard = ({profile,name,position,link}:MemberData) => {
  return (
    <div className="bg-background-base pt-6 space-y-6 rounded-2xl">
      <div className="h-40 w-40 mx-auto rounded-full overflow-hidden bg-background-surface">
        <img src={profile} alt="profile" />
      </div>
      <div className="p-4 flex justify-between items-start border-t border-border-mute">
        <div className="space-y-2">
          <h4>{name}</h4>
          <p className="uppercase text-xs font-semibold">{position}</p>
        </div>
        <Link to={link} className="h-10 w-10  flex justify-center items-center bg-background-surface hover:bg-primary hover:text-text-invert rounded-full">
          <ArrowUpRight size={20} strokeWidth={1.5}/>
        </Link>
      </div>
    </div>
  )
}

export default MemberCard