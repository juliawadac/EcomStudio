const mysql=require('mysql2/promise'),bcrypt=require('bcryptjs'),fs=require('fs');
(async()=>{const e=process.env;
 const c=await mysql.createConnection({host:e.DB_HOST,port:+(e.DB_PORT||3306),user:e.DB_USER,password:e.DB_PASSWORD,multipleStatements:true});
 await c.query(`CREATE DATABASE IF NOT EXISTS \`${e.DB_NAME}\` CHARACTER SET utf8mb4`);
 await c.query(`USE \`${e.DB_NAME}\``);
 await c.query(fs.readFileSync(__dirname+'/../schema.sql','utf8'));
 await c.query('INSERT INTO usuarios (nome,email,senha_hash,perfil) VALUES ?',[[
  ['Administrador','admin@loja.com',bcrypt.hashSync('admin123',10),'admin'],
  ['Funcionário Demo','func@loja.com',bcrypt.hashSync('func123',10),'funcionario']]]);
 await c.query('INSERT INTO clientes (nome,email,telefone,endereco) VALUES ?',[[
  ['Ana Souza','ana@email.com','(11) 91111-1111','Rua A, 10 - São Paulo'],['Bruno Lima','bruno@email.com','(21) 92222-2222','Av. B, 200 - Rio de Janeiro'],
  ['Carla Dias','carla@email.com','(31) 93333-3333','Rua C, 33 - Belo Horizonte'],['Diego Alves','diego@email.com','(41) 94444-4444','Rua D, 4 - Curitiba'],
  ['Elisa Rocha','elisa@email.com','(51) 95555-5555','Av. E, 55 - Porto Alegre']]]);
 await c.query('INSERT INTO produtos (nome,categoria,preco,estoque) VALUES ?',[[
  ['Mouse Gamer','Periféricos',129.90,40],['Teclado Mecânico','Periféricos',249.90,25],['Headset USB','Áudio',199.90,18],
  ['Monitor 24"','Monitores',899.00,10],['Webcam Full HD','Periféricos',179.90,15],['SSD 1TB','Armazenamento',379.90,30],
  ['Cabo HDMI 2m','Acessórios',29.90,100],['Mousepad Grande','Acessórios',49.90,60]]]);
 const dia=n=>new Date(Date.now()-n*864e5);
 await c.query('INSERT INTO pedidos (cliente_id,usuario_id,status,total,criado_em) VALUES ?',[[
  [1,2,'entregue',289.70,dia(6)],[2,1,'pago',899.00,dia(2)],[3,2,'pendente',349.70,dia(0)],[4,2,'entregue',379.90,dia(4)],
  [5,1,'enviado',379.80,dia(3)],[1,2,'entregue',99.80,dia(1)],[2,1,'pago',129.90,dia(0)]]]);
 await c.query('INSERT INTO itens_pedido (pedido_id,produto_id,quantidade,preco_unit) VALUES ?',[[
  [1,1,2,129.90],[1,7,1,29.90],[2,4,1,899.00],[3,2,1,249.90],[3,8,2,49.90],[4,6,1,379.90],
  [5,3,1,199.90],[5,5,1,179.90],[6,8,2,49.90],[7,1,1,129.90]]]);
 console.log('Banco criado e populado.');await c.end()})().catch(x=>{console.error('Erro no seed:',x.message);process.exit(1)});
