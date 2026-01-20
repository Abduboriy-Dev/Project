import { styles } from "@/styles/styles";
import { Icon } from "./Icon";
import errorImg from "@/assets/images/error.svg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { FaAngleDown } from "react-icons/fa6";
import Ready from "./Ready";

export default function Cancel() {
    return (
        <div className={`${styles.container} min-h-screen flex flex-col`}>
            <div className="flex items-center justify-between py-2">
                <Icon name="close" className="text-[24px]" />
                <Icon name="open" className="text-[24px]" />
            </div>

            <div className="flex flex-col items-center justify-center bg-[#FFFFFF] rounded-3xl shadow-[0px_1px_4px_0px_#D1D5DB] mt-4 py-5 px-4.5">
                <div className="w-14 h-14 bg-[#FEF2F2] rounded-full flex items-center justify-center mb-4">
                    <img src={errorImg} alt="Error" className="w-6 h-6" />
                </div>
                <span className="text-[16px] leading-[150%] text-[#474747] font-normal mb-2">Оплата отменена</span>
                <span className="text-[20px] text-center font-semibold text-[#1A1C21]">Платёж был отменён пользователем</span>
            </div>

            <Accordion type="single" collapsible className="bg-[#FFFFFF] rounded-3xl shadow-[0px_1px_4px_0px_#D1D5DB] mt-2">
                <AccordionItem value="item-1">
                    <AccordionTrigger className="flex items-center gap-0 py-4 px-4">
                        <span className="text-[16px] font-medium leading-[150%] text-[#121212]">Детали платежа</span>
                        <FaAngleDown className="text-[19px] ml-auto text-[#1A1C21]" />
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-0">
                        <ul className="flex flex-col">
                            <li className="py-2 flex items-center justify-between">
                                <span className={styles.detailLabel}>Номер транзакции</span>
                                <span className={styles.detailInfo}>34535345345</span>
                            </li>
                            <li className="py-2 flex items-center justify-between">
                                <span className={styles.detailLabel}>Номер карты плательщика</span>
                                <span className={styles.detailInfo}>**6677</span>
                            </li>
                            <li className="py-2 flex items-center justify-between">
                                <span className={styles.detailLabel}>Статус платежа</span>
                                <span className={`${styles.detailInfo} flex items-center`}><img src={errorImg} className="w-4 h-4 mr-2" alt="" /> Отменено</span>
                            </li>
                            <li className="py-2 pb-6.5 flex items-center justify-between">
                                <span className={styles.detailLabel}>Время оплаты</span>
                                <span className={styles.detailInfo}>25-02-2025, 13:22:16</span>
                            </li>
                        </ul>
                    </AccordionContent>
                    <div className="flex items-center justify-between px-4 py-4.5 pt-0">
                        <span className={styles.detailLabel}>Сумма оплаты</span>
                        <span className="text-[16px] leading-[150%] text-[#1F1F1F] font-medium">700 000 uzs</span>
                    </div>
                </AccordionItem>
            </Accordion>

            <Ready />
        </div>
    )
}
