import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Autenticação
import Login from './pages/Login/Login';
import LoginAdmin from './pages/LoginAdm/LoginAdmin';
import Cadastro from './pages/Cadastro/Cadastro';

// Páginas do Estudante / Cliente
import Home from './pages/Home/Home';
import Cardapio from './pages/Cardapio/Cardapio';
import Produto from './pages/Produto/Produto';
import Carrinho from './pages/Carrinho/Carrinho';
import AcompanharPedido from './pages/AcompanharPedido/AcompanharPedido';
import HistoricoPedidos from './pages/HistoricoPedidos/HistoricoPedidos';

// Páginas Administrativas (Cantina)
import Dashboard from './pages/Dashboard/Dashboard';
import GerenciarPedidos from './pages/GerenciarPedidos/GerenciarPedidos';
import GerenciarProdutos from './pages/GerenciarProdutos/GerenciarProdutos';
import GerenciarCategorias from './pages/GerenciarCategorias/GerenciarCategorias';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Rota inicial redireciona para o Login */}
                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Autenticação */}
                <Route path="/login" element={<Login />} />
                <Route path="/login-admin" element={<LoginAdmin />} />
                <Route path="/cadastro" element={<Cadastro />} />

                {/* Fluxo do Estudante */}
                <Route path="/home" element={<Home />} />
                <Route path="/cardapio" element={<Cardapio />} />
                <Route path="/produto" element={<Produto />} />
                <Route path="/produto/:id" element={<Produto />} />
                <Route path="/carrinho" element={<Carrinho />} />
                <Route path="/acompanhar-pedido" element={<AcompanharPedido />} />
                <Route path="/historico-pedidos" element={<HistoricoPedidos />} />

                {/* Fluxo da Cantina (Admin) */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/gerenciar-pedidos" element={<GerenciarPedidos />} />
                <Route path="/gerenciar-produtos" element={<GerenciarProdutos />} />
                <Route path="/gerenciar-categorias" element={<GerenciarCategorias />} />

                {/* Qualquer rota inexistente volta para o Login */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
