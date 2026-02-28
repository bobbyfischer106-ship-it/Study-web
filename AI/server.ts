import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;
  const APP_URL = process.env.APP_URL || `http://localhost:${PORT}`;
  
  // Get API key from various possible environment variables
  const API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";

  if (!API_KEY) {
    console.warn("WARNING: GEMINI_API_KEY or GOOGLE_API_KEY not found in environment variables.");
  } else {
    console.log("Success: API Key found in environment variables.");
  }

  app.use(express.json());

  // Proxy Endpoint for Quiz Generation (Server-Side)
  app.post("/api/generate-quiz", async (req, res) => {
    try {
      if (!API_KEY) {
        return res.status(500).json({ error: "Server Error: API Key is missing on the server." });
      }

      const { prompt } = req.body;
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text;
      if (!text) throw new Error("No data returned from AI");
      
      res.json({ text });
    } catch (error: any) {
      console.error("Quiz Proxy Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate quiz" });
    }
  });

  // Google OAuth Routes
  app.get("/api/auth/google/url", (req, res) => {
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      return res.status(500).json({ error: "Google OAuth credentials not configured. Please add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your .env file." });
    }

    const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";
    const options = {
      redirect_uri: `${APP_URL}/auth/google/callback`,
      client_id: process.env.GOOGLE_CLIENT_ID,
      access_type: "offline",
      response_type: "code",
      prompt: "consent",
      scope: [
        "https://www.googleapis.com/auth/userinfo.profile",
        "https://www.googleapis.com/auth/userinfo.email",
      ].join(" "),
    };

    const qs = new URLSearchParams(options);
    res.json({ url: `${rootUrl}?${qs.toString()}` });
  });

  app.get("/auth/google/callback", async (req, res) => {
    const code = req.query.code as string;
    const redirect_uri = `${APP_URL}/auth/google/callback`;

    try {
      // Exchange code for tokens
      const tokenResponse = await axios.post("https://oauth2.googleapis.com/token", {
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri,
        grant_type: "authorization_code",
      });

      const { access_token } = tokenResponse.data;

      // Fetch user info
      const userResponse = await axios.get(
        `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${access_token}`
      );

      const userData = userResponse.data;

      // Send success message to parent window and close popup
      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ 
                  type: 'OAUTH_AUTH_SUCCESS', 
                  user: {
                    id: btoa("${userData.email}"),
                    email: "${userData.email}",
                    name: "${userData.name}",
                    provider: 'google'
                  }
                }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("Google Auth Error:", error.response?.data || error.message);
      res.status(500).send("Authentication failed");
    }
  });

  // Facebook OAuth Routes
  app.get("/api/auth/facebook/url", (req, res) => {
    if (!process.env.FACEBOOK_CLIENT_ID || !process.env.FACEBOOK_CLIENT_SECRET) {
      return res.status(500).json({ error: "Facebook OAuth credentials not configured. Please add FACEBOOK_CLIENT_ID and FACEBOOK_CLIENT_SECRET to your .env file." });
    }

    const rootUrl = "https://www.facebook.com/v12.0/dialog/oauth";
    const options = {
      client_id: process.env.FACEBOOK_CLIENT_ID,
      redirect_uri: `${APP_URL}/auth/facebook/callback`,
      scope: "email,public_profile",
      response_type: "code",
    };

    const qs = new URLSearchParams(options);
    res.json({ url: `${rootUrl}?${qs.toString()}` });
  });

  app.get("/auth/facebook/callback", async (req, res) => {
    const code = req.query.code as string;
    const redirect_uri = `${APP_URL}/auth/facebook/callback`;

    try {
      // Exchange code for tokens
      const tokenResponse = await axios.get("https://graph.facebook.com/v12.0/oauth/access_token", {
        params: {
          client_id: process.env.FACEBOOK_CLIENT_ID,
          client_secret: process.env.FACEBOOK_CLIENT_SECRET,
          redirect_uri,
          code,
        },
      });

      const { access_token } = tokenResponse.data;

      // Fetch user info
      const userResponse = await axios.get("https://graph.facebook.com/me", {
        params: {
          fields: "id,name,email",
          access_token,
        },
      });

      const userData = userResponse.data;

      // Send success message to parent window and close popup
      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ 
                  type: 'OAUTH_AUTH_SUCCESS', 
                  user: {
                    id: btoa("${userData.email || userData.id}"),
                    email: "${userData.email || ''}",
                    name: "${userData.name}",
                    provider: 'facebook'
                  }
                }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error: any) {
      console.error("Facebook Auth Error:", error.response?.data || error.message);
      res.status(500).send("Authentication failed");
    }
  });

  // API 404 handler - ensures API requests return JSON, not HTML
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      const indexPath = path.resolve("dist", "index.html");
      fs.readFile(indexPath, "utf8", (err, html) => {
        if (err) {
          console.error("Error reading index.html", err);
          return res.status(500).send("Internal Server Error");
        }

        // Inject environment variables safely
        const envScript = `
          <script>
            window.ENV = {
              GEMINI_API_KEY: "${process.env.GEMINI_API_KEY || ''}",
              GOOGLE_API_KEY: "${process.env.GOOGLE_API_KEY || ''}"
            };
          </script>
        `;

        // Insert before </head>
        const modifiedHtml = html.replace("</head>", `${envScript}</head>`);
        res.send(modifiedHtml);
      });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
