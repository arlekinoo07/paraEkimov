'use client'

import { useRouter } from 'next/navigation'

import Link from 'next/link'

export default function HeaderB1() {
          const router = useRouter()
    
        const goToBlock = () => {
            router.push('/main#block4')
      }
    return(
        <div className="font-unbounded w-screen h-20.5 flex items-center justify-center absolute text-black z-10">
                <div className="flex gap-40.5 items-center justify-center">
                    <div className="flex gap-13.5 items-center justify-center">
                        <Link href="/aboutUs"><p className="text-[20px] cursor-pointer">О кофейне</p></Link>
                        <Link href="/menu"><p className="text-[20px] cursor-pointer">Меню</p></Link>
                        <button onClick={goToBlock}><p className="text-[20px] cursor-pointer">О нас</p></button>
                    </div>
                    <div className="w-31.5 h-10.25 bg-gray-500 flex items-center justify-center">Лого</div>
                    <div className="flex gap-14.25 items-center justify-center">
                        <h2 className="text-[20px] cursor-pointer flex items-center justify-center">Написать отзыв</h2>
                        <div className="flex flex-col gap-0.5 font-serif items-center justify-center">
                            <p className="text-[20px] ">+7 (999)-888-65-75</p>
                            <p className="text-[20px]">Большая Якиманка 5, стр 1</p>
                        </div>
                    </div>
                </div>
        </div>
    );
}
