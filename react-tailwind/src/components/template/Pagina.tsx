import { useState } from "react"
import Logo from "./Logo"
import Menu from "./Menu"
import UsuarioInfo from "./UsuarioInfo"
import { IconMoon, IconSun } from "@tabler/icons-react"

interface PaginaProps {
    children: any
}

export default function Pagina(props: PaginaProps) {

    const [tema, setTema] = useState<'dark' | ''>()

    function alterarTema() {
        tema === 'dark' ? setTema('') : setTema('dark')
    }

    const usuario = {
        nome: "Ciro Lemos",
        email: "ciro.lemos01@gmail.com",
        imagemUrl: "https://img.freepik.com/vetores-premium/design-de-avatar-de-pessoa_24877-38131.jpg"
    }
    return (

        <div className={`flex h-screen relative ${tema}`}>
            <aside className="
                flex flex-col 
                bg-zinc-200 dark:bg-zinc-900 
                text-black dark:text-white
                w-80">
                <Logo className="px-7 pt-7"/>
                <Menu className='pt-2 px-7 overflow-auto pb-28' />
                <div className="fixed bottom-0 dark:bg-zinc-900 bg-zinc-200 w-80">
                    <hr className="mx-7 dark:border-zinc-700 border-zinc-400"/>
                    <UsuarioInfo {...usuario} className="px-7 py-3"/>
                </div>
            </aside>
            <div className={`
                flex-1
                bg-zinc-200 dark:bg-zinc-900 
                text-black dark:text-white
                p-7
                `}>
                {props.children}
            </div>
            <div className="absolute right-2 top-2">
                <button className="" onClick={alterarTema}>
                    {tema === 'dark' ? <IconSun /> : <IconMoon />}
                    
                </button>
            </div>
        </div>
    )
}