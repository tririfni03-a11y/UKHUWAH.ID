
export default async function handler(req, res) {
  res.setHeader(
    'Access-Control-Allow-Origin',
    'https://ukhuwah-id.vercel.app'
  );

  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Metode tidak diizinkan.'
    });
  }

  try {
    const response = await fetch(
      'https://script.google.com/macros/s/AKfycbxMiFbtONJR6jN2xtTz6u6ftWAfn6PEwS1GxEuW_rbcEv3yTURUiHjsHV6pEss1hOT6/exec',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(req.body),
        redirect: 'follow'
      }
    );

    const responseText = await response.text();

    let result;

    try {
      result = JSON.parse(responseText);
    } catch (error) {
      return res.status(502).json({
        success: false,
        message: 'Respons Apps Script bukan JSON.'
      });
    }

    return res.status(200).json(result);

  } catch (error) {
    console.error('Kesalahan API data:', error);

    return res.status(500).json({
      success: false,
      message: 'Gagal menghubungkan ke server.'
    });
  }
}
