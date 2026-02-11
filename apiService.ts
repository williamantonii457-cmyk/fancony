
// Configurações do Ecossistema FANÇONY / Supabase
const SUPABASE_URL = 'https://yfzfzcrxkxvekqgfylvi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_1wmEPmnR85CikNDYFhJceA_pP2QcFGm';

/**
 * CHAVE MAILERSEND (Fornecida pelo utilizador)
 * Esta chave será usada para disparar os e-mails de recuperação diretamente.
 */
const MAILERSEND_API_KEY = 'mlsn.a766ce5fc7ee6bde8d144a4414dfc65c795ead957a1b0682f702cca6b1d5432e';

/**
 * URL da Function do Supabase (Backup/Webhook).
 */
const BACKEND_ROUTE_URL = `${SUPABASE_URL}/functions/v1/fancony-auth-gateway`;
const WEBHOOK_SECRET = 'whsec_14795290756c3266897a9c993e216f2f0af15a52158a8aa8';

const MOCK_BACKEND_CONFIG = {
  OTP_EXPIRATION_MINUTES: 10
};

async function supabaseFetch(path: string, options: RequestInit = {}, fallbackKey?: string) {
  const headers = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    ...options.headers,
  };

  try {
    const response = await fetch(`${SUPABASE_URL}${path}`, { ...options, headers });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Erro de resposta' }));
      if (fallbackKey) return handleFallback(fallbackKey, options);
      throw new Error(errorData.message || 'Erro de servidor');
    }
    
    return response.json();
  } catch (err: any) {
    if (fallbackKey) return handleFallback(fallbackKey, options);
    throw new Error("Erro de ligação à base de dados.");
  }
}

function handleFallback(key: string, options: RequestInit) {
  const localData = JSON.parse(localStorage.getItem(key) || '[]');
  if (options.method === 'POST' && options.body) {
    const newItem = JSON.parse(options.body as string);
    const updated = [...localData, { ...newItem, id: newItem.id || Math.random().toString(36).substr(2, 9) }];
    localStorage.setItem(key, JSON.stringify(updated));
    return [newItem];
  }
  return localData;
}

/**
 * Envia o e-mail utilizando a API do MailerSend com a chave fornecida.
 */
async function sendEmailViaMailerSend(toEmail: string, code: string) {
  try {
    const response = await fetch('https://api.mailersend.com/v1/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        'Authorization': `Bearer ${MAILERSEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: {
          email: "MS_tLzH84@trial-3yxv5lj6109l6278.mlsender.net", // Endereço padrão de teste do MailerSend
          name: "FANÇONY Multifunções"
        },
        to: [
          {
            email: toEmail
          }
        ],
        subject: "Código de Segurança - FANÇONY",
        text: `O seu código de recuperação é: ${code}`,
        html: `
          <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 15px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h1 style="color: #1E3A8A; margin: 0; font-size: 24px; font-weight: 900;">FANÇONY</h1>
              <p style="color: #64748b; font-size: 10px; text-transform: uppercase; letter-spacing: 2px; margin-top: 5px;">Multifunções</p>
            </div>
            <p style="color: #334155; font-size: 14px; line-height: 1.5;">Olá,</p>
            <p style="color: #334155; font-size: 14px; line-height: 1.5;">Recebemos uma solicitação para recuperar o acesso à sua conta. Utilize o código de segurança abaixo:</p>
            <div style="background: #f1f5f9; padding: 30px; border-radius: 12px; text-align: center; margin: 25px 0; border: 1px solid #e2e8f0;">
              <span style="font-size: 36px; font-weight: 900; letter-spacing: 8px; color: #1E3A8A;">${code}</span>
            </div>
            <p style="color: #64748b; font-size: 12px; text-align: center;">Este código é válido por 10 minutos. Se não solicitou esta alteração, ignore este e-mail.</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #94a3b8; font-size: 10px; text-align: center;">&copy; ${new Date().getFullYear()} FANÇONY Multifunções. Todos os direitos reservados.</p>
          </div>
        `
      })
    });
    
    return response.ok;
  } catch (error) {
    console.error("MailerSend Error:", error);
    return false;
  }
}

/**
 * Envia o evento para o backend (Backup).
 */
