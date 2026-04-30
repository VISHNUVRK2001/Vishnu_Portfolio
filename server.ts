import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Inquiry Emails
  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    
    // Log the inquiry for now
    console.log(`--- NEW INQUIRY ---`);
    console.log(`To: vishnuradhakrishnan2001@gmail.com`);
    console.log(`From: ${name} (${email})`);
    console.log(`Message: ${message}`);
    console.log(`-------------------`);

    // In a real production environment, you would integrate Nodemailer here:
    /*
    const transporter = nodemailer.createTransport({...});
    await transporter.sendMail({
      from: email,
      to: 'vishnuradhakrishnan2001@gmail.com',
      subject: `Portfolio Inquiry from ${name}`,
      text: message
    });
    */

    return res.json({ success: true, message: "Message simulated sent successfully to Vishnu." });
  });

  // Vite integration for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
