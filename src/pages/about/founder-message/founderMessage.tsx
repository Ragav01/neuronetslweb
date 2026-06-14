import { PageTag } from "../../../components"
import ProfileImg from '../../../assets/doc-bimsara.png'

const FounderMessage = () => {
    return (
        <section className="flex flex-col md:flex-row justify-between gap-10">
            <div className="md:w-4/12 space-y-8">
                <img src={ProfileImg} alt="Profile" className="bg-background-base rounded-2xl" />
                <div className='md:mb-10 space-y-3'>
                    <h3>Dr Bimsara Senanayake</h3>
                    <p className="text-text-base">Founder, NeuRONet <br /> Senior Consultant Neurologist <br /> National Hospital of Sri Lanka</p>
                </div>
            </div>
            <div className='md:w-7/12 space-y-4'>
                <PageTag title='Message from the Founder' />
                <p className="text-text-base">Neurological disorders are emerging as one of the greatest healthcare challenges of our time, affecting individuals, families, and healthcare systems worldwide. In Sri Lanka, while clinical expertise continues to grow, locally driven neurological research remains limited despite the increasing burden of disease.</p>
                <p className="text-text-base">NeuRONet was established with a simple yet ambitious vision: to create a collaborative platform where clinicians, researchers, and trainees can work together to advance clinical neurology research that reflects the needs of our population. By generating locally relevant evidence, fostering international partnerships, and strengthening research capacity, we aim to bridge the gap between scientific discovery and patient care.</p>
                <p className="text-text-base">Beyond research, NeuRONet represents a commitment to mentorship, ethical practice, and the development of future leaders in neurology and neuroscience. We believe that meaningful progress arises from collaboration, shared knowledge, and collective purpose.</p>
                <p className="text-text-base">As we begin this journey, we welcome partnerships with individuals and institutions who share our vision of advancing clinical neurological research and science.</p>
            </div>
        </section>
    )
}

export default FounderMessage