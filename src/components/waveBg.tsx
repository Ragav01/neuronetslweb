
const WaveBg = () => {
  return (
    <div
        className="w-screen h-screen fixed top-0 -z-100"
    >
        <div className="h-175 w-175 absolute -left-40 top-0  bg-blue-400 blur-[200px] opacity-25 md:opacity-40"></div>
        <div className="h-175 w-175 absolute -right-40 bottom-0 bg-sky-300 blur-[300px] opacity-25 md:opacity-40"></div>
    </div>
  )
}

export default WaveBg