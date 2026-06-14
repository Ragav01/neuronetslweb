import { InsightCard, PageTag } from "../../../components"
import Cover from '../../../assets/img/insight-image.jpg'

const Insight = () => {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <PageTag title="insights"/>
        <h2>Hear Directly From Neuronet Experts</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({length:10}).map((_, index)=>(
          <InsightCard key={index} cover={Cover} date="May 15, 2026" readingTime={6} title={"Test 5 Visceral and Subcutaneous Abdominal Fat Predict Brain Volume Loss at Midlife in 10,001 Individuals"}  path={"/articles/insight/details"}/>
        ))}
      </div>
    </section>
  )
}

export default Insight