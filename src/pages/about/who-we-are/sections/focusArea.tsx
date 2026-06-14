import { PageTag } from "../../../../components"
import FocusAreaImg from "../../../../assets/img/focus-area.svg"

const FocusArea = () => {
    return (
        <section>
            <div className="space-y-4 ">
                <PageTag title="Focus area" />
                <h2>Supporting Key Neurology Research</h2>
            </div>
            <img src={FocusAreaImg} alt="FocusAreaImg" />
        </section>
    )
}

export default FocusArea