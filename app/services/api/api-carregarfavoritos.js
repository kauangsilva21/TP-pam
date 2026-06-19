import axios from 'axios';

export async function CarregarFavoritos(id_usuario) {
  const response = await axios.get('http://api-app.cu.ma/index.php', {
    params: {
      tipo: 'listar_favoritos',
      usuario_id:id_usuario,
    },
    validateStatus: () => true
  });

  return response.data;
}