import { CaseStudyCard, PageTag } from "../../../components"

const CaseStudy = () => {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <PageTag title="Case study"/>
        <h2>Hear Directly From Neuronet Experts</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {Array.from({length:10}).map((_, index)=>(
          <CaseStudyCard 
            key={index}
            title={"Test 5 Visceral and Subcutaneous Abdominal Fat Predict Brain Volume Loss at Midlife in 10,001 Individuals"} 
            date={"May 15, 2026"} 
            readingTime={6} 
            name={"Dr Liam Reilly"} 
            des={"MBBS, MRCP, FRCR"} 
            path={'/articles/case-studie/details'} 
          />
        ))}
      </div>
    </section>
  )
}

export default CaseStudy