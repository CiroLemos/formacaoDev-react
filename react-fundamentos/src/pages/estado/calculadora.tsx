// dois inputs com lista (exibindo números) inputs tipo number

import Pagina from "@/components/Pagina";
import { useState } from "react";

//exibir todos as operações
export default function PaginaCalculadora() {

    const [num1, setNum1] = useState(0)
    const [num2, setNum2] = useState(0)

    return (
        <Pagina titulo="Calculadora" subtitulo="Capítulo Estados">
            <div className="flex flex-col justify-center items-center  w-full h-full">

                <div className="flex justify-center items-center">
                    <div className="flex flex-col items-center">
                        <span>Selecione valor 1</span>
                        <input type="number" className="campo" value={num1} onChange={e => setNum1(+e.target.value)}/>
                    </div>
                    <div className="flex flex-col items-center">
                        <span>Selecione valor 2</span>
                        <input type="number" className="campo" value={num2} onChange={e => setNum2(+e.target.value)}/>
                    </div>
                </div>
                <div className="flex flex-col py-5">
                    <span>{num1} + {num2} = {num1 + num2}</span>
                    <span>{num1} - {num2} = {num1 - num2}</span>
                    <span>{num1} x {num2} = {num1 * num2}</span>
                    <span>{num1} ÷ {num2} = {num1 / num2}</span>
                </div>
            </div>
        </Pagina>
    )
}
