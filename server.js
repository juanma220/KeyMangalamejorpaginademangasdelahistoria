const express = require("express");
const session = require("express-session");
const bcrypt = require("bcrypt");
const path = require("path");
//importacion 
const db = require("./conexion");

const productosController = require("./controladores/productosController");

const app = express();

app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "keymanga-cambiar-este-secreto",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 1 día
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    }
}));

//archivos estáticos 
app.use(express.static(path.join(__dirname, "public"), {
    setHeaders: (res, filePath) => {
        if (filePath.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }
    }
}));

app.get("/productos", productosController.obtenerProductos);

//Registro
app.post("/registro", async (req, res) => {
    const nombre = String(req.body.nombre || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const telefono = String(req.body.telefono || "").trim();
    const password = String(req.body.password || "");

    if (!nombre || !email || !telefono || !password) {
        return res.status(400).json({ mensaje: "Please fill in all fields." });
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ mensaje: "Please enter a valid email." });
    }
    if (password.length < 6) {
        return res.status(400).json({ mensaje: "Password must be at least 6 characters." });
    }
    const digitos = telefono.replace(/\D/g, "");
    if (!/^[0-9+()\s-]+$/.test(telefono) || digitos.length < 7 || digitos.length > 15 || telefono.length > 20) {
        return res.status(400).json({ mensaje: "Please enter a valid phone number." });
    }
    if (nombre.length > 70 || email.length > 70) {
        return res.status(400).json({ mensaje: "Username and email must be 70 characters or less." });
    }

    try {
        const hash = await bcrypt.hash(password, 10);
        const [resultado] = await db.query(
            "INSERT INTO datos (nombre, correo, telefono, password) VALUES (?, ?, ?, ?)",
            [nombre, email, telefono, hash]
        );
     
        req.session.usuario = { id: resultado.insertId, nombre, email };
        res.json({ mensaje: `Welcome, ${nombre}`, usuario: { nombre, email } });
    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ mensaje: "That email is already registered." });
        }
        console.error("Error al registrar usuario:", error.message);
        res.status(500).json({ mensaje: "Server error. Check that the database is created and running." });
    }
});

// iniciar sesion 
app.post("/login", async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    try {
        const [usuarios] = await db.query(
            "SELECT * FROM datos WHERE correo = ?",
            [email]
        );

        for (const usuario of usuarios) {
            if (!usuario.password) continue;

            const coincide = await bcrypt.compare(password, usuario.password);
            if (coincide) {
                req.session.usuario = { id: usuario.id || usuario.id_usuario, nombre: usuario.nombre, email: usuario.correo };
                return res.json({
                    mensaje: `Welcome, ${usuario.nombre}`,
                    usuario: { nombre: usuario.nombre, email: usuario.correo }
                });
            }
        }

        res.status(401).json({ mensaje: "Incorrect email or password." });
    } catch (error) {
        console.error("Error al iniciar sesión:", error.message);
        res.status(500).json({ mensaje: "Server error. Check that the database is created and running." });
    }
});

// Sesión actual 
app.get("/sesion", (req, res) => {
    res.json({ usuario: req.session.usuario || null });
});

app.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.json({ mensaje: "Logged out." });
    });
});
// Guardar compra 

app.post("/comprar", async (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({ mensaje: "You must log in to buy." });
    }

    const items = Array.isArray(req.body.items) ? req.body.items : [];
    if (items.length === 0 || items.length > 50) {
        return res.status(400).json({ mensaje: "Your cart is empty." });
    }

    const limpios = items.map(i => ({
        titulo: String(i.titulo || "").slice(0, 100),
        precio: Number(i.precio)
    }));
    if (limpios.some(i => !i.titulo || !(i.precio >= 0))) {
        return res.status(400).json({ mensaje: "Invalid cart data." });
    }

    const total = limpios.reduce((suma, i) => suma + i.precio, 0);
    const conexion = await db.getConnection();

    try {
        await conexion.beginTransaction();

        const [compra] = await conexion.query(
            "INSERT INTO compras (id_usuario, total) VALUES (?, ?)",
            [req.session.usuario.id, total]
        );

        const filas = limpios.map(i => [compra.insertId, i.titulo, i.precio]);
        await conexion.query(
            "INSERT INTO compra_items (id_compra, titulo, precio) VALUES ?",
            [filas]
        );

        await conexion.commit();
        res.json({ mensaje: "Purchase saved.", id: compra.insertId, total });
    } catch (error) {
        await conexion.rollback();
        console.error("Error al guardar la compra:", error.message);
        res.status(500).json({ mensaje: "Could not save the purchase." });
    } finally {
        conexion.release();
    }
});


app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
