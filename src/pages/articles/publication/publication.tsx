
import { PageTag, PublicationCard } from "../../../components"

const Publication = () => {
  return (
    <section className="space-y-10">
      <div className="space-y-4">
        <PageTag title="Research Papers and Abstracts"/>
        <h2>Hear Directly From Neuronet Experts</h2>
      </div>
      <div className="space-y-4">
        {Array.from({length:10}).map((_, index)=>(
          <PublicationCard 
            key={index}
            title={"Test 5 Visceral and Subcutaneous Abdominal Fat Predict Brain Volume Loss at Midlife in 10,001 Individuals"} 
            date={"April 12, 2026"} 
            readingTime={7} 
            contributor={[
              "Dr Marco Silva",
              "Dr Fiona Zhang",
              "Dr Clara Jensen ",
              "Dr Ravi Patel"
            ]} 
            path={'/articles/publication/details'}
          />
        ))}
      </div>
    </section>
  )
}

export default Publication