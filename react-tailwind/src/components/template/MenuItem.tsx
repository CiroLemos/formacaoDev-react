import Link from "next/link"
import React from "react"

interface MenuItemProps {
    icone: any
    texto: string
    url: string
}

export default function MenuItem(props: MenuItemProps) {
    return (
        <Link href={props.url}>
        
            <div className="
                flex items-center gap-2 
                py-2 px-3 rounded-md
                dark:text-zinc-300 text-zinc-700 dark:hover:bg-black hover:bg-white">

                <span>{React.cloneElement(props.icone, {
                    stroke: 1
                })}</span>
                <span className="text-sm">{props.texto}</span>
            </div>
        </Link>
    )
}