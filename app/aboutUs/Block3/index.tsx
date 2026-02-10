import Image from "next/image";

export default function Block3() {
    return(
        <div className="bg-black text-white h-120 font-unbounded flex items-center justify-center gap-26.25">
            <Image src="/photoAboutUsB3.png" priority width={613} height={409} alt="photo"></Image>
            <div className="flex flex-col gap-5">
                <p className="text-[32px] font-bold">Информация о кофейне</p>
                <p className="text-[20px] text-[#E3E3E3B2] whitespace-pre-line">{`GOOD MOOD — это уютная городская кофейня, где\n можно насладиться качественным кофе, вкусными\n десертами и тёплой атмосферой. Мы создали\n пространство для отдыха, работы и приятных встреч.`}</p>
            </div>
        </div>
    );
}