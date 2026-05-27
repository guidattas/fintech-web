import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3002';

    // Try to authenticate as representative (pessoa that has an establishment)
    const response = await fetch(`${backendUrl}/auth/login-representante`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      // If representative login fails, try regular user login
      const userResponse = await fetch(`${backendUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!userResponse.ok) {
        const data = await userResponse.json().catch(() => ({}));
        return NextResponse.json(
          { message: data.message || 'Falha ao fazer login' },
          { status: userResponse.status }
        );
      }

      const data = await userResponse.json();
      return NextResponse.json({
        token: data.access_token || data.accessToken,
        user: data.user,
      });
    }

    const data = await response.json();

    return NextResponse.json({
      token: data.access_token || data.accessToken,
      user: data.user,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { message: 'Erro ao conectar com o servidor' },
      { status: 500 }
    );
  }
}
