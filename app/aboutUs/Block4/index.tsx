import Image from "next/image";

export default function Block4() {
    return(
        <div className="h-120 bg-white flex gap-13 items-center justify-center font-unbounded">
            <div className="flex flex-col gap-5">
                <p className="text-[32px] text-black">История и концепция</p>
                <p className="text-[20px] text-[#2C2C2CB2] whitespace-pre-line">{`Идея GOOD MOOD появилась из желания создать место,\n куда хочется приходить каждый день. Наша концепция —\n сочетание современного дизайна, дружелюбного\n сервиса и любви к деталям.`}</p>
            </div>
            <Image src="/photoAboutUsB4.png" alt="photo" width={613} height={409} priority ></Image>
        </div>
    );
}