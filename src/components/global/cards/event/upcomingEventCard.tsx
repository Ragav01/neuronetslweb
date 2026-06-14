import { CalendarCheckIcon, Clock, MapPin, X } from "lucide-react"
import { useState } from "react";

interface EventList {
    cover: string,
    title: string,
    description: string,
    date: string,
    time: string,
    location: string
}
const UpcomingEventCard = ({ cover, title, description, date, time, location }: EventList) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <div className='bg-background-base rounded-2xl relative'>
                <div className="w-16 text-center absolute left-4 top-4 rounded-md overflow-hidden">
                    <div className="bg-primary px-4 py-1">
                        <p className="text-sm text-text-invert">Apr</p>
                    </div>
                    <div className="bg-amber-300 py-2">
                        <h3>12</h3>
                    </div>
                </div>
                <img src={cover} alt="cover-image" className='w-full h-50 md:h-60 object-cover rounded-t-xl' />
                <div className="space-y-4 p-4">
                    <p className="text-xs uppercase font-semibold text-text-base">Research</p>
                    <div className="space-y-3">
                        <h4>{title}</h4>
                        <p className="text-sm line-clamp-2">{description}</p>
                    </div>
                    <button onClick={() => setIsOpen(true)} className='w-full px-6 py-3 bg-primary hover:bg-primary/90 text-text-invert rounded-lg'>
                        Event details
                    </button>
                </div>
            </div>
            {/* Model */}
            {isOpen && 
            <div className="w-full h-full fixed top-0 left-0 z-100 p-2 bg-black/60">
                <div className="relative max-w-2xl mx-auto md:mt-30 mt-10 bg-background-base rounded-2xl">
                    <button onClick={() => setIsOpen(false)} className="absolute md:-right-10 md:top-0 right-2 top-2 h-8 w-8 bg-background-base flex items-center justify-center rounded-full">
                        <X size={20} className="text-text-base"/>
                    </button>
                    <div className="p-6 space-y-6">
                        <h3>{title}</h3>
                        <div className="md:h-82 w-full overflow-hidden rounded-2xl">
                            <img src={cover} alt="" className="w-full object-cover"/>
                        </div>
                        <div className="flex flex-wrap gap-y-3 gap-x-6">
                            <div className="flex items-center gap-2">
                                <span className="h-8 w-8 flex justify-center items-center bg-background-surface border border-border-mute rounded-full">
                                    <CalendarCheckIcon size={14} />
                                </span>
                                <p className="text-text-base font-medium">{date}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="h-8 w-8 flex justify-center items-center bg-background-surface border border-border-mute rounded-full">
                                    <Clock size={14} />
                                </span>
                                <p className="text-text-base font-medium">{time}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="h-8 w-8 flex justify-center items-center bg-background-surface border border-border-mute rounded-full">
                                    <MapPin size={14} />
                                </span>
                                <p className="text-text-base font-medium">{location}</p>
                            </div>
                        </div>
                        <p>{description}</p>
                    </div>
                </div>
            </div>
            }
        </>
    )
}

export default UpcomingEventCard