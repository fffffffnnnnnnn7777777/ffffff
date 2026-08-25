import { PrismaClient } from '@prisma/client';import { hashPassword } from '../src/lib/auth';
const prisma=new PrismaClient();
async function main(){
 const passwordHash=await hashPassword(process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!');
 await prisma.user.upsert({where:{email:'admin@asilabik.com'},update:{passwordHash,role:'ADMIN'},create:{email:'admin@asilabik.com',name:'ASIL ABIK Admin',passwordHash,role:'ADMIN'}});
 await prisma.currency.upsert({where:{code:'USD'},update:{isDefault:true},create:{code:'USD',symbol:'$',exchangeRate:1,isDefault:true}});
 await prisma.currency.upsert({where:{code:'TRY'},update:{},create:{code:'TRY',symbol:'₺',exchangeRate:33,enabled:true}});
 await prisma.setting.upsert({where:{key:'homepage.hero'},update:{},create:{key:'homepage.hero',value:{title:{ar:'أسيل أبيك',tr:'ASIL ABIK'},description:{ar:'حجاب وأزياء محتشمة بهوية عالمية راقية',tr:'Global premium modest fashion'},cta:{ar:'اكتشفي المجموعة',tr:'Koleksiyonu keşfet'},href:'/products',overlay:.35,visible:true}}});
 await prisma.setting.upsert({where:{key:'theme'},update:{},create:{key:'theme',value:{'--sage':'#94a38b','--radius':'22px'}}});
 await prisma.product.upsert({where:{sku:'AA-LALE-MODAL'},update:{},create:{slug:'lale-modal-sal',sku:'AA-LALE-MODAL',price:65,inventory:24,lowStockThreshold:6,status:'PUBLISHED',translations:{name:{ar:'حجاب لاله مودال',tr:'Lale Modal Şal'},description:{ar:'ملمس ناعم وانسيابية يومية.',tr:'Yumuşak dokulu günlük şal.'}},seo:{title:{ar:'حجاب لاله مودال',tr:'Lale Modal Şal'},description:{ar:'',tr:''}},colors:['mocha','sage'],tags:['modal','premium']}});
}
main().finally(()=>prisma.$disconnect());
