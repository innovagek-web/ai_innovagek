export default function handler(req, res) {
  if (req.method === 'POST') {
    console.log('Mensaje recibido del Botpress:', req.body);
    res.status(200).json({ success: true, message: 'Recibido con éxito' });
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
}
