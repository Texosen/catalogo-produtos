import mongoose, { Schema, Model, Document } from 'mongoose';

// Interface dos dados de um produto (sem campos do banco)
export interface IProduto {
  nome: string;
  preco: number;
  imagem?: string; // o ? indica que é opcional
  categoria?: Categoria;
}


// Interface do documento (com campos que o Mongoose adiciona)
export interface IProdutoDocument extends IProduto, Document {
  createdAt: Date;
  updatedAt: Date;
}

export const categorias = ['Roupas', 'Eletrônicos', 'Alimentos'] as const;
export type Categoria = typeof categorias[number];
// O Schema descreve as regras de cada campo
const ProdutoSchema = new Schema<IProdutoDocument>(
  {
    nome: {
      type: String,
      required: [true, 'O nome do produto é obrigatório'],
      trim: true,
      maxlength: [100, 'O nome não pode passar de 100 caracteres']
    },
    preco: {
      type: Number,
      required: [true, 'O preço é obrigatório'],
      min: [0, 'O preço não pode ser negativo']
    },
    imagem: {
      type: String,
      default: '',
      trim: true
    },
    categoria: {
      type: String,
      default: undefined,
      trim: true,
      enum: {
        values : categorias,
        message: '{VALUE} não é uma categoria válida'
      }
    },
  },
  {
    timestamps: true // adiciona createdAt e updatedAt automaticamente
  }
);

// Se o modelo já foi criado antes (em hot reload), reaproveita.
// Se não, cria do zero.
const Produto: Model<IProdutoDocument> =
  mongoose.models.Produto ||
  mongoose.model<IProdutoDocument>('Produto', ProdutoSchema);

export default Produto;