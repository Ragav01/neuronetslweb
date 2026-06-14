import { useState } from "react";
import ResearchCard from "../../../components/global/cards/researchCard";
import Cover from "../../../assets/img/research-image.jpg"

interface Tab{
    id: string;
    label: string;
};

const tabs: Tab[] = [
    { id: "all", label: "All Research" },
    { id: "ongoing", label: "Ongoing" },
    { id: "completed", label: "Completed" },
];

interface ResearchList{
    cover: string,
    title: string,
    description: string,
    path: string
}
const ResearchListData: ResearchList[] = [
    {cover: Cover, title: 'GemQueSST', description: 'Research on movement disorders and neurodegeneration.', path: '/research/details'},
    {cover: Cover, title: 'GemQueSST - GP2', description: 'Research on movement disorders and neurodegeneration.', path: '/research/details'},
    {cover: Cover, title: 'Parkinson’s Disease', description: 'Research on movement disorders and neurodegeneration.', path: '/research/details'},
    {cover: Cover, title: 'Parkinson’s Disease', description: 'Research on movement disorders and neurodegeneration.', path: '/research/details'},
    {cover: Cover, title: 'Parkinson’s Disease', description: 'Research on movement disorders and neurodegeneration.', path: '/research/details'},
]
const ResearchList = () => {
    const [activeTab, setActiveTab] = useState("all");
    return (
        <>
            <section className="py-0">
                <div className="inline-flex items-center rounded-md bg-background-base p-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${activeTab === tab.id ? "bg-primary text-text-invert shadow-sm" : "text-text-mute hover:text-primary" } `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </section>
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {ResearchListData.map((item, index)=>(
                    <ResearchCard key={index} cover={item.cover} title={item.title} description={item.description} path={item.path}/>
                ))}
            </section>
        </>
        
    )
}

export default ResearchList