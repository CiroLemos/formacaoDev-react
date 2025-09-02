import Pagina from "@/components/Pagina";

export default function Page() {
    return (
        <Pagina tituloCabecalho="Exemplos de título HTML" subtituloCabecalho="iniciando a jornada React">
            <div>    
                <h1 className="text-red-500 text-6xl font-black">Título</h1>
                <h2 className="text-green-500">Sub Título</h2>
            </div>
        </Pagina>
    )
}