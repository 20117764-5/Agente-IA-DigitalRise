export default async function handler(req, res) {
    // 1. Verificação de Segurança (GET)
    // O Facebook envia um GET para validar o seu servidor
    if (req.method === 'GET') {
      const mode = req.query['hub.mode'];
      const token = req.query['hub.verify_token'];
      const challenge = req.query['hub.challenge'];
  
      // "MY_VERIFY_TOKEN" é uma senha que VOCÊ inventa. 
      // Vamos usá-la depois no painel do Facebook.
      const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'digitalrise_token_123';
  
      if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
          console.log('WEBHOOK_VERIFIED');
          return res.status(200).send(challenge);
        } else {
          return res.status(403).send('Forbidden');
        }
      }
    }
  
    // 2. Recebimento de Mensagens (POST)
    // Quando alguém envia uma mensagem no Instagram, ela chega aqui
    if (req.method === 'POST') {
      const body = req.body;
  
      // Verifica se é um evento do Instagram
      if (body.object === 'instagram') {
        console.log('Mensagem recebida do Instagram:', JSON.stringify(body, null, 2));
        
        // Por enquanto, apenas avisamos ao Facebook que recebemos
        // No próximo passo, enviaremos esse dado para o Gemini
        return res.status(200).send('EVENT_RECEIVED');
      } else {
        return res.status(404).send('Not Found');
      }
    }
  
    // Caso receba qualquer outro tipo de requisição
    return res.status(405).send('Method Not Allowed');
  }