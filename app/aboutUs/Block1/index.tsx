import Image from "next/image";

export default function Block1() {
    return (
        <div className="font-unbounded">
            <Image src="/backAboutUsB1.png" alt="back" fill priority className="relative -z-10"></Image>
            <div className="flex flex-col items-center justify-center pt-50">
                <p className="text-[56px] font-bold text-white">Кофейня GOOD MOOD</p>
                <p className="text-[28px] text-white">Место, куда хочется возвращаться</p>
            </div>
        </div>
    );
}