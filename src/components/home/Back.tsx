import { styles } from "@/styles/styles";
import { FaAngleLeft } from "react-icons/fa6";

export default function Back() {
    return (
        <div className="flex items-center cursor-pointer">
            <FaAngleLeft className="text-[16px] text-[#1A1C21]" />
            <span className={`${styles.textSm} ml-2 text-[#64656A]`}>Назад</span>
        </div>
    )
}
