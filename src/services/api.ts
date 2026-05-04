const BASE_URL = '/api';

export const api = {
  get: async (endpoint: string, token?: string) => {
    const headers: any = { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${BASE_URL}${endpoint}`, { headers });
    
    if (!res.ok) {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        throw new Error(json.error || text);
      } catch {
        throw new Error(`Server returned ${res.status}: ${text.slice(0, 100)}...`);
      }
    }
    
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
        console.error('API Error: Server returned HTML instead of JSON', {
            url: res.url,
            status: res.status
        });
        throw new Error(`Server returned HTML instead of JSON for ${BASE_URL}${endpoint}. This usually means the API route was not found.`);
    }

    return res.json();
  },
  post: async (endpoint: string, data: any, token?: string) => {
    const headers: any = { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        throw new Error(json.error || text);
      } catch {
        throw new Error(`Server returned ${res.status}: ${text.slice(0, 100)}...`);
      }
    }

    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
        throw new Error(`Server returned HTML instead of JSON for ${BASE_URL}${endpoint}. This usually means the API route was not found.`);
    }

    return res.json();
  },
  patch: async (endpoint: string, data: any, token?: string) => {
    const headers: any = { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        throw new Error(json.error || text);
      } catch {
        throw new Error(`Server returned ${res.status}: ${text.slice(0, 100)}...`);
      }
    }

    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
        throw new Error(`Server returned HTML instead of JSON for ${BASE_URL}${endpoint}. This usually means the API route was not found.`);
    }

    return res.json();
  },
  delete: async (endpoint: string, token?: string) => {
    const headers: any = { 
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers,
    });
    if (!res.ok) {
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        throw new Error(json.error || text);
      } catch {
        throw new Error(`Server returned ${res.status}: ${text.slice(0, 100)}...`);
      }
    }

    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
        throw new Error(`Server returned HTML instead of JSON for ${BASE_URL}${endpoint}. This usually means the API route was not found.`);
    }

    return res.json();
  },
};
