import { PageTag } from "../../../../components"
import CoverImg from '../../../../assets/img/about-who-we-are-cover.jpg'

const Intro = () => {
  return (
    <section>
        <div className="space-y-4">
            <PageTag title="Who we are"/>
            <h2>The Story Behind NeuRONet’s <br /> Research Excellence</h2>
        </div>
        <div className="my-10 rounded-2xl overflow-hidden">
            <img src={CoverImg} alt="about-who-we-are" className="w-full h-96 md:h-fit object-cover"/>
        </div>
        <div className="space-y-3">
          <p className="text-primary">The Neurology Research Organisational Network (NeuRONet) was founded on the 2nd of October 2025 by a group of specialist neurologists and trainees in neurology, led by Dr. Bimsara Senanayake, Senior Consultant Neurologist, Institute of Neurology, National Hospital of Sri Lanka (NHSL). The birth of NeuRONet stems from a shared vision and a long-standing research culture at Ward 84, National Hospital of Sri Lanka. Ward 84 is a neurology unit both nationally and internationally recognised for its academic excellence and clinical innovation in neurology.</p>
          <p className="text-primary">The network represents a close-knit community of neurologists, physician-scientists, and trainees, all past or present mentees of Dr Bimsara Senanayake who share a vision of collaborative research, mentorship, and scientific advancement. Over the years under his leadership this unit has contributed to numerous high-quality research studies, clinical trials, and scientific publications that have influenced neurological practice in Sri Lanka and abroad.</p>
        </div>
    </section>
  )
}

export default Intro