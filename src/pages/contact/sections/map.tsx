
const Map = () => {
  return (
    <section className="flex flex-col md:flex-row gap-6">
      <div className="md:w-8/12 rounded-2xl overflow-hidden">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.7644195474227!2d79.86641707499648!3d6.918742893080865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25974bb2bbc83%3A0xeeb6e8e47655f428!2sNational%20Hospital%20-%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1781201314875!5m2!1sen!2slk" width="100%" height="350"  loading="lazy"></iframe>
      </div>
      <div className="md:w-4/12 p-6 flex flex-col justify-between bg-primary rounded-2xl">
        <div className="space-y-3">
          <div className="inline-block px-3 py-1 text-sm text-text-invert border border-border-invert rounded-full">Visit Us</div>
          <h3 className="text-text-invert font-normal">Our general office hours are Monday to Friday.</h3>
        </div>
        <h3 className="text-text-invert font-normal">8:30 AM to 4:30 PM</h3>
        <p className="text-text-invert/70">For appointments or specific departmental visits, please contact us in advance to ensure availability.</p>
      </div>
    </section>
  )
}

export default Map