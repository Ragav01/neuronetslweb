import { PageTag } from "../../components"
import Img from "../../assets/img/research-detailsjpg.png"
import CollaborationImage from "../../assets/img/research-collaborate.jpg"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

const ResearchDetails = () => {
  return (
    <section className="space-y-4">
        <PageTag title="Ongoing Research"/>
        <div className="flex flex-col md:flex-row justify-between gap-20">
            <div className="md:w-7/12 space-y-10">
                <div className="space-y-3">
                    <h2>Parkinson’s Disease</h2>
                    <p>Your oral health is an essential part of overall well-being. Our dental care service covers everything from routine check-ups to advanced procedures, ensuring your teeth stay strong, healthy, and beautiful. But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness.</p>
                </div>
                <div className="space-y-8">
                    <div className="space-y-3">
                        <h4>Key Services Offered</h4>
                        <p>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness.</p>
                    </div>
                    <div className="space-y-3">
                        <h4>Dental Care Benefit</h4>
                        <p>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful.</p>
                    </div>
                    <ul className="space-y-2 ml-4 list-decimal font-medium">
                        <li>Routine Check-Ups & Cleaning</li>
                        <li>Pain relief and prevention of future issues</li>
                        <li>Enhanced confidence with a beautiful smile</li>
                        <li>Long-lasting and effective treatments</li>
                    </ul>
                    <img src={Img} alt="" className="w-full"/>
                    <p>On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire, that they cannot foresee These cases are perfectly simple and easy to distinguish. In a free hour, when our power of choice is untrammelled and when avoided.</p>
                </div>
            </div>
            <div className="md:w-4/12 space-y-6">
                <div className="w-full h-70">
                    <img src={CollaborationImage} alt="" className="w-full h-full object-cover rounded-2xl" />
                </div>
                <div className="p-5 bg-background-base rounded-2xl space-y-4">
                    <h3>Collaborate</h3>
                    <p>Partner with us to advance neurological research globally.</p>
                    <Link to={'/'} className="flex justify-center items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-text-invert rounded-lg">
                        Contact Us
                        <ArrowRight size={18}/>
                    </Link>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ResearchDetails