import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/app/lib/mongodb';
import User from '@/app/models/User';
import Person from '@/app/models/Person';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const { email, password, firstName, lastName, phone, role } = await request.json();

    // Validar campos requeridos
    if (!email || !password || !firstName || !lastName || !phone || !role) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'El correo electrónico ya está registrado' },
        { status: 400 }
      );
    }

    // Encriptar contraseña
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Crear usuario
    const user = new User({
      email,
      password: hashedPassword,
      role
    });

    const savedUser = await user.save();

    // Crear persona
    const person = new Person({
      userId: savedUser._id,
      firstName,
      lastName,
      phone
    });

    await person.save();

    // Retornar respuesta exitosa (sin contraseña)
    const { password: passwordField, ...userWithoutPassword } = savedUser.toObject();

    return NextResponse.json({
      message: 'Usuario registrado exitosamente',
      user: userWithoutPassword
    }, { status: 201 });

  } catch (error) {
    console.error('Error en registro:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
