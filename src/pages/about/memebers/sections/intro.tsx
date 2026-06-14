import { PageTag } from "../../../../components"
import CoverImg from "../../../../assets/img/about-memebers-cover.jpg"

const Intro = () => {
  return (
    <section>
        <div className="space-y-4">
            <PageTag title="Executive Committee "/>
            <h2>A Culture Built on Collaboration <br /> and Passion</h2>
        </div>
        <div className="mt-10 rounded-2xl overflow-hidden">
            <img src={CoverImg} alt="about-who-we-are" className="w-full h-96 md:h-fit object-cover"/>
        </div>
    </section>
  )
}

export default Intro