import { Icon360View, IconArrowDownSquare, IconArrowUpSquare, IconBook, IconBrandDaysCounter, IconCalculator, IconContainer, IconForms, IconHome, IconLetterT, IconSatellite } from '@tabler/icons-react'
import dynamic from 'next/dynamic'
//import MenuItem from "./MenuItem";

const MenuItem = dynamic(() => import('./MenuItem'), {ssr:false})

export default function Menu(props: any) {
    return (
        <div className="flex flex-col justify-start text-3xl w-72 p-2 gap-2">
            <span className='text-sm text-zinc-500 pl-3 pt-4'>Estado</span>
            <MenuItem icone={<IconSatellite />} texto="Sem Estado" url="/estado/sem" /> 
            <MenuItem icone={<IconContainer />} texto="Com Estado" url="/estado/com" /> 
            <MenuItem icone={<IconBrandDaysCounter />} texto="Contador" url="/estado/contador" /> 
            <MenuItem icone={<IconForms />} texto="Campo Texto" url="/estado/campoTexto" /> 
            <MenuItem icone={<IconCalculator />} texto="Calculadora" url="/estado/calculadora" /> 
            <MenuItem icone={<IconArrowDownSquare />} texto="Comunicação Direta" url="/comunicacao/direta" /> 
            <MenuItem icone={<IconArrowUpSquare />} texto="Comunicação Indireta" url="/comunicacao/indireta" /> 

            <span className='text-sm text-zinc-500 pl-3 pt-4'>Componentes</span>
            <MenuItem icone={<IconLetterT />} texto="Título" url="/componentes/titulo" /> 
            <MenuItem icone={<IconBook />} texto="Basico" url="/componentes/basico" /> 
    
            <span className='text-sm text-zinc-500 pl-3 pt-4'>Fundamentos</span>
            <MenuItem icone={<IconHome />} texto="Página #1" url="/fundamentos/pagina" /> 
            <MenuItem icone={<Icon360View />} texto="Página #2" url="/pagina" /> 
        </div>
    )
}

//refatorar menu. Menu ocupando todo o lado esquerdo.