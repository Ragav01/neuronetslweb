
import CoverImg from '../../../assets/img/insight-cover-image.jpg'
import { PublicationCard } from '../../../components'
import Avatar from '../../../assets/img/avatar.png'
import { Link } from 'react-router-dom'
import X from '../../../assets/icons/X.svg'
import FaceBook from '../../../assets/icons/Facebook.svg'
import Instagram from '../../../assets/icons/Instagram.svg'

const PublicationDetails = () => {
  return (
    <>
      <section className='flex flex-col md:flex-row justify-between gap-4'>
        <div className='md:w-8/12 space-y-8'>
          <h2>Test 5 Visceral and Subcutaneous Abdominal Fat Predict Brain Volume Loss </h2>
          <div className='w-full h-98'>
            <img src={CoverImg} alt="" className='w-full h-full object-cover rounded-2xl' />
          </div>
          <div className='space-y-3'>
            <h3>Essential Marketing Knowledge Awaits</h3>
            <p>Follow the to may with deceleration has if of make called did managers rewritten him, they the made story immune theory is reported and beginning for build been did the I but the all in head we harmonics. Between municipal morals, had her fresh with parts the better shortcuts. Stick sleeping have of human of as how let's snow out but on use what's country. Go point with was that success and there first software their specially attribute I cheerful, events, when and especially cheek, we've did and about depend as people office. Went as carefully texts feedback the equation.</p>
          </div>
          <div className='space-y-3'>
            <h3>The Fixed Enormity, This Thousands Turner</h3>
            <p>The classes and uneasiness, his ticking service, what something it bear extended had sooner sort we're of one possible to found switching the him, over coming fully hard such to least, would with poverty if time reached decorated boss in and, early rest was a the wrong and of to life still some copy times of leave certainly salesman quarter done came but very english length observed, could told it's in myself picture some two like him in blind and from through cache legs, the watching a an expected canvassing on you can of be there instance, in to the.</p>
          </div>
          <div className='space-y-3'>
            <h3>And Embarrassed been Create</h3>
            <p>Made produce we are distinct place law, can gone evening. Let word never from thought. Much do it and relays the a of may about been leaves word couldn't negotiations oh, are in out five. Better their a overhauls devotion the ports, on to the a western ride for carefully display there even if literature it was two herself an ducks texts. Are include it day the behind big what following boss's different we heavy page time, labour, didn't who target, would laid in they I let's the semantics, were what the refinement an head intermixing a area it's me. Through of so bed handed themselves move decision-making. The let's everything agency, to could in blind in with as privilege evening.</p>
            <ul className='ml-5 list-disc'>
              <li>Comment, tag team members, and share updates instantly</li>
              <li>Keep all communication tied to the specific task or project</li>
            </ul>
          </div>
          <div className='space-y-3'>
            <h3>As have to Achieves Always People</h3>
            <p>Fresh proper didn't how the of such I that a ill for to yet between them. Last his process you so dissolute in was advised is far all line much other it the being and out multi doesn't attentive never but and the and to completely salesmen had have and plan subjective was hometown be career to be onto loyalty. Man vows manipulate a as the for of slight he which still were duckthemed and to room the suspicious than recommended. And, at of and isn't high and privilege the drew his familiarity that he being blind behavioural her for.</p>
          </div>
        </div>
        <div className='md:w-3/12'>
          <div className='space-y-4'>
            <div className='space-y-5 bg-background-base p-4 rounded-lg'>
              <div className='pb-3 border-b border-border-mute'>
                <p className='uppercase font-medium text-sm text-text-base'>Details</p>
              </div>
              <div className='space-y-3'>
                <div className='flex justify-between gap-2'>
                  <p className='text-sm uppercase font-medium'>Date</p>
                  <p className='text-text-base uppercase text-sm font-medium'>May 15, 2026</p>
                </div>
                <div className='flex justify-between gap-2'>
                  <p className='text-sm uppercase font-medium'>Category</p>
                  <p className='text-text-base uppercase text-sm font-medium'>Article</p>
                </div>
                <div className='flex justify-between gap-2'>
                  <p className='text-sm uppercase font-medium'>Reading</p>
                  <p className='text-text-base uppercase text-sm font-medium'>10 min</p>
                </div>
              </div>
            </div>
            {/* Author */}
            <div className='space-y-5 bg-background-base p-4 rounded-lg'>
              <div className='pb-3 border-b border-border-mute'>
                <p className='uppercase font-medium text-sm text-text-base'>Author</p>
              </div>
              <div className="mb-0 flex items-center gap-3">
                <div className="h-9 w-9 overflow-hidden rounded-full bg-amber-50">
                  <img src={Avatar} alt="" className="object-cover" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-sm font-medium">Dr Liam Reilly</h5>
                  <p className="text-xs font-medium">MBBS, MRCP, FRCR</p>
                </div>
              </div>
            </div>
            {/* Contributor */}
            <div className='space-y-5 bg-background-base p-4 rounded-lg'>
              <div className='pb-3 border-b border-border-mute'>
                <p className='uppercase font-medium text-sm text-text-base'>Share</p>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-text-base text-sm font-medium">
                <h5>Dr Marco Silva,</h5>
                <h5>Dr Fiona Zhang,</h5>
                <h5>Dr Clara Jensen,</h5>
                <h5>Dr Ravi Patel,</h5>
              </div>
            </div>
            {/* Share */}
            <div className='space-y-5 bg-background-base p-4 rounded-lg'>
              <div className='pb-3 border-b border-border-mute'>
                <p className='uppercase font-medium text-sm text-text-base'>Contributor</p>
              </div>
              <div className='space-y-4'>
                <Link to={''} className='flex items-center gap-3'>
                  <img src={X} alt="X" />
                  <h5 className='text-sm text-text-base'>Twitter</h5>
                </Link>
                <Link to={''} className='flex items-center gap-3'>
                  <img src={FaceBook} alt="X" />
                  <h5 className='text-sm text-text-base'>Facebook</h5>
                </Link>
                <Link to={''} className='flex items-center gap-3'>
                  <img src={Instagram} alt="X" />
                  <h5 className='text-sm text-text-base'>Instagram</h5>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className='space-y-6'>
        <h3>More Publications</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {Array.from({length:2}).map((_, index)=>(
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
    </>
  )
}

export default PublicationDetails

