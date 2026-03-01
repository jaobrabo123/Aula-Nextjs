import Link from "next/link";

export default function NotFound(){
   return(
    <div>
        <h1>Página não encontrada! 404</h1>
        <Link href='/'>Voltar para Home</Link>
    </div>
   ) 
}