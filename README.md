# BarberExpress

Una plataforma moderna para barberías que permite a los usuarios agendar citas y a los barberos gestionar sus servicios.

## Características

- 🎨 **Pantalla inicial atractiva** con logo y transición suave
- 🔐 **Sistema de autenticación** completo (login/registro)
- 👥 **Dos tipos de usuarios**: Clientes y Barberos
- 📱 **Diseño responsive** y moderno
- 🎨 **Psicología del color** para mejor experiencia de usuario
- 🗄️ **Base de datos MongoDB** con Mongoose
- 🔒 **Autenticación JWT** segura

## Tecnologías

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Base de datos**: MongoDB con Mongoose
- **Autenticación**: JWT, bcryptjs

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd BARBEREXPRESS
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crear un archivo `.env.local` en la raíz del proyecto:
   ```env
   MONGODB_URI=mongodb://localhost:27017/barberexpress
   JWT_SECRET=tu-secreto-jwt-super-seguro-cambiar-en-produccion
   ```

4. **Configurar MongoDB**
   - Instalar MongoDB localmente o usar MongoDB Atlas
   - Asegurarse de que MongoDB esté ejecutándose

5. **Ejecutar el proyecto**
   ```bash
   npm run dev
   ```

## Estructura del Proyecto

```
BARBEREXPRESS/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/
│   │       └── register/
│   ├── components/
│   │   ├── AuthForm.tsx
│   │   └── Logo.tsx
│   ├── lib/
│   │   └── mongodb.ts
│   ├── models/
│   │   ├── User.ts
│   │   └── Person.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── package.json
└── README.md
```

## Próximos Pasos

- [ ] Panel de barbero
- [ ] Dashboard de cliente
- [ ] Sistema de reservas
- [ ] Gestión de servicios
- [ ] Horarios de barberías
- [ ] Notificaciones
