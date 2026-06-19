import axios from 'axios';


export async function FavoritarConcurso(id_usuario, id_concurso) {
  const response = await axios.get('http://api-app.cu.ma/index.php', {
    params: {
      tipo: 'favoritar',
      usuario_id: id_usuario,
      concurso_id: id_concurso 
    },
    validateStatus: () => true
  });

  return response.data;
}