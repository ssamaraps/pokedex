 import { NextResponse } from 'next/server';

 interface LoginRequestBody {email:string; password:string;}
 interface LoginResponseBody {acess_token:string; username:string}

 export async function POST(request: Request) {
  const { email, password } = await request.json();

  const correctEmail = process.env.TEST_EMAIL;
   const correctPassword = process.env.TEST_PASSWORD;

   if (email === correctEmail && password === correctPassword) {
     const token = 'token-simulado-login-ok';     return NextResponse.json({ success: true, token });
   }

  return NextResponse.json(
    { success: false, message: 'E-mail ou senha inválidos.' },
    { status: 401 }
   );

 } 

