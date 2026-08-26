'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { prisma } from './prisma';
import { createSession, destroySession, requireAdmin, verifyPassword } from './auth';

export async function login(_: unknown, formData: FormData) {
  const email = String(formData.get('email') || '').toLowerCase();
  const password = String(formData.get('password') || '');
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) return { error: 'بيانات الدخول غير صحيحة' };
  await createSession(user.id); redirect('/admin');
}
export async function logout() { await destroySession(); redirect('/admin/login'); }
const localized = z.object({ ar: z.string().min(1), tr: z.string().min(1) }).passthrough();
export async function saveProduct(formData: FormData) {
  const s = await requireAdmin(['ADMIN','MANAGER']);
  const data = z.object({ id:z.string().optional(), sku:z.string().min(2), slug:z.string().min(2), price:z.coerce.number().positive(), inventory:z.coerce.number().int(), ar:z.string().min(1), tr:z.string().min(1), status:z.enum(['DRAFT','PUBLISHED','SCHEDULED','HIDDEN']) }).parse(Object.fromEntries(formData));
  const payload = { sku:data.sku, slug:data.slug, price:data.price, inventory:data.inventory, status:data.status, translations:{ name:{ ar:data.ar, tr:data.tr }, description:{ ar:String(formData.get('descriptionAr')||''), tr:String(formData.get('descriptionTr')||'') } }, seo:{ title:{ ar:data.ar, tr:data.tr }, description:{ ar:'', tr:'' } } };
  const before = data.id ? await prisma.product.findUnique({ where:{ id:data.id } }) : null;
  const product = data.id ? await prisma.product.update({ where:{ id:data.id }, data:payload }) : await prisma.product.create({ data:payload });
  await prisma.auditLog.create({ data:{ userId:s.userId, entity:'Product', entityId:product.id, action:data.id?'update':'create', before:before as object, after:product as object } });
  revalidatePath('/'); revalidatePath('/admin/products');
}
export async function saveSetting(key: string, value: object) { const s=await requireAdmin(['ADMIN','MANAGER']); const before=await prisma.setting.findUnique({where:{key}}); const after=await prisma.setting.upsert({where:{key}, update:{value}, create:{key,value}}); await prisma.auditLog.create({data:{userId:s.userId,entity:'Setting',entityId:key,action:'upsert',before:before?.value as object,after:after.value as object}}); revalidatePath('/'); revalidatePath('/admin'); }
export async function deleteEntity(entity: 'product'|'category'|'collection', id: string) { await requireAdmin(['ADMIN']); if(entity==='product') await prisma.product.delete({where:{id}}); if(entity==='category') await prisma.category.delete({where:{id}}); if(entity==='collection') await prisma.collection.delete({where:{id}}); revalidatePath('/'); revalidatePath('/admin/'+entity+'s'); }
