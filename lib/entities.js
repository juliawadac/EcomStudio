const A=['admin'],AF=['admin','funcionario'];
export const STATUS=['pendente','pago','enviado','entregue','cancelado'];
export const entities={
 produtos:{table:'produtos',title:'Produtos',cols:'id,nome,categoria,preco,estoque',search:['nome','categoria'],order:['id','nome','categoria','preco','estoque'],read:AF,write:A,remove:A,
  fields:[{name:'nome',label:'Nome',required:true},{name:'categoria',label:'Categoria',required:true},
   {name:'preco',label:'Preço (R$)',type:'number',required:true,min:0,step:'0.01'},{name:'estoque',label:'Estoque',type:'number',required:true,min:0,int:true}]},
 clientes:{table:'clientes',title:'Clientes',cols:'id,nome,email,telefone,endereco',search:['nome','email'],order:['id','nome','email'],read:AF,write:AF,remove:A,
  fields:[{name:'nome',label:'Nome',required:true},{name:'email',label:'E-mail',type:'email',required:true},{name:'telefone',label:'Telefone'},{name:'endereco',label:'Endereço'}]},
 usuarios:{table:'usuarios',title:'Usuários',cols:'id,nome,email,perfil',search:['nome','email'],order:['id','nome','perfil'],read:A,write:A,remove:A,
  fields:[{name:'nome',label:'Nome',required:true},{name:'email',label:'E-mail',type:'email',required:true},
   {name:'perfil',label:'Perfil',type:'select',options:['admin','funcionario'],required:true},{name:'senha',label:'Senha',type:'password',reqNew:true}]}
};
export function validate(fields,d,isNew){const e=[],v={};
 for(const f of fields){let x=d[f.name];if(typeof x==='string')x=x.trim();
  if(x===undefined||x===null||x===''){if(f.required||(f.reqNew&&isNew))e.push(`${f.label} é obrigatório`);v[f.name]=null;continue}
  if(f.type==='number'){x=Number(x);if(!Number.isFinite(x))e.push(`${f.label} deve ser um número`);
   else if(x<(f.min??-Infinity))e.push(`${f.label} deve ser no mínimo ${f.min}`);else if(f.int&&!Number.isInteger(x))e.push(`${f.label} deve ser inteiro`)}
  else if(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(x))e.push(`${f.label} inválido`);
  else if(f.type==='select'&&!f.options.includes(x))e.push(`${f.label} inválido`);
  else if(f.type==='password'&&x.length<6)e.push(`${f.label} deve ter ao menos 6 caracteres`);
  else if(String(x).length>150)e.push(`${f.label} muito longo`);
  v[f.name]=x}
 return{e,v}}
