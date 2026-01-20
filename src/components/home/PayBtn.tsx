import { styles } from "@/styles/styles";
import { Button } from "../ui/button";

export default function PayBtn() {
    return (
        <div className={`${styles.container} mt-auto`}>
            <div className="flex flex-col text-center items-center">
                <Button className="py-5 w-full text-[16px] font-medium leading-[150%] my-2 text-[#FFFFFF] bg-[#2A2A2A] rounded-2xl h-16 cursor-pointer">Оплатить</Button>
                <p className="font-semibold text-[13px] leading-3.5 text-[#64656A] max-w-[250px] py-2">
                    Нажимая на кнопку «Оплатить», <br/>
                    вы соглашаетесь с <span className="text-[#1A1C21] underline">условиями оферты</span>
                </p>
            </div>
        </div>
    )
}
