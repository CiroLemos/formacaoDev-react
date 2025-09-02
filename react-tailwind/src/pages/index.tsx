import Pagina from "@/components/template/Pagina";
import Titulo from "@/components/template/Titulo";

export default function Home() {
  return (
    <div className="flex">
      <Pagina>
        <Titulo principal="Inicio" secundario="Curso de React com Tailwind CSS" gradiente />
      </Pagina>
    </div>
  );
}