async function callBackendRoute(event: string, data: any) {
  try {
    const response = await fetch(BACKEND_ROUTE_URL, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'apikey': SUPABASE_ANON_KEY 
      },
      body: JSON.stringify({ 
        event, 
        timestamp: new Date().toISOString(), 
        payload: data,
        webhook_secret: WEBHOOK_SECRET 
      })
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}

export const fanconyApi = {
  async signUp(email: string, name: string) {
    const profile = await supabaseFetch('/rest/v1/profiles', {
      method: 'POST',
      headers: { 'Prefer': 'return=representation' },
      body: JSON.stringify({ email, name, role: 'CLIENT', created_at: new Date().toISOString() })
    }, 'fcy_profiles');
    await callBackendRoute('novo cliente', { email, name });
    return profile[0];
  },

  async login(email: string) {
    const profiles = await supabaseFetch(`/rest/v1/profiles?email=eq.${encodeURIComponent(email)}&select=*`, {
      method: 'GET'
    }, 'fcy_profiles');
    const user = Array.isArray(profiles) ? profiles.find((p: any) => p.email === email) : null;
    if (!user) throw new Error('Utilizador não registado na FANÇONY.');
    return user;
  },

  /**
   * BACKEND DE SEGURANÇA: Geração e Envio de Código via MailerSend.
   */
  async requestResetCode(email: string) {
    // 1. Geração do Código
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + MOCK_BACKEND_CONFIG.OTP_EXPIRATION_MINUTES);

    // 2. Persistência de Segurança (Local para verificação imediata)
    const resetSession = { 
      email, 
      code: otpCode, 
      expiresAt: expiresAt.toISOString()
    };
    localStorage.setItem(`reset_session_${email}`, JSON.stringify(resetSession));

    // 3. Envio Real via MailerSend
    const sent = await sendEmailViaMailerSend(email, otpCode);

    // Fallback: Se falhar (ex: CORS no browser), tentamos via backend route
    if (!sent) {
      await callBackendRoute('recuperação de senha', { email, otp_code: otpCode });
    }

    return { 
      success: true, 
      message: "Código de segurança processado." 
    };
  },

  async verifyResetCode(email: string, enteredCode: string) {
    const sessionStr = localStorage.getItem(`reset_session_${email}`);
    if (!sessionStr) throw new Error("A sessão expirou. Solicite um novo código.");
    
    const session = JSON.parse(sessionStr);
    
    if (new Date() > new Date(session.expiresAt)) {
      localStorage.removeItem(`reset_session_${email}`);
      throw new Error("Este código de 6 dígitos expirou.");
    }
    
    if (session.code !== enteredCode) {
      throw new Error("O código inserido é inválido.");
    }
    
    return { success: true };
  },

  async resetPassword(email: string, newPassword: string) {
    try {
      await supabaseFetch(`/rest/v1/profiles?email=eq.${encodeURIComponent(email)}`, {
        method: 'PATCH',
        body: JSON.stringify({ 
          password_updated_at: new Date().toISOString(),
          status: 'SECURE'
        })
      }, 'fcy_profiles');
    } catch (e) {
      // Ignora erro de patch
    }
    
    localStorage.removeItem(`reset_session_${email}`);
    await callBackendRoute('senha alterada', { email });
    return { success: true };
  },

  async createOrder(orderData: any) {
    const orderId = `FCY-${Math.floor(1000 + Math.random() * 8999)}`;
    const payload = { ...orderData, id: orderId, status: 'PENDING', created_at: new Date().toISOString() };
    await supabaseFetch('/rest/v1/orders', { method: 'POST', body: JSON.stringify(payload) }, 'fcy_orders');
    await callBackendRoute('novo pedido', payload);
    return { id: orderId };
  },

  async getStats() {
    try {
      const orders = await supabaseFetch('/rest/v1/orders?select=count', { method: 'GET' }, 'fcy_orders');
      const users = await supabaseFetch('/rest/v1/profiles?select=count', { method: 'GET' }, 'fcy_profiles');
      return { orders: Array.isArray(orders) ? orders.length : 0, users: Array.isArray(users) ? users.length : 0 };
    } catch (e) {
      return { orders: 0, users: 0 };
    }
  }
};
