import { NextResponse } from 'next/server';import { prisma } from '@/lib/prisma';import { requireAdmin } from '@/lib/auth';import { saveProduct } from '@/lib/actions';
export async function GET(){return NextResponse.json(await prisma.product.findMany({where:{status:'PUBLISHED'},include:{media:{include:{media:true}}}}));}
export async function POST(req:Request){await requireAdmin(['ADMIN','MANAGER']);const fd=await req.formData();await saveProduct(fd);return NextResponse.json({ok:true});}
