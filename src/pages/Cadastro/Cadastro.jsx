import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  AtSign,
  Lock,
  Eye,
  EyeOff,
  RotateCcw,
  ArrowRight,
  Zap
} from 'lucide-react';
import estilos from './Cadastro.module.css';

export default function Cadastro({ aoVoltarParaLogin }) {
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [emailEstudantil, setEmailEstudantil] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [aceitouTermos, setAceitouTermos] = useState(true);

  const calcularForcaSenha = (valor) => {
    let pontos = 0;
    if (valor.length >= 4) pontos++;
    if (valor.length >= 8) pontos++;
    if (/[A-Za-z]/.test(valor) && /[0-9]/.test(valor)) pontos++;
    if (/[^A-Za-z0-9]/.test(valor)) pontos++;
    return pontos;
  };

  const nivelForca = calcularForcaSenha(senha);
  const rotulosForca = ['Fraca', 'Razoável', 'Boa', 'Forte'];
  const textoForca =
    senha.length === 0 ? 'Fraca' : rotulosForca[Math.max(0, nivelForca - 1)];

  const lidarComCadastro = (evento) => {
    evento.preventDefault();

    if (senha !== confirmarSenha) {
      alert('As senhas não coincidem. Verifique e tente novamente.');
      return;
    }

    console.log('Dados do cadastro:', {
      nomeCompleto,
      emailEstudantil,
      senha,
      aceitouTermos
    });
  };

  return (
    <div className={estilos.paginaAutenticacao}>
      <main className={estilos.containerAutenticacao}>

        {/* Barra Superior */}
        <div className={estilos.barraTopoCadastro}>
          <a
            href="/login"
            onClick={(e) => {
              if (aoVoltarParaLogin) {
                e.preventDefault();
                aoVoltarParaLogin();
              }
            }}
            className={estilos.botaoVoltar}
            aria-label="Voltar para o login"
          >
            <ArrowLeft size={16} />
          </a>

          <div className={estilos.etiquetaSuperior}>
            <span className={estilos.pontoVerde} />
            <span>Acesso Estudante</span>
          </div>
        </div>

        {/* Título e Subtítulo */}
        <h1 className={estilos.tituloPagina}>Criar Conta</h1>
        <p className={estilos.subtituloPagina}>
          Cadastre-se para retirar lanches rápidos e sem fila na cantina escolar.
        </p>

        {/* Cartão de Cadastro */}
        <div className={estilos.cartaoFormulario}>
          <form className={estilos.formulario} onSubmit={lidarComCadastro}>

            {/* Nome Completo */}
            <div className={estilos.grupoCampo}>
              <div className={estilos.linhaRotulo}>
                <label className={estilos.rotulo} htmlFor="campo-nome">
                  Nome completo
                </label>
              </div>
              <div className={estilos.caixaInput}>
                <span className={estilos.iconeInputEsquerda}>
                  <User size={16} />
                </span>
                <input
                  id="campo-nome"
                  type="text"
                  required
                  className={estilos.campoTexto}
                  placeholder="Ex: Clara Silva Mendes"
                  value={nomeCompleto}
                  onChange={(e) => setNomeCompleto(e.target.value)}
                />
              </div>
            </div>

            {/* E-mail Estudantil */}
            <div className={estilos.grupoCampo}>
              <div className={estilos.linhaRotulo}>
                <label className={estilos.rotulo} htmlFor="campo-email">
                  E-mail estudantil
                </label>
              </div>
              <div className={estilos.caixaInput}>
                <span className={estilos.iconeInputEsquerda}>
                  <AtSign size={16} />
                </span>
                <input
                  id="campo-email"
                  type="email"
                  required
                  className={estilos.campoTexto}
                  placeholder="exemplo@escola.edu.br"
                  value={emailEstudantil}
                  onChange={(e) => setEmailEstudantil(e.target.value)}
                />
              </div>
            </div>

            {/* Senha */}
            <div className={estilos.grupoCampo}>
              <div className={estilos.linhaRotulo}>
                <label className={estilos.rotulo} htmlFor="campo-senha-cadastro">
                  Senha
                </label>
                <span className={estilos.dicaRotulo}>mín. 8 caracteres</span>
              </div>
              <div className={estilos.caixaInput}>
                <span className={estilos.iconeInputEsquerda}>
                  <Lock size={16} />
                </span>
                <input
                  id="campo-senha-cadastro"
                  type={mostrarSenha ? 'text' : 'password'}
                  required
                  minLength={8}
                  className={estilos.campoTexto}
                  placeholder="••••••••"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                />
                <button
                  type="button"
                  className={estilos.botaoOlho}
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {mostrarSenha ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Medidor de Força */}
              <div className={estilos.barrasForca}>
                {[1, 2, 3, 4].map((indice) => (
                  <div
                    key={indice}
                    className={`${estilos.barraNivel} ${
                      indice <= nivelForca ? estilos.barraAtiva : ''
                    }`}
                  />
                ))}
              </div>
              <div className={estilos.legendaForca}>
                <span
                  className={`${estilos.textoForca} ${
                    senha.length > 0 ? estilos.textoForcaAtivo : ''
                  }`}
                >
                  Força: {textoForca}
                </span>
                <span className={estilos.dicaRotulo}>Inclua letras e números</span>
              </div>
            </div>

            {/* Confirmar Senha */}
            <div className={estilos.grupoCampo}>
              <div className={estilos.linhaRotulo}>
                <label className={estilos.rotulo} htmlFor="campo-confirmar-senha">
                  Confirmar senha
                </label>
              </div>
              <div className={estilos.caixaInput}>
                <span className={estilos.iconeInputEsquerda}>
                  <RotateCcw size={16} />
                </span>
                <input
                  id="campo-confirmar-senha"
                  type={mostrarConfirmacao ? 'text' : 'password'}
                  required
                  className={estilos.campoTexto}
                  placeholder="••••••••"
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                />
                <button
                  type="button"
                  className={estilos.botaoOlho}
                  onClick={() => setMostrarConfirmacao(!mostrarConfirmacao)}
                  aria-label="Mostrar ou ocultar confirmação de senha"
                >
                  {mostrarConfirmacao ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Termos de Uso */}
            <div className={estilos.linhaOpcoes}>
              <label className={estilos.labelCheckbox}>
                <input
                  type="checkbox"
                  required
                  className={estilos.checkboxVerde}
                  checked={aceitouTermos}
                  onChange={(e) => setAceitouTermos(e.target.checked)}
                />
                <span>
                  Li e aceito os{' '}
                  <a href="#termos" className={estilos.linkTermo}>
                    Termos de Uso
                  </a>{' '}
                  e a{' '}
                  <a href="#privacidade" className={estilos.linkTermo}>
                    Política de Privacidade
                  </a>{' '}
                  da cantina.
                </span>
              </label>
            </div>

            {/* Botão Cadastrar */}
            <button type="submit" className={estilos.botaoPrimario}>
              <span>Cadastrar</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        {/* Banner Inferior */}
        <div className={estilos.bannerAviso}>
          <div className={estilos.circuloIconeVerde}>
            <Zap size={16} />
          </div>
          <p className={estilos.textoBanner}>
            <strong className={estilos.tituloBanner}>Fila zero:</strong> seu lanche sai quentinho no intervalo marcado.
          </p>
        </div>

        {/* Link para Login */}
        <p className={estilos.textoAlternarPagina}>
          Já possui conta?
          <a
            href="/login"
            onClick={(e) => {
              if (aoVoltarParaLogin) {
                e.preventDefault();
                aoVoltarParaLogin();
              }
            }}
            className={estilos.linkAcaoVerde}
          >
            Fazer login
          </a>
        </p>
      </main>
    </div>
  );
}
