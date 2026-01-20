import { useState } from "react";
import { styles } from "@/styles/styles";
import { Input } from "../ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Cards from "./Cards";
import { Switch } from "@/components/ui/switch"
import humoInp from "@/assets/images/humoInp.svg"
import visaInp from "@/assets/images/visaInp.svg"
import { FaAngleDown } from "react-icons/fa6";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { detail } from "@/constants/data";
import { Icon } from "../Icon";

const PaySchema = z.object({
    number: z.string().refine((val) => /^\d{16}$/.test((val || "").replace(/\D/g, "")), { message: "Неверный номер карты" }),
    date: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Неверная дата карты"),
    cvv: z.string().regex(/^\d{3}$/, "Неверный CVV"),
    email: z.string().email("Неверный Email"),
});

export default function Pay() {
    const [switchCheck, setSwitchCheck] = useState(false);

    const form = useForm({
        resolver: zodResolver(PaySchema),
        mode: "onChange",
        defaultValues: {
            number: "",
            date: "",
            cvv: "",
            email: "",
        },
    });

    const [focused, setFocused] = useState({
        number: false,
        date: false,
        cvv: false,
        email: false,
    });

    const [showCards, setShowCards] = useState(false);

    const handleDateChange = (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 4) value = value.slice(0, 4);
        if (value.length >= 3) {
            value = value.slice(0, 2) + "/" + value.slice(2);
        }
        form.setValue("date", value, { shouldValidate: true, shouldDirty: true, shouldTouch: true });
    };

    const cardNumber = form.watch("number");

    return (
        <div className="p-2 bg-[#FFFFFF] rounded-3xl mx-2">
            <Cards visible={showCards} />
            <Form {...form}>
                <form className="flex flex-wrap">
                    <FormField
                        control={form.control}
                        name="number"
                        render={({ field }) => {
                            const isFocused = focused.number || field.value;
                            const firstDigit = field.value?.replace(/\s/g, '')[0];
                            const cardImage = firstDigit === '4' ? visaInp : humoInp;
                            return (
                                <FormItem className="w-full relative mb-2">
                                    <FormLabel className={`${styles.textSm} text-[#64656A] data-[error=true]:!text-[#64656A] absolute left-4 transition-all ${isFocused ? "top-3 text-xs" : "top-1/2 -translate-y-1/2"}`}>
                                        Номер карты
                                    </FormLabel>

                                    <FormControl>
                                        <Input {...field} placeholder={isFocused ? "0000 0000 0000 0000" : ""} onFocus={() => { setFocused(prev => ({ ...prev, number: true })); setShowCards(true); }}
                                            onBlur={(e) => {
                                                const hasValue = !!field.value;
                                                setFocused(prev => ({ ...prev, number: hasValue }));
                                                if (!hasValue) form.clearErrors('number');
                                                field.onBlur?.(e);
                                            }}
                                            maxLength={19} inputMode="numeric" pattern="[0-9]*"
                                            onChange={(e) => {
                                                let value = e.target.value.replace(/\D/g, "");
                                                value = value.slice(0, 16);
                                                const formatted = value.replace(/(\d{4})(?=\d)/g, "$1 ");
                                                field.onChange(formatted);
                                            }}
                                            className={`${styles.inputStyles} h-16 ${isFocused ? "pt-[35px] pb-3" : "py-[22.5px]"}`}
                                        />
                                    </FormControl>

                                    <img src={cardImage} className={`absolute right-4 top-4 w-11 h-8 ${!firstDigit ? 'hidden' : ''}`} alt="" />

                                    <FormMessage className="px-4" />
                                </FormItem>
                            )
                        }}
                    />
                    <div className="flex w-full gap-2">
                        <div className={`w-1/2 ${cardNumber.replace(/\s/g, '').length === 16 ? 'block' : 'hidden'}`}>
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => {
                                    const isFocused = focused.date || field.value;
                                    return (
                                        <FormItem className="relative">
                                            <FormLabel className={`${styles.textSm} text-[#64656A] data-[error=true]:!text-[#64656A] absolute left-4 transition-all ${isFocused ? "top-3 text-xs" : "top-1/2 -translate-y-1/2"}`}>
                                                Срок карты
                                            </FormLabel>

                                            <FormControl>
                                                <Input {...field} placeholder={isFocused ? "ММ/ГГ" : ""} onFocus={() => setFocused(prev => ({ ...prev, date: true }))}
                                                    onBlur={(e) => {
                                                        const hasValue = !!field.value;
                                                        setFocused(prev => ({ ...prev, date: hasValue }));
                                                        if (!hasValue) form.clearErrors('date');
                                                        field.onBlur?.(e);
                                                    }}
                                                    onChange={handleDateChange} maxLength={5}
                                                    className={`${styles.inputStyles} h-16 ${isFocused ? "pt-[35px] pb-3" : "py-[22.5px]"}`}
                                                />
                                            </FormControl>

                                            <FormMessage className="px-2" />
                                        </FormItem>
                                    )
                                }}
                            />
                        </div>
                        <div className={`w-1/2 ${cardNumber.replace(/\s/g, '').length === 16 && cardNumber[0] === '4' ? 'block' : 'hidden'}`}>
                            <FormField
                                control={form.control}
                                name="cvv"
                                render={({ field }) => {
                                    const isFocused = focused.cvv || field.value;
                                    return (
                                        <FormItem className="relative">
                                            <FormLabel className={`${styles.textSm} text-[#64656A] data-[error=true]:!text-[#64656A] absolute left-4 transition-all ${isFocused ? "top-3 text-xs" : "top-1/2 -translate-y-1/2"}`}>
                                                CVV
                                            </FormLabel>

                                            <FormControl>
                                                <Input {...field} placeholder={isFocused ? "000" : ""} onFocus={() => setFocused(prev => ({ ...prev, cvv: true }))}
                                                    onBlur={(e) => {
                                                        const hasValue = !!field.value;
                                                        setFocused(prev => ({ ...prev, cvv: hasValue }));
                                                        if (!hasValue) form.clearErrors('cvv');
                                                        field.onBlur?.(e);
                                                    }}
                                                    onChange={(e) => {
                                                        const digits = e.target.value.replace(/\D/g, "");
                                                        field.onChange(digits.slice(0, 3));
                                                    }}
                                                    inputMode="numeric" maxLength={3}
                                                    className={`${styles.inputStyles} h-16 ${isFocused ? "pt-[35px] pb-3" : "py-[22.5px]"}`}
                                                />
                                            </FormControl>

                                            <FormMessage className="px-2" />
                                        </FormItem>
                                    )
                                }}
                            />
                        </div>
                    </div>
                    <div className="w-full mb-2">
                        <div className="flex items-center gap-4 p-2 my-2">
                            <Switch checked={switchCheck} onCheckedChange={setSwitchCheck} />
                            <span className={`${styles.textSm, switchCheck ? "text-[#1C1C1C]" : "text-[#64656A]"}`}>Отправить чек</span>
                        </div>
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => {
                                const isFocused = focused.email || field.value;
                                return (
                                    <FormItem className={`relative ${switchCheck ? "block" : "hidden"}`}>
                                        <FormLabel className={`${styles.textSm} text-[#64656A] data-[error=true]:!text-[#64656A] absolute left-4 transition-all ${isFocused ? "top-3 text-xs" : "top-1/2 -translate-y-1/2"}`}>
                                            Введите Email
                                        </FormLabel>

                                        <FormControl>
                                            <Input {...field} placeholder="" onFocus={() => setFocused(prev => ({ ...prev, email: true }))}
                                                onBlur={(e) => {
                                                    const hasValue = !!field.value;
                                                    setFocused(prev => ({ ...prev, email: hasValue }));
                                                    if (!hasValue) form.clearErrors('email');
                                                    field.onBlur?.(e);
                                                }}
                                                className={`${styles.inputStyles} h-16 ${isFocused ? "pt-[35px] pb-3" : "py-[22.5px]"}`}
                                            />
                                        </FormControl>

                                        <FormMessage className="px-2 h-5" />
                                    </FormItem>
                                )
                            }}
                        />
                    </div>
                </form>
            </Form>

            <Accordion type="single" collapsible className="border-[0.5px] border-[#E5E7EB] rounded-3xl">
                <AccordionItem value="item-1">
                    <AccordionTrigger className="flex items-center gap-0 py-2 px-3">
                        <Icon name="detailLogo" className="text-[24px] !rotate-0" />
                        <span className={`${styles.textSm} ml-1.5`}>Детали платежа</span>
                        <FaAngleDown className="text-[19px] ml-auto text-[#1A1C21]" />
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-0">
                        <ul className="flex flex-col">
                            {
                                detail.map(({ id, title, name }) => {
                                    return <li key={id} className="py-2 flex flex-col">
                                        <span className="text-xs font-normal mb-1 text-[#64656A]">{title}</span>
                                        <p className="text-sm font-medium text-[#1A1C21]">{name}</p>
                                    </li>
                                })
                            }
                        </ul>
                        <h2 className="text-sm font-medium text-[#1A1C21] py-2">AKБ «UNIVERSAL BANK»</h2>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}