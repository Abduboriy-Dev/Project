import { cardTypes } from "@/constants/data";


export default function Cards({ visible = false }: { visible?: boolean }) {
    return (
        <div className={`${visible ? "block" : "hidden"} mb-2`}>
            <ul className="flex items-center grayscale-100 opacity-50">
                {
                    cardTypes.map(({ id, img }) => {   
                        return <li key={id}>
                            <img src={img} alt="" />
                        </li>
                    })
                }
            </ul>
        </div>
    )
}
