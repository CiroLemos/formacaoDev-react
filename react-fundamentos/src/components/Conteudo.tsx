export default function Conteudo(props: any) {
    return (
        <div className={`
            flex items-start flex-1
            bg-zinc-900 text-3xl pl-4
        `}>
            {props.children}
        </div>
    )
}