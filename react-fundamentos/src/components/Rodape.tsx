interface RodapeProps {
    textoEsquerda: string
    textoDireita: string
}

export default function Rodape(props: RodapeProps) {
    return (
        <div className={`
            flex justify-between items-center
            h-16 text-base px-6 border-t border-zinc-800 bg-zinc-900 text-zinc-500
        `}>
            <span>{props.textoEsquerda}</span>
            <span>{props.textoDireita}</span>
        </div>
    )
}

// 2 parametros um do lado direito e outro do esquerdo.