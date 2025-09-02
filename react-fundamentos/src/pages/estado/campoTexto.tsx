import Pagina from "@/components/Pagina";
import { useState } from "react";

export default function PaginaCampoTexto() {

    const [valor, setValor] = useState('')

    function alterar() {
        setValor(`${Math.random()}`)
    }

    function alterarValor(e: any) {
        setValor(e.target.value)
        console.log(e.target.value)
    }

    return (
        <Pagina titulo="Página Input Texto" subtitulo="Capitulo estados">
            <div className="flex flex-col items-start">

                <input className="campo" type="text" value={valor} onChange={alterarValor} />
                <button className="botao" onClick={alterar}>Alterar</button>
                <span>{valor}</span>
            </div>
        </Pagina>
    )
}