import { PageTag } from "../../../../components"
import BgCover from '../../../../assets/img/why-us-bg.png'

const WhyUs = () => {
  return (
    <section className="flex flex-col lg:flex-row gap-6 relative">
        <div className="lg:w-1/2 space-y-4">
            <PageTag title="Why us"/>
            <h2>Why NeuRONet Matters</h2>
        </div>
        <div className="lg:w-1/2 space-y-10">
            <div className="space-y-4">
                <p className="text-primary">Neurological disorders are among the leading causes of disability worldwide, yet region-specific data from South Asia and especially in Sri Lanka remains limited.</p>
                <p className="text-primary">Neurological disorders such as stroke, epilepsy, Parkinson’s disease, multiple sclerosis and other demyelinating disorders along with neurodegenerative diseases like Alzheimer’s disease continue to rise globally. Much of the evidence guiding diagnosis and treatment originates from Western populations. NeuRONet aims to bridge this gap by generating high-quality research that reflects the unique clinical, genetic, and epidemiological characteristics of Sri Lankan patients</p>
            </div>
            <div className="flex flex-wrap gap-10">
                <div className="space-y-3">
                    <h2 className="font-semibold">5+</h2>
                    <p className="uppercase text-primary font-medium">Research studies</p>
                </div>
                <div className="space-y-3">
                    <h2 className="font-semibold">15+</h2>
                    <p className="uppercase text-primary font-medium">Active members</p>
                </div>
                <div className="space-y-3">
                    <h2 className="font-semibold">10+</h2>
                    <p className="uppercase text-primary font-medium">Published articles</p>
                </div>
            </div>
        </div>
        <span className="block h-96 w-96 absolute right-1/3 top-1/3 -z-20  bg-blue-400 blur-[200px]"></span>
        <img src={BgCover} alt="BgCover" className="w-full h-200 opacity-70 object-cover absolute inset-x-0 -z-10" />
    </section>
  )
}

export default WhyUs