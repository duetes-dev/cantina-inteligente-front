import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Store,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck,
    Package,
    ClipboardList,
    Tags,
} from 'lucide-react';
import estilos from './LoginAdmin.module.css';

export default function LoginAdmin() {
    const navegar = useNavigate();

    const [emailAdmin, setEmailAdmin] = useState('');
    const [senhaAdmin, setSenhaAdmin] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const lidarComLoginAdmin = (evento) => {
        evento.preventDefault();

        // Registra que o usuário logado é administrador
        localStorage.setItem('perfilUsuario', 'admin');

        // Redireciona para a primeira tela de gestão da cantina
        navegar('/gerenciar-pedidos');
    };

    return (
        <div className={estilos.paginaAdmin}>
            <div className={estilos.containerAdmin}>
                {/* Barra Superior */}
                <header className={estilos.barraTopo}>
                    <Link
                        to="/login"
                        className={estilos.botaoVoltar}
                        aria-label="Voltar para o login de estudante">
                        <ArrowLeft size={18} />
                    </Link>

                    <div className={estilos.etiquetaRestrita}>
                        <Store size={14} />
                        <span>PAINEL DA CANTINA</span>
                    </div>

                    <div className={estilos.espacadorTopo} />
                </header>

                {/* Títulos */}
                <div className={estilos.secaoTitulo}>
                    <h1 className={estilos.tituloPrincipal}>Acesso Administrativo</h1>
                    <p className={estilos.subtitulo}>
                        Área exclusiva para operadores gerenciarem pedidos, produtos e categorias.
                    </p>
                </div>

                {/* Cartão de Login */}
                <main className={estilos.cartaoFormulario}>
                    <form onSubmit={lidarComLoginAdmin} className={estilos.formulario}>
                        {/* E-mail do Operador */}
                        <div className={estilos.grupoCampo}>
                            <label htmlFor="emailAdmin" className={estilos.rotulo}>
                                E-mail do operador ou gerente
                            </label>
                            <div className={estilos.caixaInput}>
                                <Mail size={17} className={estilos.iconeInput} />
                                <input
                                    id="emailAdmin"
                                    type="email"
                                    className={estilos.campoTexto}
                                    placeholder="admin.cantina@escola.edu.br"
                                    value={emailAdmin}
                                    onChange={(e) => setEmailAdmin(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Senha Administrativa */}
                        <div className={estilos.grupoCampo}>
                            <label htmlFor="senhaAdmin" className={estilos.rotulo}>
                                Senha de acesso
                            </label>
                            <div className={estilos.caixaInput}>
                                <Lock size={17} className={estilos.iconeInput} />
                                <input
                                    id="senhaAdmin"
                                    type={mostrarSenha ? 'text' : 'password'}
                                    className={estilos.campoTexto}
                                    placeholder="Digite sua credencial"
                                    value={senhaAdmin}
                                    onChange={(e) => setSenhaAdmin(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className={estilos.botaoOlho}
                                    onClick={() => setMostrarSenha(!mostrarSenha)}
                                    aria-label="Mostrar ou ocultar senha">
                                    {mostrarSenha ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>
                        </div>

                        {/* Botão Entrar */}
                        <button type="submit" className={estilos.botaoEntrarAdmin}>
                            <span>Acessar Gestão da Cantina</span>
                            <ArrowRight size={17} />
                        </button>
                    </form>

                    {/* Resumo dos módulos liberados */}
                    <div className={estilos.divisorModulos}>
                        <span>Módulos liberados neste acesso</span>
                    </div>

                    <div className={estilos.gradeModulos}>
                        <div className={estilos.itemModulo}>
                            <ClipboardList size={15} />
                            <span>Pedidos</span>
                        </div>
                        <div className={estilos.itemModulo}>
                            <Package size={15} />
                            <span>Produtos</span>
                        </div>
                        <div className={estilos.itemModulo}>
                            <Tags size={15} />
                            <span>Categorias</span>
                        </div>
                    </div>
                </main>

                {/* Rodapé de Segurança */}
                <footer className={estilos.rodapeAviso}>
                    <ShieldCheck size={15} />
                    <span>Acesso restrito. Estudantes devem utilizar o login comum.</span>
                </footer>
            </div>
        </div>
    );
}
