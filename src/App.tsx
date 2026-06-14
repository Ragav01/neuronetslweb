import { BrowserRouter, Route, Routes } from "react-router-dom"
import { CaseStudy, CaseStudyDetails, Contact, EventDetails, FounderMessage, Home, Insight, InsightDetails, MemberDetails, Members, PastEvents, Publication, PublicationDetails, Research, ResearchDetails, UpcomingEvents, WhoWeAre } from "./pages"
import { Footer, Navbar } from "./components"
import WaveBg from "./components/waveBg"


function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <WaveBg/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about/who-we-are" element={<WhoWeAre/>}/>
            <Route path="/about/members" element={<Members/>}/>
            <Route path="/about/members/member-details" element={<MemberDetails/>}/>
            <Route path="/about/founders-message" element={<FounderMessage/>}/>
            <Route path="/research" element={<Research/>}/>
            <Route path="/research/details" element={<ResearchDetails/>}/>
            <Route path="/events/upcoming" element={<UpcomingEvents/>}/>
            <Route path="/events/past" element={<PastEvents/>}/>
            <Route path="/events/past/details" element={<EventDetails/>}/>
            <Route path="/articles/publication" element={<Publication/>}/>
            <Route path="/articles/publication/details" element={<PublicationDetails/>}/>
            <Route path="/articles/case-studie" element={<CaseStudy/>}/>
            <Route path="/articles/case-studie/details" element={<CaseStudyDetails/>}/>
            <Route path="/articles/insight" element={<Insight/>}/>
            <Route path="/articles/insight/details" element={<InsightDetails/>}/>
            <Route path="/contact" element={<Contact/>}/>
          </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
