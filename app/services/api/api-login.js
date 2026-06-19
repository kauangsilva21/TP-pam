 import axios from 'axios';

 
export async function FazerLogin({email,senhaDigitada}) {
  
   const response = await axios.get('http://api-app.cu.ma/index.php?tipo=login', {
  params: {

email: email.trim(),
senha: senhaDigitada.trim()
  },
  validateStatus: () => true
});

return response.data;
}
