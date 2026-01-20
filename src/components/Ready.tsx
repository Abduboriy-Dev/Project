import { Icon } from "./Icon";
import { Button } from "./ui/button";

export default function Ready() {
    return (
        <div className="flex flex-col gap-2.5 mt-auto py-2">
            <Button className="bg-transparent py-5 h-16 border border-[#2A2A2A] rounded-2xl text-[16px] leading-[150%] text-[#2A2A2A] font-medium"><Icon name="download" className="block w-[19px] h-[19px]" /> Получить квитанцию</Button>
            <Button className="h-16 py-6.5 text-[17px] font-medium rounded-2xl bg-[#2A2A2A]">Готово</Button>
        </div>
    )
}
