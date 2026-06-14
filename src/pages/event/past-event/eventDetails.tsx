import { CalendarCheckIcon, MapPin } from "lucide-react"
import Cover from '../../../assets/img/event-cover.jpg'
import EventVideoCover from '../../../assets/img/event-video-cover.jpg'
import Gallery from "./gallery"

const EventDetails = () => {
    return (
        <section className="max-w-5xl mx-auto space-y-10">
            <div className="flex flex-col justify-center items-center gap-4">
                <h2>Neuroethics and Society 2025</h2>
                <div className="flex flex-wrap gap-y-3 gap-x-6">
                    <div className="flex items-center gap-2">
                        <span className="h-8 w-8 flex justify-center items-center bg-background-surface border border-border-mute rounded-full">
                            <CalendarCheckIcon size={14} />
                        </span>
                        <p className="text-text-base font-medium">May 17, 2025</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="h-8 w-8 flex justify-center items-center bg-background-surface border border-border-mute rounded-full">
                            <MapPin size={14} />
                        </span>
                        <p className="text-text-base font-medium">Colombo, Sri Lanka</p>
                    </div>
                </div>
            </div>
            <div className="space-y-10">
                <img src={Cover} alt="cover" className="w-full object-cover rounded-2xl" />
                <div className="space-y-3">
                    <h3>Overview</h3>
                    <p>Innovation Summit 2025 is a premier global event focused on technology, entrepreneurship, digital transformation, and the future of emerging industries. The summit brings together top innovators, researchers, investors, startups, and industry leaders to explore groundbreaking ideas, futuristic solutions, and transformative technologies shaping tomorrow.</p>
                </div>
                <div className="space-y-3">
                    <h3>Key Highlights</h3>
                    <p>Innovation Summit 2025 is a premier global event focused on technology, entrepreneurship, digital transformation, and the future of emerging industries. The summit brings together top innovators, researchers, investors, startups, and industry leaders to explore groundbreaking ideas, futuristic solutions, and transformative technologies shaping tomorrow.</p>
                    <ul className="ml-5 space-y-2 list-disc">
                        <li>Live showcases of cutting-edge technologies</li>
                        <li>Startup product demonstrations</li>
                        <li>Live showcases of cutting-edge technologies</li>
                        <li>Keynote sessions on AI, Robotics, Sustainability & Future Tech</li>
                        <li>Fireside chats with global thought leaders</li>
                        <li>Expert-led workshops and panel discussions</li>
                    </ul>
                </div>
                <img src={EventVideoCover} alt="" className="w-full object-cover rounded-2xl" />
                <div className="space-y-8">
                    <h3>Gallary</h3>
                    <Gallery/>
                </div>
            </div>
        </section>
    )
}

export default EventDetails