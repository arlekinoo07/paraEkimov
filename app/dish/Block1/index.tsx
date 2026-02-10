import Image from "next/image";

export default function Block1() {
    return(
        <div className="font-unbounded h-203 flex flex-col items-center justify-center pt-30">
            <div className="flex flex-col gap-17">
                <div className="flex items-center justify-center gap-22.5">
                    <Image src="/photoDishB1.png" alt="meal" priority width={710} height={438}></Image>
                    <div>
                        <p className="text-[64px] font-semibold whitespace-pre-line">{`Круассан с\n миндальным\n кремом`}</p>
                        <p className="text-[48px] font-bold">180 ₽</p>
                    </div>
                </div>
                <div className="flex flex-col gap-5 items-center justify-center">
                    <div className="w-full">
                        <p className="text-[40px] font-bold">Описание</p>
                    </div>
                    <p className="text-[20px] whitespace-pre-line">{`Свежевыпеченный слоёный круассан с хрустящей золотистой корочкой, наполненный нежным миндальным\n кремом на основе сливочного масла и молотого миндаля. Сверху посыпан сахарной пудрой и миндальными\n  лепестками. Идеально подходит к утреннему кофе или латте.`}</p>
                </div>
            </div>
        </div>
    );
}