import { useState } from "react";
import { PastEventCard } from "../../../components";
import CoverImg from '../../../assets/img/event-cover.jpg'

interface Tab {
  id: string;
  label: string;
};

const tabs: Tab[] = [
  { id: "all", label: "All Events" },
  { id: "research", label: "Research" },
  { id: "webinar", label: "Webinar" },
  { id: "workshop", label: "Workshop" },
];
const PastEvents = () => {
  const [activeTab, setActiveTab] = useState("all");
  return (
    <section className="space-y-10">
      <div className="space-y-3 text-center">
        <h2>Moments We Shared</h2>
        <p>Relive the experiences that inspired, connected, and strengthened our community <br /> through a collection of past events and highlights.</p>
      </div>
      <div className="hidden md:flex justify-center">
        <div className="inline-flex items-center rounded-md bg-background-base p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${activeTab === tab.id ? "bg-primary text-text-invert shadow-sm" : "text-text-mute hover:text-primary"} `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <PastEventCard 
          cover= {CoverImg} 
          title= "Neuroethics and Society 2025" 
          description="Innovation Summit 2025 is a premier global event focused on technology, entrepreneurship, digital transformation, and the future of emerging industries. The summit brings together top innovators, researchers, investors, startups, and industry leaders to explore groundbreaking ideas, futuristic solutions, and transformative technologies shaping tomorrow."
          path= '/events/past/details'
        />
        <PastEventCard 
          cover= {CoverImg} 
          title= "Neuroethics and Society 2024" 
          description="Innovation Summit 2024 is a premier global event focused on technology, entrepreneurship, digital transformation, and the future of emerging industries. The summit brings together top innovators, researchers, investors, startups, and industry leaders to explore groundbreaking ideas, futuristic solutions, and transformative technologies shaping tomorrow."
          path= '/events/past/details'
        />
      </div>
    </section>
  )
}

export default PastEvents