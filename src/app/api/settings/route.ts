import { NextResponse } from 'next/server';import { prisma } from '@/lib/prisma';import { requireAdmin } from '@/lib/auth';
export async function GET(){return NextResponse.json(await prisma.setting.findMany());}
export async function POST(req:Request){await requireAdmin(['ADMIN','MANAGER']);const {key,value}=await req.json();return NextResponse.json(await prisma.setting.upsert({where:{key},update:{value},create:{key,value}}));}
