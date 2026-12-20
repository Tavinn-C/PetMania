import PERFIL from '../assets/PERFIL.png'

export default function Login(){
    return(
        <section className="bg-[#E0DBFF] min-h-screen bg-violet-100">
            <div className="flex font-anton justify-center">
                <div className='bg-[#F2F0FF] flex w-120 h-120 justify-center'>
                <h1 className='relative py-50 -left-25'>
                    usuario
                    <h1 >
                        Senha
                    </h1>
                </h1>
                </div>
            <img src={PERFIL} alt='' className='' />

            </div>
        </section>
    )
}