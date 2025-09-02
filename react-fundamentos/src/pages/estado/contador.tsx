import Pagina from '@/components/Pagina'
import { IconMinus, IconPlus } from '@tabler/icons-react'
import { useState } from 'react'

export default function Contador() {

    const [num, setNum] = useState(0)
    const [delta, setDelta] = useState(1)

    function somar() {
        setNum(num + delta)
    }

    function subtrair() {
        setNum(num - delta)
    }

    function somarDelta() {
        setDelta(delta + 1)
    }

    function subtrairDelta() {
        setDelta(delta - 1)   
    }

    return (
        <Pagina titulo='Contador React' subtitulo='Primeiro contador do projeto.'>
            <div className='flex flex-col gap-5 justify-center items-center p-4 w-full h-full'>
                <div className='text-7xl font-black'>{num}</div>
                <div className='flex gap-5'>
                    <button className='bg-blue-500 rounded-full p-4' onClick={subtrair}><IconMinus size={40} /></button>
                    <button className='bg-blue-700 rounded-full p-4' onClick={somar}><IconPlus size={40} /></button>
                </div>
                <div className='flex gap-2'>
                    <button className='bg-purple-500 rounded-full p-4' onClick={subtrairDelta}><IconMinus size={15} /></button>
                    <span>{delta}</span>
                    <button className='bg-purple-700 rounded-full p-4' onClick={somarDelta}><IconPlus size={15} /></button>
                </div> 
            </div>
        </Pagina>
    )
}