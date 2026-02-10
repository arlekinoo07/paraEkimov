'use client'
import { YMaps, Map, Placemark } from 'react-yandex-maps';
import Image from "next/image";


export default function Block4() {
    return(
        <section id='block4'>
            <div className="flex flex-col items-center justify-center font-unbounded gap-12.5 mb-16">
                <div className="flex flex-col gap-9">
                    <div className="flex flex-col gap-4.5 justify-center items-center">
                        <p className="text-[40px] font-semibold">Контакты</p>
                        <p className="text-[26px]">Всегда рады вас видеть</p>
                    </div>
                    <div className="flex gap-29.5">
                        <div className="flex gap-2.5">
                            <div>
                                <Image src="/icon1MainB4.png" alt="icon1" priority width={34} height={44}></Image>
                            </div>
                            <div>
                                <p className="text-[28px] font-semibold">Мы открыты:</p>
                                <p className="text-[23px] leading-10 whitespace-pre-line">{`Пн-Пт: 9:00-22:00\n Сб-Вс: 10:00-22:00`}</p>
                            </div>
                        </div>
                        <div className="flex gap-2.5">
                            <div>
                                <Image src="/icon2MainB4.png" alt="icon2" priority width={34} height={44}></Image>
                            </div>
                            <div>
                                <p className="text-[28px] font-semibold">Телефон:</p>
                                <p className="text-[23px]">+7 (999)-888-65-75</p>
                            </div>
                        </div>
                        <div className="flex gap-2.5">
                            <div>
                                <Image src="/icon3MainB4.png" alt="icon3" priority width={34} height={44}></Image>
                            </div>
                            <div>
                                <p className="text-[28px] font-semibold">Наш адрес:</p>
                                <p className="text-[23px]">Большая Якиманка 5, стр1</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-full h-100 rounded-xl overflow-hidden flex items-center justify-center">
                    <YMaps>
                    <Map
                        defaultState={{
                        center: [55.740380, 37.614680],
                        zoom: 16,
                        }}
                        width={1134}
                        height={493}
                    >
                        <Placemark geometry={[55.740380, 37.614680]} />
                    </Map>
                    </YMaps>
                </div>
            </div>
        </section>
    );
}