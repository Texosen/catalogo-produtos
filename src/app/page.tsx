'use client';

import { Button } from '@mui/material';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState, useEffect, FormEvent } from 'react';

interface Produto {
  _id: string;
  nome: string;
  preco: number;
  imagem?: string;
  createdAt: string;
  updatedAt: string;
  categoria: string;
}

export default function Home() {
  // estados do formulário
  const [nome, setNome] = useState<string>('');
  const [preco, setPreco] = useState<string>('');
  const [imagem, setImagem] = useState<string>('');
  const [filtro, setFiltro] = useState<string>('');

  // estados de feedback
  const [enviando, setEnviando] = useState<boolean>(false);
  const [mensagem, setMensagem] = useState<string>('');
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categoria, setCategoria] = useState<string>('')


  async function buscarProdutos(): Promise<void> {
  try {
    const resposta = await fetch(`/api/produtos?busca=${filtro}`);
    const dados: Produto[] = await resposta.json();
    setProdutos(dados);
  } catch (erro: unknown) {
    console.error('Erro ao buscar produtos:', erro);
  }
}

  async function DeletarProdutos(id:string){
    await fetch(`/api/produtos/${id}`, { method: 'DELETE' });
    await buscarProdutos(); // atualiza a lista
  } 

useEffect(() => {
  buscarProdutos();
}, [filtro]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setEnviando(true);
    setMensagem('');
    setFiltro('')
    

    try {
      const resposta = await fetch('/api/produtos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco, imagem, categoria })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Falhou');
      }

      // limpa o form e mostra sucesso
      setNome('');
      setPreco('');
      setImagem('');
      setMensagem('✓ Produto cadastrado com sucesso!');
      await buscarProdutos();
    } catch (erro: unknown) {
      const msg = erro instanceof Error ? erro.message : 'Erro desconhecido';
      setMensagem('✗ ' + msg);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="container">
      <h1>Cadastrar Produto</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Nome do produto
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </label>

        <label>
          Preço (R$)
          <input
            type="number"
            step="0.01"
            min="0"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </label>

        <label>
          URL da imagem (opcional)
          <input
            type="url"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="https://..."
          />
        </label>

        <label>
          Categoria do produto (opcional)
          <input
            type="text"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            required
          />
        </label>
        <label>
          Filtro de Produtos
          <input 
            type="text" 
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            
          />
        </label>

        <button type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Cadastrar'}
        </button>
      </form>

      {mensagem && <p className="msg">{mensagem}</p>}
      <h2>Produtos cadastrados</h2>

    {produtos.length === 0 ? (
      <p className="vazio">Nenhum produto cadastrado ainda.</p>
    ) : (
      <ul className="lista">
        {produtos.filter((p) => p.nome.includes(filtro)).map((p) => (
          <li key={p._id} className="card">
            {p.imagem && (
              <img src={p.imagem} alt={p.nome} />
            )}
            <div>
              <strong>{p.nome}</strong>
              <span>R$ {p.preco.toFixed(2)}</span>
              <span>{p.categoria}</span>
              <span>{formatDistanceToNow(new Date(p.createdAt), { addSuffix: true, locale: ptBR})}</span>
              <Button onClick = {() => DeletarProdutos(p._id)} 
                      sx={{
                        backgroundColor: 'rgb(197, 126, 44)',
                        color: '#000',
                        fontFamily: 'Arial, sans-serif',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        width: '120px',
                        marginTop : '16px'       
                      }}>
                      Deletar
              </Button>
            </div>
          </li>
        ))}
      </ul>
    )}
    </main>
  );
}