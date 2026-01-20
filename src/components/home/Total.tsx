import Back from "./Back";

export default function Total() {
    return (
        <div className="bg-[#FFFFFF] rounded-b-[20px] px-4 pt-2 pb-4 mb-4">
            <Back />
            <div className="flex flex-col mt-6">
                <span className="text-xs font-medium text-[#64656A] mb-1">Сумма к оплате</span>
                <span className="text-[28px] leading-[100%] font-bold text-[#1A1C21]">700 000 uzs</span>
            </div>
        </div>
    )
}
