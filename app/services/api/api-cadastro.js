 import axios from 'axios';

export async function Fazercadastro({nome,email,comfirmarsenha,senhaDigitada}) {  
  
  const response = await axios.get('http://api-app.cu.ma/index.php?tipo=cadastrar', {
  params: {
nome: nome.trim(),
email: email.trim(),
senha: senhaDigitada.trim(),
comfirmarsenha: comfirmarsenha.trim()
  },
  validateStatus: () => true
});
return response.data;
}
