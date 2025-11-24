"use client"

import royal from '../../public/royal.png'
import golden from '../../public/golden.png'
import primier from '../../public/primier.png'
import natural from '../../public/natural.png'
import whiskas from '../../public/whiskas.png'
import Image from 'next/image'
import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon, WhatsappLogoIcon } from '@phosphor-icons/react'

export function Footer(){
    const brands = [
        { name: "Royal Canin", logo: royal },
        { name: "Golden", logo: golden },
        { name: "Primier", logo: primier },
        {name: "Formula Natural", logo: natural },
        { name: "Whiskas", logo: whiskas },
        { name: "Golden", logo: golden },
    ]
    return(
        <section className='bg-red-400 py-16 text-white'>
            <div className='container mx-auto px-4'>
                <div className='border-b border-white/20 pb-8'>
                    <h4 className='text-3xl font-semibold mb-8 text-center'>Marcas Que Trabalhamos</h4>
                    <div className='grid grid-cols-2 lg:grid-cols-6 gap-8'>
                        {brands.map((item, index)=>(
                            <div key={index} className='bg-white p-4 rounded-lg flex items-center justify-center' >
                                <Image src={item.logo} alt={item.name} width={100} height={100} style={{width: "auto", height: "auto"}} className='object-contain'/>
                            </div>
                        ))}
                    </div>
                </div>
                <footer className='grid grid-cols-1 md:grid-gols-2 lg:grid-cols-3 gap-8 mb-12 mt-5'>
                    <div>
                        <h3 className='font-semibold text-2xl mb-2'>PetJoy</h3>
                        <p className='mb-4'>Cuidando do seu melhor amigo com amor e dedicação.</p>
                        <a className="bg-zinc-800 px-5 py-2 rounded-md font-semibold w-fit flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors" href="#"><WhatsappLogoIcon className="h-5 w-5"/>Contato via Whatsapp</a>
                    </div>
                    <div>
                        <h3 className='font-semibold text-2xl mb-2'>Contatos</h3>
                        <p>Email: contato@petjoy.com</p>
                        <p>Telefone: (11) 1234-5678</p>
                        <p>Endereço: Rua dos Animais, 123 - São Paulo, SP</p>
                    </div>
                    <div>
                        <h3 className='font-semibold text-2xl mb-2'>Redes Sociais</h3>
                        <div className='flex gap-4'>
                            <a href="#">
                                <FacebookLogoIcon className='w-8 h-8'/>
                            </a>
                            <a href="#">
                                <InstagramLogoIcon className='w-8 h-8'/>
                            </a>
                            <a href="#">
                                <YoutubeLogoIcon className='w-8 h-8'/>
                            </a>
                        </div>

                    </div>
                </footer>
            </div>
        </section>
    )
}