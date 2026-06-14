import { Link } from 'react-router-dom'
import ProfileImg from '../../../assets/doc-bimsara.png'
import { MemberCard, PageTag } from '../../../components'
import { ArrowRight } from 'lucide-react'

interface MemberList {
  profile: string,
  name:string,
  position: string,
  link: string
}
interface Expertise{
    title: string
}
const MemberDetails = () => {
    const memberListData: MemberList[]=[
        {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'/about/members/member-details' },
        {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'#' },
        {profile:ProfileImg, name:'Dr Bimsara Senanayake', position:'President', link:'#' },
    ]
    const expertiseList: Expertise[]=[
        {title: 'Stroke and cerebrovascular diseases'},
        {title: 'Thrombolysis and endovascular neurology'},
        {title: 'Clinical trials and protocol development'},
        {title: 'Headache and migraine disorders'},
        {title: 'Acute neurology and critical care'},
        {title: 'Neurovascular imaging (CT angiography, MRI perfusion)'},
    ]
    return (
        <>
            <section className="flex flex-col md:flex-row justify-between gap-10">
                <div className="md:w-4/12 p-4 md:p-10 space-y-8 md:space-y-16 bg-background-base rounded-2xl">
                    <div className='h-52 w-52 mx-auto rounded-full overflow-hidden bg-background-surface'>
                        <img src={ProfileImg} alt="Profile" />
                    </div>
                    <div className='space-y-4'>
                        <p className='uppercase text-sm font-medium'>Expertise</p>
                        <div className='space-y-2 md:space-y-3'>
                            {expertiseList.map((item, index)=>(
                                <div key={index} className='inline-block px-4 py-2 border border-border-mute rounded-full'>
                                    {item.title}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='md:w-7/12 space-y-4'>
                    <PageTag title='President' />
                    <div className='md:mb-10 space-y-2'>
                        <h2>Dr Bimsara Senanayake</h2>
                        <h4>MD, DM, FRCP</h4>
                    </div>
                    <p>Dr. Bennett integrates evidence-based neurology with innovative diagnostic techniques to improve outcomes for stroke and vascular disorders. He has led national stroke registry projects, contributed to clinical trial protocols, and trained healthcare teams in neuro-emergency management.</p>
                    <p>John is the Worldwide Managing Partner, CEO, and Chairman of the Board of Directors at Finovate, where he oversees global strategy and operations while preserving Bain’s renowned culture. With over 20 years at the firm, John has advised global CEOs and is a recognized expert in deal advisory and value creation for portfolio companies.</p>
                    <p>He has a strong background in private equity, corporate mergers and acquisitions, and consumer products. John is also involved in sustainability initiatives and serves on the Board of Directors of Cancer, a non-profit focused on fighting pediatric cancer. He holds master’s degrees in civil engineering and multilingual business communication from the University of Ghent and is based in New York.</p>
                </div>
            </section>

            <section className='space-y-10'>
                <div className='space-y-4'>
                    <PageTag title='The experts'/>
                    <div className='md:flex justify-between'>
                        <h2>Meet More of Our Leaders</h2>
                        <Link to={''} className='hidden md:flex items-center gap-2 px-3 py-2 bg-primary text-text-invert rounded-lg'>View All <ArrowRight size={16}/></Link>
                    </div>  
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {memberListData.map((item, index)=>(
                    <MemberCard key={index} profile={item.profile} name={item.name} position={item.position} link={item.link} />
                    ))}
                </div>
            </section>
        </>
    )
}

export default MemberDetails