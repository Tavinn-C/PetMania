import Pata from '../assets/Pata.png'
import { Link } from 'react-router-dom'

export default function Cadastro(){
    return(
        <section className="bg-[#E0DBFF] w-full min-h-screen flex items-center justify-center">
            <div className="bg-[#F2F0FF] bg-white p-6 rounded">
                <div className='flex'>
                    <h1 className="text-center font-anton text-5xl w-120 h-120">
                        Seja Bem Vindo!
                        <img src={Pata} className='relative -top-55 left-38' />
                    </h1>
                </div>
                <div className='text-black flex flex-col gap-7 items-center relative -top-45'>
                    <input type='text' name='' id='' className='border-1 border-[#C9C2FF] w-full h-10' placeholder='Nome' required min={1} max={100}/>
                    <input type="email" name='' id='' className='border-1 border-[#C9C2FF] w-full h-10' placeholder='E-mail' required min={1} max={150}/>
                    <input type='password' name='' id='' className='border-1 border-[#C9C2FF] w-full h-10' placeholder='Senha' required min={1} max={20}/>
                    <input type="password" name="" id="" className='border-1 border-[#C9C2FF] w-full h-10' placeholder='Confirme a senha' required min={1} max={20}/>
                    <Link to='/Login'>Login</Link>
                </div> 
            </div>
        </section>
    )
}