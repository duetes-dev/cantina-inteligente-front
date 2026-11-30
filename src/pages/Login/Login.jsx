import React, { useState } from 'react';
import {
    Utensils,
    GraduationCap,
    AtSign,
    Lock,
    Eye,
    EyeOff,
    ShieldCheck,
    ArrowRight,
    IdCard,
    Zap,
    ArrowUpRight,
} from 'lucide-react';
import estilos from './Login.module.css';

export default function Login({ aoIrParaCadastro }) {
    const [identificacao, setIdentificacao] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [lembrarAparelho, setLembrarAparelho] = useState(true);

    const lidarComEnvio = (evento) => {
        evento.preventDefault();
        console.log('Dados de login:', { identificacao, senha, lembrarAparelho });
    };

    return (
        <div className={estilos.paginaAutenticacao}>
            <main className={estilos.containerAutenticacao}>
                {/* Ícone Superior */}
                <div className={estilos.caixaLogo}>
                    <div className={estilos.iconeLogo}>
                        <Utensils size={20} />
                    </div>
                </div>

                {/* Badge */}
                <div className={estilos.etiquetaSuperior}>
                    <span className={estilos.pontoVerde} />
                    <span>Cantina Inteligente Escolar</span>
                </div>

                {/* Título e Subtítulo */}
                <h1 className={estilos.tituloPagina}>Bem-vindo de volta</h1>
                <p className={estilos.subtituloPagina}>
                    Acesse sua conta para pedir seu lanche sem filas e acompanhar seu saldo em tempo
                    real.
                </p>

                {/* Cartão Principal */}
                <div className={estilos.cartaoFormulario}>
                    <div className={estilos.cabecalhoCartao}>
                        <div>
                            <h2 className={estilos.tituloCartao}>Identificação</h2>
                            <p className={estilos.descricaoCartao}>
                                Insira seus dados de acesso escolar
                            </p>
                        </div>
                        <div className={estilos.circuloIconeVerde}>
                            <GraduationCap size={18} />
                        </div>
                    </div>

                    <form className={estilos.formulario} onSubmit={lidarComEnvio}>
                        {/* Campo E-mail ou Usuário */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label className={estilos.rotulo} htmlFor="campo-identificacao">
                                    E-mail institucional ou usuário
                                </label>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <AtSign size={16} />
                                </span>
                                <input
                                    id="campo-identificacao"
                                    type="text"
                                    required
                                    className={estilos.campoTexto}
                                    placeholder="aluno@escola.edu.br ou @usuario"
                                    value={identificacao}
                                    onChange={(e) => setIdentificacao(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Campo Senha */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label className={estilos.rotulo} htmlFor="campo-senha-login">
                                    Senha
                                </label>
                                <a href="#recuperar-senha" className={estilos.linkEsqueciSenha}>
                                    Esqueceu sua senha?
                                </a>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <Lock size={16} />
                                </span>
                                <input
                                    id="campo-senha-login"
                                    type={mostrarSenha ? 'text' : 'password'}
                                    required
                                    className={estilos.campoTexto}
                                    placeholder="••••••••••••"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                />
                                <button
                                    type="button"
                                    className={estilos.botaoOlho}
                                    onClick={() => setMostrarSenha(!mostrarSenha)}
                                    aria-label="Mostrar ou ocultar senha">
                                    {mostrarSenha ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        {/* Lembrar & Ambiente Seguro */}
                        <div className={estilos.linhaOpcoes}>
                            <label className={estilos.labelCheckbox}>
                                <input
                                    type="checkbox"
                                    className={estilos.checkboxVerde}
                                    checked={lembrarAparelho}
                                    onChange={(e) => setLembrarAparelho(e.target.checked)}
                                />
                                <span>Lembrar neste aparelho</span>
                            </label>

                            <span className={estilos.seloSeguro}>
                                <ShieldCheck size={14} color="#1f5135" />
                                Ambiente Seguro
                            </span>
                        </div>

                        {/* Botão Entrar */}
                        <button type="submit" className={estilos.botaoPrimario}>
                            <span>Entrar</span>
                            <ArrowRight size={16} />
                        </button>
                    </form>

                    {/* Divisor */}
                    <div className={estilos.divisorOu}>ou conecte com</div>

                    {/* Botões Alternativos */}
                    <div className={estilos.grupoBotoesSociais}>
                        <button type="button" className={estilos.botaoSecundario}>
                            <svg width="16" height="16" viewBox="0 0 24 24">
                                <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                                />
                            </svg>
                            <span>Google Workspace Escolar</span>
                        </button>

                        <button type="button" className={estilos.botaoSecundario}>
                            <IdCard size={16} color="#1f5135" />
                            <span>Carteirinha Virtual ou ID Estudante</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => navegar('/login-admin')}
                            style={{
                                width: '100%',
                                marginTop: '12px',
                                padding: '12px',
                                backgroundColor: 'transparent',
                                color: '#1f5135',
                                border: '1px solid #1f5135',
                                borderRadius: '12px',
                                fontSize: '13px',
                                fontWeight: '700',
                                fontFamily: 'inherit',
                                cursor: 'pointer',
                            }}>
                            Quero entrar como administrador
                        </button>
                    </div>
                </div>

                {/* Banner Inferior */}
                <div className={estilos.bannerAviso}>
                    <div className={estilos.circuloIconeVerde}>
                        <Zap size={16} />
                    </div>
                    <div>
                        <h3 className={estilos.tituloBanner}>Retirada em até 3 minutos</h3>
                        <p className={estilos.textoBanner}>
                            Monte seu pedido pelo app e retire com QR Code no balcão express.
                        </p>
                    </div>
                </div>

                {/* Link para Cadastro */}
                <p className={estilos.textoAlternarPagina}>
                    Ainda não tem conta?
                    <a
                        href="/cadastro"
                        onClick={(e) => {
                            if (aoIrParaCadastro) {
                                e.preventDefault();
                                aoIrParaCadastro();
                            }
                        }}
                        className={estilos.linkAcaoVerde}>
                        Cadastre-se <ArrowUpRight size={14} />
                    </a>
                </p>

                {/* Rodapé */}
                <footer className={estilos.rodapeVersao}>
                    Cantina Inteligente v2.4 • Alimentando o seu futuro
                </footer>
            </main>
        </div>
    );
}
