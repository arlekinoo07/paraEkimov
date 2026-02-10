'use client'

import Link from 'next/link'

import Image from "next/image";

export default function Block1() {
    return(
        <div className="w-screen h-126.75 text-white font-unbounded">
            <Image src="/backMainB1.png" alt="f" fill priority className="relative -z-10"></Image>
            <div className="flex flex-col items-center justify-center pt-55 gap-10.75">
                <div className="flex flex-col gap-3.5 items-center justify-center">
                    <p className=" text-[56px] font-bold">Кофейня GOOD MOOD</p>
                    <p className="text-[28px]">Место, где настроение пахнет кофе</p>
                </div>
                <div className="flex gap-4.5 items-center justify-center">
                    <button className="w-[320px] h-14.25 rounded-[21px] bg-[#F55F25] cursor-pointer">Забронировать столик</button>
                    <Link href="/menu" className="w-[320px] h-14.25 rounded-[21px] bg-[#2E5516] cursor-pointer flex items-center justify-center">Посмотреть меню</Link>
                </div>
            </div>
        </div>
    );
}