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
    id: 'silent-silver-slider',
    price: 11000,
    stock: null,
    category: 'antistress',
    images: ['images/silent-silver-slider.jpg'],
    video: 'videos/silent-silver-slider.mp4',
    poster: 'videos/silent-silver-slider.jpg',
    deliveryIncluded: true,
    name: {
      ku: 'پوش کارتی ئەنتی ستریس – زیوی',
      ar: 'بوش كارد ضد التوتر – فضي',
      en: 'Anti-Stress Push Card – Silver'
    },
    features: {
      ku: ['کاتێک دەیجووڵێنیت دەنگێکی زۆر خۆش دەدات', 'کانزای کوالیتی بەرز و هەستێکی زۆر خۆشی هەیە لە دەستدا', 'پاکێجێکی زۆر جوانی هەیە', 'قەبارە ٤٣ × ٢٢ ملم، کێش ٦٣ گرام'],
      ar: ['يطلع صوت كلش حلو من تحركه', 'معدن بجودة عالية وإحساسه حلو بالإيد', 'تغليف كلش حلو', 'الحجم 43 × 22 ملم، الوزن 63 غرام'],
      en: ['Makes a really satisfying sound as you slide it', 'High-quality metal that feels great in the hand', 'Comes in very nice packaging', '43 × 22 mm, 63 g']
    }
  }
];
