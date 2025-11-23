"use client"

import Image from "next/image"
import about1Img from '../../public/about-1.png'
import about2Img from '../../public/about-2.png'
import { Check, MapPin } from "lucide-react"
import { WhatsappLogoIcon } from '@phosphor-icons/react' 

export function About(){
    return(
        <section className="bg-[#fdf6ec] py-16">
            <div className="containter px-4 mx-auto">
                <div className=" grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
                            <Image 
                                src={about1Img}
                                alt="foto do cachorro"
                                fill
                                quality={100}
                                className="object-cover hover:scale-110 duration-300    "
                                priority
                            />
                        </div>
                        <div className="absolute w-40 h-40 right-4 -bottom-8 border-4 overflow-hidden rounded-lg border-white">
                            <Image
                                src={about2Img}
                                alt="foto do cachorro"
                                fill
                                quality={100}
                                priority
                            />
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold">Sobre</h2>
                        <p className="text-zinc-500">Na PetJoy, acreditamos que cada pet merece uma experiência única, cheia de conforto, cuidado e bem-estar. Por isso, criamos um espaço acolhedor, pensado para oferecer serviços de qualidade, produtos selecionados e uma equipe apaixonada por animais. Nosso compromisso é garantir que seu melhor amigo receba toda a atenção, carinho e segurança que ele merece — porque para nós, cuidar do seu pet é mais do que um serviço: é um gesto de amor.</p>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-2">
                                <Check className="text-[#3da4e8]"/>
                                Aberto desde 2006
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="text-[#3da4e8]"/>
                                Equipe com mais de 10 veterinários.
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="text-[#3da4e8]"/>
                                Qualidade é nossa prioridade.   
                            </li>
                        </ul>
                        <div className="flex gap-2">
                            <a className="bg-[#3da4e8] text-white px-4 py-2 rounded-md font-semibold flex w-fit items-center justify-center gap-2 hover:bg-[#2a7bb8] duration-300 transition-colors" href="#"><WhatsappLogoIcon className="h-5 w-5"/>Contato via Whatsapp</a>
                            <a className= "font-semibold flex w-fit items-center justify-center gap-2" href="#"><MapPin className="h-5 w-5"/>Endereço da loja</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}