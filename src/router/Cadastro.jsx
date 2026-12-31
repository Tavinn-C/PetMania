import Pata from '../assets/Pata.png'
import Cachorro from '../assets/CachorroCadastro.png'
import { Link } from 'react-router-dom'

export default function Cadastro(){
    return(
        <section className="relative h-dvh overflow-hidden bg-[#E0DBFF] flex items-center justify-center">
            <div className="bg-[#F2F0FF] bg-white p-6 rounded absolute">
                    <h1 className="text-center font-anton text-5xl scale-[90%]">
                        Seja Bem Vindo!
                        <img src={Pata} className='relative -top-58 left-18' />
                    </h1>
                <div className='flex flex-col w-full items-center justify-center'>
                    <li className='list-none flex flex-col gap-3 relative -top-38'>
                    <input type='text' name='' id='' className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='Nome' required min={1} max={100}/>
                    <input type="email" name='' id='' className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='E-mail' required min={1} max={150}/>
                    <input type='password' name='' id='' className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='Senha' required min={1} max={20}/>
                    <input type="password" name="" id="" className='border-1 border-[#C9C2FF] rounded-lg w-full h-7' placeholder='Confirme a senha' required min={1} max={20}/>
                    </li>
                        <button type='button' className='bg-[#C96B1C] text-white items-center justify-center flex w-25 h-8 rounded relative -top-30' >Cadastrar</button>
                    <p>Caso senha uma conta faça o seu Login</p>
                    <Link to='/Login'>Entrar</Link>
                </div> 
            </div>
            <img src={Cachorro} alt='Cachorro' className='absolute bottom-0 left-[calc(52%+6rem)] z-10 w-[402px] max-h-[55dvh] object-contain object-bottom' />
        </section>
    )
}