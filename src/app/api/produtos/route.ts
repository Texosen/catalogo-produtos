import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongoose';
import Produto from '@/models/Produto';

// POST /api/produtos — cadastra um novo produto
export async function POST(request: NextRequest) {
  try {
    // 1. Garante conexão com o banco
    await dbConnect();

    // 2. Lê o JSON enviado pelo cliente
    const body = await request.json();

    // 3. Cria o produto (o Mongoose valida sozinho)
    const produto = await Produto.create(body);

    // 4. Devolve o produto criado com status 201
    return NextResponse.json(produto, { status: 201 });

  } catch (erro: unknown) {
    // Se foi erro de validação, devolve 400 com a mensagem
    if (erro instanceof Error && erro.name === 'ValidationError') {
      return NextResponse.json(
        { erro: erro.message },
        { status: 400 }
      );
    }

    // Erros desconhecidos viram 500
    console.error(erro);
    return NextResponse.json(
      { erro: 'Erro ao cadastrar produto' },
      { status: 500 }
    );
  }
}

// GET /api/produtos — lista todos os produtos
export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const busca = searchParams.get('busca');
    const produtos = await Produto
      .find({ nome: { $regex: busca ? busca : '', $options: 'i' } })
      .sort({ createdAt: -1 });

    return NextResponse.json(produtos);
  } catch (erro: unknown) {
    console.error(erro);
    return NextResponse.json(
      { erro: 'Erro ao buscar produtos' },
      { status: 500 }
    );
  }
}