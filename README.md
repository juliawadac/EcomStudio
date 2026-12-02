# E-commerce (Next.js + MySQL)

Painel administrativo de e-commerce: produtos, clientes, carrinho/pedidos e status de compra (sem pagamento real).

## Funcionalidades
- Login com sessão (JWT em cookie httpOnly, senhas com bcrypt).
- **Dois perfis**: `admin` (acesso total, inclui usuários, exclusões e CRUD de produtos) e `funcionario` (vê produtos, cadastra/edita clientes, cria pedidos e altera status; não exclui nada nem acessa usuários).
- CRUD de produtos, clientes e usuários; criação de pedidos via carrinho (transação, baixa de estoque; cancelar devolve estoque).
- Busca, ordenação e filtro por status de pedido.
- Validação no cliente e no servidor, mensagens amigáveis, erros técnicos nunca expostos.
- Layout responsivo (computador e celular).

## Tecnologias
Next.js 14 (App Router), React 18, MySQL 8, mysql2, jose, bcryptjs.

## Pré-requisitos
Node.js 20+ e MySQL 8 rodando localmente.

## Instalação
```bash
npm install
cp .env.example .env.local     # edite usuário/senha do MySQL e o JWT_SECRET
npm run seed                   # cria o banco, tabelas e dados fictícios (APAGA e recria as tabelas)
npm run dev                    # http://localhost:3000
```
O modelo do banco está em `schema.sql` (usuarios, clientes, produtos, pedidos, itens_pedido, com chaves estrangeiras e CHECKs).

## Credenciais de demonstração
| Perfil | E-mail | Senha |
|---|---|---|
| Admin | admin@loja.com | admin123 |
| Funcionário | func@loja.com | func123 |

## Limitações conhecidas
Sem pagamento real, sem upload de imagens, sem paginação (volume pequeno), sem testes automatizados.
