import Image from "next/image";

export default function Block4() {
    return(
        <div className="h-121.25 bg-black flex gap-13 items-center justify-center font-unbounded">
            <Image src="/photoAboutUsB5.png" alt="photo" width={613} height={409} priority ></Image>
            <div className="flex flex-col gap-5">
                <p className="text-[32px] text-white whitespace-pre-line">{`Ценности и подход к\n приготовлению кофе`}</p>
                <p className="text-[20px] text-[#E3E3E3B2] whitespace-pre-line">{`Мы используем отборные кофейные зёрна и следим за\n качеством на каждом этапе приготовления. Для нас\n важно, чтобы каждый напиток был не просто вкусным, а\n дарил хорошее настроение .`}</p>
            </div>
        </div>
    );
}