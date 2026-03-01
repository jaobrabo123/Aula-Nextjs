import Link from "next/link";

export default function Header(){
    return (
        <header>
            <h1>HEADER DO PROJETO</h1>
            <p>
                <Link href='/'>
                    Home
                </Link>
                <Link href='/contatos'>
                    Contatos
                </Link>
                <Link href='/dashboard'>
                    Dashboard
                </Link>
            </p>
        </header>
    )
}
