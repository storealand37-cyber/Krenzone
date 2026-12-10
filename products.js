// Kren Zone — products and contact settings.
// Each product: id (unique, English, no spaces), category (an id from KZ_CATEGORIES), price in IQD,
// stock (null = don't show a count, 0 = sold out, 1-5 = "only N left"), images (paths in images/),
// video and poster (paths in videos/, optional),
// name and features in ku / ar / en, deliveryIncluded (true = "delivery included" under the price).

window.KZ_CONFIG = {
  whatsapp: '',   // e.g. '9647701234567' (country code, no + or spaces)
  instagram: '',  // username only, e.g. 'krenzone'
  tiktok: '',     // username only
  orderKey: 'b4aebebf-b4b0-421c-802d-f12d96ed16bd'    // Web3Forms access key: orders are emailed automatically when set
};

// Categories shown as filter buttons. Add a product to one with its category id.
window.KZ_CATEGORIES = [
  { id: 'led', name: { ku: 'لایت و LED', ar: 'إضاءة LED', en: 'LED lights' } },
  { id: 'antistress', name: { ku: 'ئەنتی ستریس', ar: 'ضد التوتر', en: 'Anti-stress' } },
  { id: 'datashow', name: { ku: 'داتاشۆ', ar: 'داتا شو', en: 'Projectors' } }
];

window.KZ_PRODUCTS = [
  {
    id: 'neon-led-5m',
    price: 25000,
    stock: null,
    category: 'led',
    images: ['images/neon-led-5m.jpg'],
    video: 'videos/neon-led-5m.mp4',
    poster: 'videos/neon-led-5m.jpg',
    deliveryIncluded: true,
    name: {
      ku: 'نیۆنی LEDی زیرەک ٥ مەتر',
      ar: 'نيون LED ذكي 5 متر',
      en: 'Smart neon LED, 5 m'
    },
    features: {
      ku: ['درێژیی ٥ مەتر، بە هەر شێوەیەک بتەوێت دایدەنێیت', 'بە مۆبایلەوە دەبەسترێتەوە و ئەپی تایبەتی هەیە', 'ڕیمۆتی تایبەتی خۆی هەیە', 'مۆدی میوزیک: ڕووناکییەکە لەگەڵ گۆرانی دەجووڵێت', 'کلیپی هەڵواسینی لەگەڵدایە'],
      ar: ['طول 5 متر، تشكّله مثل ما تريد', 'يرتبط ويا الموبايل وعنده تطبيق خاص بي', 'عنده ريموت خاص بي', 'وضع الموسيقى: الإضاءة تتحرك ويا الأغاني', 'وياه كلبسات للتثبيت'],
      en: ['5 metres long, shape it any way you like', 'Connects to your phone with its own app', 'Comes with its own remote', 'Music mode: the light moves with your music', 'Mounting clips included']
    }
  }
];
