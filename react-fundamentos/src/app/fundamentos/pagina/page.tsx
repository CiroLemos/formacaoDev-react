import Conteudo from "@/components/Conteudo";
import Pagina from "@/components/Pagina";

export default function Page() {
    return (
        <Pagina tituloCabecalho="Minha Aplicação" subtituloCabecalho="Aplicaçãozinha da web!">
            <ul className="list-disc">
                <li>Jô</li>
                <li>Ciro Lemos</li>
                <li>Rebeca</li>
                <li>Zico</li>
            </ul>
        </Pagina>
    )
}