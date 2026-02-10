import Image from "next/image";

export default function Block1() {
    return(
        <div className="">
            <Image src="/backMenuB1.png" fill priority alt="back" className="absolute -z-10"></Image>
            <div className="relative flex flex-col items-center justify-center gap-3.5 font-unbounded text-white pt-64">
                <p className="text-[56px] font-semibold">Кофейня GOOD MOOD</p>
                <p className="text-[28px]">Место, где настроение пахнет кофе</p>
            </div>
        </div>
    );
}