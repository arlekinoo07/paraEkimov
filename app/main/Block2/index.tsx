import Image from "next/image";

export default function Block2() { 
    return(
        <div className="h-237.5 relative z-10 bg-white mt-15 flex flex-col items-center justify-center gap-9">
            <div className="flex flex-col items-center justify-center">
                <p className="text-[40px] font-bold font-unbounded">Наш интерьер</p>
                <p className="text-[26px] font-semibold font-unbounded">Интерьер, в который влюбляешься с первой чашки</p>
            </div>
            <div className="flex gap-10.75">
                <div className="flex flex-col gap-13.5">
                    <Image src="/photo2MainB2.png" alt="photo2" priority width={436} height={325}></Image>
                    <Image src="/photo2MainB2.png" alt="photo2" priority width={436} height={325}></Image>
                </div>
                <Image src="/photo1MainB2.png" alt="photo2" priority width={430} height={706}></Image>
                <div className="flex flex-col gap-13.5">
                    <Image src="/photo2MainB2.png" alt="photo2" priority width={436} height={325}></Image>
                    <Image src="/photo2MainB2.png" alt="photo2" priority width={436} height={325}></Image>
                </div>
            </div>
        </div>
    );
}