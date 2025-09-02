import { useState } from 'react';
import '../../app/globals.css'
import Pagina from "@/components/Pagina";

export default function PaginaComEstado() {
    
    const [num, setNum] = useState(0)

    function incrementar() {
        setNum(num + 1)
    }

    return (
        <Pagina titulo="Página com estado" subtitulo="Capítulo estado">

            <div className='flex flex-col'>
                <div>
                    <span>Valor:</span>
                    <span>{num}</span>
                </div>
                <button onClick={incrementar} className='bg-blue-500 p-2'>Incrementar</button>
            </div>


        </Pagina>
    )
}