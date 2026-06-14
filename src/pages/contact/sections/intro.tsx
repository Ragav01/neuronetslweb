import { Mail, MapPin, PhoneCall } from "lucide-react"

const Intro = () => {
  return (
    <section className="space-y-6 md:space-y-14">
      <div className="max-w-6xl mx-auto md:flex flex-col items-center space-y-4">
        <div className="space-y-2 md:text-center">
          <h2>Let’s Connect</h2>
          <p>Reach out for inquiries, collaborations, or just to say hello. We're eager to connect!</p>
        </div>
      </div>
      {/* Contact Details */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between gap-4 md:gap-14">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex justify-center items-center bg-primary rounded-full text-text-invert"><MapPin size={18} /></div>
          <div>
            <p className="text-sm uppercase font-medium">Address</p>
            <h5 className="font-medium">Institute of Neurology, <br /> The National Hospital of Sri Lanka.</h5>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex justify-center items-center bg-primary rounded-full text-text-invert"><PhoneCall size={18} /></div>
          <div>
            <p className="text-sm uppercase font-medium">Phone number</p>
            <h5 className="font-medium">+94 771 234 567</h5>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex justify-center items-center bg-primary rounded-full text-text-invert"><Mail size={18} /></div>
          <div>
            <p className="text-sm uppercase font-medium">Email</p>
            <h5 className="font-medium">neuronetsl@gmail.com</h5>
          </div>
        </div>
      </div>
      
    </section>
  )
}

export default Intro