import CaoeGato from '../assets/CachorroEGato.png'
import Perfil from '../assets/PERFIL.png'
import { Link } from 'react-router-dom'

export default function Cadastro(){
    return(
        <section className="relative h-dvh overflow-hidden bg-[#E0DBFF] flex items-center justify-center">
            <div className="bg-[#F2F0FF] bg-white p-6 rounded-2xl absolute">
                    <h1 className="text-center font-anton text-5xl scale-[90%]">
                        Faça seu Login por aqui!
                        <img src={Perfil} className='relative -top-58 left-[27%]' />
                    </h1>
                <div className='flex flex-col w-full items-center justify-center'>
                    <li className='list-none flex flex-col gap-3 relative -top-38'>
                    <input type="email" name='' id='' className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='E-mail' required min={1} max={150}/>
                    <input type='password' name='' id='' className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='Senha' required min={1} max={20}/>
                    </li>
                        <button type='button' className='bg-[#C96B1C] text-white items-center justify-center flex w-25 h-8 rounded relative -top-30' >Cadastrar</button>
                    <button type='submit' className=''>Relembrar Senha</button>
                    <Link to='/EsqueciSenha' className=''>Esqueci minha Senha</Link>
                </div> 
            </div>
            <img src={CaoeGato} alt='Cachorro' className='absolute bottom-0 left-[calc(52%+6rem)] z-10 w-[402px] max-h-[55dvh] object-contain object-bottom' />
        </section>
    )
}