import { PageTag } from "../../../../components"

const OurPeople = () => {
  return (
    <section className="flex flex-col lg:flex-row gap-6 relative">
        <div className="lg:w-1/2 space-y-4">
            <PageTag title="Our Team"/>
            <h2>Empowering with Expertise & Experience</h2>
        </div>
        <div className="lg:w-1/2 space-y-10">
            <div className="lg:mt-14">
                <p className="text-primary">The founding Executive Committee consists of 15 members. The inaugural meeting of this Committee took place on the 2nd of October 2025 at the Institute of Neurology, National Hospital of SriLanka, with both physical and virtual participation. A constitution was formally adopted at this meeting with a clear vision and objectives.</p>
            </div>
        </div>
    </section>
  )
}

export default OurPeople