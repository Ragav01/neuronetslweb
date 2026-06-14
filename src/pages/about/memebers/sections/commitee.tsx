import { MemberCard } from "../../../../components"
import ProfileImg from "../../../../assets/doc-bimsara.png"

interface MemberList {
  profile: string,
  name:string,
  position: string,
  link: string
}
const Commitee = () => {
  const memberListData: MemberList[]=[
    {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' },
    {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' },
    {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' },
    {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' },
    {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' }
  ]
  return (
    <section className="mt-10">
      <div className="flex flex-col items-center">
        <h2>Executive Committee</h2>
        <div className="w-full sm:w-1/2 lg:w-1/3 md:p-2 my-6">
          <MemberCard profile={ProfileImg} name={'Dr Bimsara Senanayake'} position={'President'} link={'#'} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {memberListData.map((item, index)=>(
          <MemberCard key={index} profile={item.profile} name={item.name} position={item.position} link={item.link} />
        ))}
      </div>
    </section>
  )
}

export default Commitee