'use client'

import Link from 'next/link'

export default function Footer() {
    return(
        <div className="font-unbounded w-screen h-27.5 flex items-center justify-center">
            <div className="flex items-center justify-between w-full mx-15.5">
                <div className="flex items-center justify-center gap-13.75 text-[20px]">
                    <Link href="/aboutUs"><p className="cursor-pointer">О кофейне</p></Link>
                    <Link href="/menu"><p className="cursor-pointer">Меню</p></Link>
                    <Link href="/main#block3"><p className="cursor-pointer">О нас</p></Link>
                </div>
                <div className="flex flex-col items-center justify-center">
                    <p className="text-[30px] font-semibold">GOOD MOOD</p>
                    <p className="text-[20px]">© 2026 GOOD MOOD</p>
                </div>
            </div>
        </div>
    );
}