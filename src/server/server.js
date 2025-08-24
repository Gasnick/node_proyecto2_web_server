import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

export const startServer = (options) => {
  const { port, public_path = 'public' } = options;

  const app = express();

  // Emular __dirname en ES modules
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  // Archivos estáticos
  app.use(express.static(public_path));

  // Cualquier otra ruta devuelve index.html
  app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, `../../../${public_path}/index.html`);
    res.sendFile(indexPath);
  });

  app.listen(port, () => {
    console.log(`✅ Escuchando en el puerto ${port}`);
  });
};