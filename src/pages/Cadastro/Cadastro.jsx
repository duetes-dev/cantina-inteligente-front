import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    User,
    Mail,
    IdCard,
    GraduationCap,
    Lock,
    Eye,
    EyeOff,
    RotateCcw,
    ArrowRight,
    ShieldCheck,
} from 'lucide-react';
import estilos from './Cadastro.module.css';

export default function Cadastro() {
    const navegar = useNavigate();

    const [nomeCompleto, setNomeCompleto] = useState('');
    const [email, setEmail] = useState('');
    const [matricula, setMatricula] = useState('');
    const [turma, setTurma] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);
    const [aceitouTermos, setAceitouTermos] = useState(false);

    const calcularNivelSenha = (valor) => {
        if (!valor) return 0;
        let pontos = 0;
        if (valor.length >= 6) pontos += 1;
        if (/[A-Za-z]/.test(valor)) pontos += 1;
        if (/[0-9]/.test(valor)) pontos += 1;
        if (/[^A-Za-z0-9]/.test(valor) || valor.length >= 8) pontos += 1;
        return pontos;
    };

    const nivelSenha = calcularNivelSenha(senha);
    const rotulosForca = ['Vazia', 'Fraca', 'Razoável', 'Boa', 'Forte'];

    const lidarComEnvio = (evento) => {
        evento.preventDefault();

        if (senha !== confirmarSenha) {
            alert('As senhas digitadas não coincidem.');
            return;
        }

        if (!aceitouTermos) {
            alert('Aceite os Termos de Uso para continuar.');
            return;
        }

        navegar('/home');
    };

    return (
        <div className={estilos.paginaAutenticacao}>
            <div className={estilos.containerAutenticacao}>
                {/* Barra Superior */}
                <header className={estilos.barraTopoCadastro}>
                    <Link
                        to="/login"
                        className={estilos.botaoVoltar}
                        aria-label="Voltar para o login">
                        <ArrowLeft size={18} />
                    </Link>

                    <div className={estilos.etiquetaSuperior}>
                        <span className={estilos.pontoVerde} />
                        <span>Cantina Inteligente</span>
                    </div>

                    <div style={{ width: 40 }} />
                </header>

                {/* Título */}
                <h1 className={estilos.tituloPagina}>Crie sua conta</h1>
                <p className={estilos.subtituloPagina}>
                    Peça seu lanche antecipado e evite filas no intervalo.
                </p>

                {/* Cartão do Formulário */}
                <main className={estilos.cartaoFormulario}>
                    <form onSubmit={lidarComEnvio} className={estilos.formulario}>
                        {/* Nome Completo */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="nome" className={estilos.rotulo}>
                                    Nome completo
                                </label>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <User size={17} />
                                </span>
                                <input
                                    id="nome"
                                    type="text"
                                    className={estilos.campoTexto}
                                    placeholder="Ex: Lucas Silva Oliveira"
                                    value={nomeCompleto}
                                    onChange={(e) => setNomeCompleto(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* E-mail */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="email" className={estilos.rotulo}>
                                    E-mail escolar ou pessoal
                                </label>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <Mail size={17} />
                                </span>
                                <input
                                    id="email"
                                    type="email"
                                    className={estilos.campoTexto}
                                    placeholder="aluno@escola.edu.br"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {/* Matrícula */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="matricula" className={estilos.rotulo}>
                                    Matrícula / RA
                                </label>
                                <span className={estilos.dicaRotulo}>Opcional</span>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <IdCard size={17} />
                                </span>
                                <input
                                    id="matricula"
                                    type="text"
                                    className={estilos.campoTexto}
                                    placeholder="20260412"
                                    value={matricula}
                                    onChange={(e) => setMatricula(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Série / Turma */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="turma" className={estilos.rotulo}>
                                    Série / Turma
                                </label>
                                <span className={estilos.dicaRotulo}>Opcional</span>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <GraduationCap size={17} />
                                </span>
                                <input
                                    id="turma"
                                    type="text"
                                    className={estilos.campoTexto}
                                    placeholder="2º Ano B"
                                    value={turma}
                                    onChange={(e) => setTurma(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Senha */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="senha" className={estilos.rotulo}>
                                    Senha
                                </label>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <Lock size={17} />
                                </span>
                                <input
                                    id="senha"
                                    type={mostrarSenha ? 'text' : 'password'}
                                    className={estilos.campoTexto}
                                    placeholder="Crie uma senha segura"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className={estilos.botaoOlho}
                                    onClick={() => setMostrarSenha(!mostrarSenha)}>
                                    {mostrarSenha ? <EyeOff size={17} /> : <Eye size={17} />}
                                </button>
                            </div>

                            {/* Barras de Força */}
                            <div className={estilos.barrasForca}>
                                {[1, 2, 3, 4].map((barra) => (
                                    <span
                                        key={barra}
                                        className={`${estilos.barraNivel} ${
                                            nivelSenha >= barra ? estilos.barraAtiva : ''
                                        }`}
                                    />
                                ))}
                            </div>
                            <div className={estilos.legendaForca}>
                                <span
                                    className={`${estilos.textoForca} ${
                                        nivelSenha > 0 ? estilos.textoForcaAtivo : ''
                                    }`}>
                                    Força: {rotulosForca[nivelSenha]}
                                </span>
                                <span className={estilos.dicaRotulo}>Inclua letras e números</span>
                            </div>
                        </div>

                        {/* Confirmar Senha */}
                        <div className={estilos.grupoCampo}>
                            <div className={estilos.linhaRotulo}>
                                <label htmlFor="confirmarSenha" className={estilos.rotulo}>
                                    Confirmar senha
                                </label>
                            </div>
                            <div className={estilos.caixaInput}>
                                <span className={estilos.iconeInputEsquerda}>
                                    <RotateCcw size={17} />
                                </span>
                                <input
                                    id="confirmarSenha"
                                    type={mostrarConfirmarSenha ? 'text' : 'password'}
                                    className={estilos.campoTexto}
                                    placeholder="Repita sua senha"
                                    value={confirmarSenha}
                                    onChange={(e) => setConfirmarSenha(e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    className={estilos.botaoOlho}
                                    onClick={() =>
                                        setMostrarConfirmarSenha(!mostrarConfirmarSenha)
                                    }>
                                    {mostrarConfirmarSenha ? (
                                        <EyeOff size={17} />
                                    ) : (
                                        <Eye size={17} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Termos de Uso */}
                        <div className={estilos.linhaOpcoes}>
                            <label className={estilos.labelCheckbox}>
                                <input
                                    type="checkbox"
                                    className={estilos.checkboxVerde}
                                    checked={aceitouTermos}
                                    onChange={(e) => setAceitouTermos(e.target.checked)}
                                />
                                <span>
                                    Li e aceito os{' '}
                                    <a
                                        href="#termos"
                                        onClick={(e) => e.preventDefault()}
                                        className={estilos.linkTermo}>
                                        Termos de Uso
                                    </a>{' '}
                                    e a{' '}
                                    <a
                                        href="#privacidade"
                                        onClick={(e) => e.preventDefault()}
                                        className={estilos.linkTermo}>
                                        Política de Privacidade
                                    </a>{' '}
                                    da cantina.
                                </span>
                            </label>
                        </div>

                        {/* Botão Cadastrar */}
                        <button type="submit" className={estilos.botaoPrimario}>
                            <span>Cadastrar</span>
                            <ArrowRight size={17} />
                        </button>
                    </form>
                </main>

                {/* Banner de Segurança */}
                <div className={estilos.bannerAviso}>
                    <div className={estilos.circuloIconeVerde}>
                        <ShieldCheck size={18} />
                    </div>
                    <div>
                        <div className={estilos.tituloBanner}>Conta verificada pela escola</div>
                        <p className={estilos.textoBanner}>
                            Seus dados são usados apenas para identificação na retirada dos lanches.
                        </p>
                    </div>
                </div>

                {/* Link para Login */}
                <p className={estilos.textoAlternarPagina}>
                    Já possui uma conta?
                    <Link to="/login" className={estilos.linkAcaoVerde}>
                        Fazer login
                    </Link>
                </p>
            </div>
        </div>
    );
}
