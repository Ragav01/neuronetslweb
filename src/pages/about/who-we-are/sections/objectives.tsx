import { PageTag } from "../../../../components"
import {Icon1Light, Icon2Light, Icon3Light, Icon4Light, Icon5Light, Icon6Light, Icon1Dark, Icon2Dark, Icon3Dark, Icon4Dark, Icon5Dark, Icon6Dark} from '../../../../assets/icons/objective-icons/index'

interface Objective {
    iconLight: string,
    iconDark: string,
    title: string,
    description: string
}
const Objectives = () => {
    const objective: Objective[]=[
        {iconLight: Icon1Light, iconDark: Icon1Dark, title:'Advance Research',description: 'Facilitate and coordinate high-quality clinical research'},
        {iconLight: Icon2Light, iconDark: Icon2Dark, title:'Build Capacity',description: 'Provide training, mentorship, and continuous professional development'},
        {iconLight: Icon3Light, iconDark: Icon3Dark, title:'Collaborate',description: 'Promote local and international partnerships'},
        {iconLight: Icon4Light, iconDark: Icon4Dark, title:'Uphold Ethics and Integrity',description: 'Ensure responsible research practices'},
        {iconLight: Icon5Light, iconDark: Icon5Dark, title:'Disseminate Knowledge',description: 'Organize scientific meetings, workshops, publications, and research repositories.'},
        {iconLight: Icon6Light, iconDark: Icon6Dark, title:'Advise and Advocate',description: 'Contribute expert guidance toward policy and standards'},

    ]
  return (
    <section className="space-y-12">
        <div className="space-y-4 ">
            <PageTag title="Objectives "/>
            <h2>Our Objective to Transform Neurology <br /> Research Together</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
            {objective.map((item, index)=>(
                <div key={index} className="group bg-background-base hover:bg-primary transition-all duration-400 p-4 rounded-2xl">
                    <div className="h-12 w-12 m-4 mb-20 bg-primary group-hover:bg-background-base flex items-center justify-center rounded-full">
                        <img src={item.iconLight} alt="icon" className="group-hover:hidden"/>
                        <img src={item.iconDark} alt="icon" className="hidden group-hover:block"/>
                    </div>
                    <div className="space-y-4 min-h-44 bg-background-surface p-4 rounded-xl">
                        <h4 className="h-12">{item.title}</h4>
                        <p>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default Objectives