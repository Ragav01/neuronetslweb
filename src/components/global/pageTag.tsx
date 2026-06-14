
interface TagProps {
    title: string
}
const PageTag = ({title}:TagProps) => {
  return (
    <div className="px-4 py-2 inline-block text-xs font-medium uppercase border border-border-base rounded-full">{title}</div>
  )
}

export default PageTag