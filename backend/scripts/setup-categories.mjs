import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

// Marketplace taxonomy only: no products, inventory, orders, or users.
// Column order matches VELORA's existing locale registry.
const languages = ['en','hi','bn','ta','mr','es','fr','de','pt','ar','zh','ja'];
const rows = [
 ['clothing','Clothing','कपड़े','পোশাক','ஆடைகள்','कपडे','Ropa','Vêtements','Bekleidung','Vestuário','الملابس','服装','衣類'],
 ['footwear','Footwear','जूते-चप्पल','জুতা','காலணிகள்','पादत्राणे','Calzado','Chaussures','Schuhe','Calçado','الأحذية','鞋履','靴'],
 ['electronics','Electronics','इलेक्ट्रॉनिक्स','ইলেকট্রনিক্স','மின்னணு சாதனங்கள்','इलेक्ट्रॉनिक्स','Electrónica','Électronique','Elektronik','Eletrônicos','الإلكترونيات','电子产品','電子機器'],
 ['watches','Watches','घड़ियाँ','ঘড়ি','கைக்கடிகாரங்கள்','घड्याळे','Relojes','Montres','Uhren','Relógios','الساعات','手表','腕時計'],
 ['accessories','Accessories','सहायक सामान','অনুষঙ্গ','துணைப் பொருட்கள்','अॅक्सेसरीज','Accesorios','Accessoires','Accessoires','Acessórios','الإكسسوارات','配饰','アクセサリー'],
 ['beauty-personal-care','Beauty & Personal Care','सौंदर्य और व्यक्तिगत देखभाल','সৌন্দর্য ও ব্যক্তিগত যত্ন','அழகு மற்றும் தனிப்பட்ட பராமரிப்பு','सौंदर्य आणि वैयक्तिक काळजी','Belleza y cuidado personal','Beauté et soins personnels','Beauty und Körperpflege','Beleza e cuidados pessoais','الجمال والعناية الشخصية','美容与个人护理','美容・パーソナルケア'],
 ['home-living','Home & Living','घर और रहन-सहन','গৃহ ও জীবনযাপন','வீடு மற்றும் வாழ்க்கை','घर आणि राहणीमान','Hogar y decoración','Maison et décoration','Wohnen und Haushalt','Casa e decoração','المنزل والمعيشة','家居生活','ホーム・暮らし'],
 ['sports-fitness','Sports & Fitness','खेल और फिटनेस','খেলাধুলা ও ফিটনেস','விளையாட்டு மற்றும் உடற்பயிற்சி','क्रीडा आणि फिटनेस','Deportes y fitness','Sport et fitness','Sport und Fitness','Esportes e fitness','الرياضة واللياقة البدنية','运动健身','スポーツ・フィットネス'],
 ['books','Books','किताबें','বই','புத்தகங்கள்','पुस्तके','Libros','Livres','Bücher','Livros','الكتب','图书','本'],
 ['jewellery','Jewellery','आभूषण','গয়না','நகைகள்','दागिने','Joyería','Bijoux','Schmuck','Joias','المجوهرات','珠宝首饰','ジュエリー'],
 ['bags','Bags','बैग','ব্যাগ','பைகள்','पिशव्या','Bolsos','Sacs','Taschen','Bolsas','الحقائب','箱包','バッグ'],
 ['fragrances','Fragrances','इत्र और सुगंध','সুগন্ধি','நறுமணப் பொருட்கள்','सुगंधी उत्पादने','Fragancias','Parfums','Düfte','Fragrâncias','العطور','香氛','フレグランス'],
];

function buildCatalog() {
  const slugs = new Set();
  return rows.map(([slug,...names]) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug) || names.length !== languages.length || names.some(n => !n.trim())) throw new Error('Invalid taxonomy: '+slug);
    slugs.add(slug);
    return { slug, name:names[0], description:'', translations:Object.fromEntries(languages.slice(1).map((lang,i)=>[lang,{name:names[i+1]}])) };
  });
}
const categories = buildCatalog();
if (process.argv.includes('--check')) {
  console.log(`Validated ${categories.length} categories, each with ${languages.length} language names. No database writes.`);
} else {
  const db = new PrismaClient();
  try {
    if (!process.env.DATABASE_URL?.startsWith('postgres')) throw new Error('Set DATABASE_URL in backend/.env first.');
    const result = await db.$transaction(async tx => {
      const existing = await tx.category.findMany({select:{slug:true,name:true}});
      const normalize = v=>v.trim().toLowerCase();
      const known = new Set(existing.flatMap(c=>[normalize(c.slug),normalize(c.name)]));
      const fresh = categories.filter(c=>!known.has(normalize(c.slug))&&!known.has(normalize(c.name)));
      const created = fresh.length ? await tx.category.createMany({data:fresh,skipDuplicates:true}) : {count:0};
      const total = await tx.category.count();
      return {added:created.count,total};
    });
    console.log(`Category setup complete. Added: ${result.added}. Total categories: ${result.total}. Existing categories and all products unchanged.`);
    const all=await db.category.findMany({select:{name:true},orderBy:{name:'asc'}});
    for(const c of all) console.log(' - '+c.name);
  } catch (e) {
    console.error('Category setup failed:',e.code || e.name, '\nCheck the backend database connection and migrations.');
    process.exitCode=1;
  } finally { await db.$disconnect(); }
}
