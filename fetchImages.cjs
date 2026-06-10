const https = require('https');
const urls = [
  'https://www.tribuneindia.com/news/business/sajan-shahs-visionary-leadership-empowers-the-future-of-indias-youth-at-tata-chemicals/amp',
  'https://www.business-standard.com/amp/content/press-releases-ani/india-s-leading-motivational-speaker-sajan-shah-ventures-into-the-field-of-public-relations-to-bridge-gap-between-brands-and-communication-121103000981_1.html',
  'https://www.oneindia.com/india/youth-peace-ambassador-sajan-shah-becomes-a-torchbearer-for-millions-3315148.html',
  'https://www.aninews.in/news/business/janmejay-patel-led-youth-initiatives-expand-through-strategic-social-impact-partnerships20260218174718/'
];

async function fetchImage(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      // Handle redirects if needed
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) redirectUrl = new URL(redirectUrl, url).href;
        return https.get(redirectUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, processResponse).on('error', () => resolve('Error'));
      }
      processResponse(res);
      
      function processResponse(response) {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => {
          const match = data.match(/<meta\s+(?:property|name)=["']og:image["']\s+content=["']([^"']+)["']/i) || 
                        data.match(/<meta\s+content=["']([^"']+)["']\s+(?:property|name)=["']og:image["']/i);
          resolve(match ? match[1] : 'No image found');
        });
      }
    }).on('error', () => resolve('Error fetching'));
  });
}

(async () => {
  for (const url of urls) {
    const img = await fetchImage(url);
    console.log(url + '\n -> ' + img + '\n');
  }
})();
