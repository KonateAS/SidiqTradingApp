import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API route to fetch market news without any Gemini or external API dependencies
  app.get("/api/market-news", async (req, res) => {
    return res.json({
      success: true,
      source: "local-intelligence-system",
      news: getFallbackNews()
    });
  });

  // Auxiliary function to generate premium stable trading news
  function getFallbackNews() {
    return [
      {
        id: "fall-1",
        title: "Bitcoin consolide fermement au-dessus des 94,000$ malgré une timide prise de profit",
        category: "Bitcoin",
        source: "Cointelegraph",
        time: "Il y a 5 min",
        sentiment: "bullish",
        url: "https://coinmarketcap.com"
      },
      {
        id: "fall-2",
        title: "Les ETF Ethereum au comptant enregistrent de nouveaux flux entrants institutionnels",
        category: "Altcoins",
        source: "JournalDuCoin",
        time: "Il y a 18 min",
        sentiment: "bullish",
        url: "https://etherscan.io"
      },
      {
        id: "fall-3",
        title: "La SEC américaine commence à étudier de nouvelles propositions réglementaires d'innovation",
        category: "Régulation",
        source: "Bloomberg",
        time: "Il y a 45 min",
        sentiment: "neutral",
        url: "https://bloomberg.com"
      },
      {
        id: "fall-4",
        title: "Le volume quotidien de transactions sur la blockchain Solana redevient parabolique",
        category: "Solana",
        source: "DeFiLlama",
        time: "Il y a 1h",
        sentiment: "bullish",
        url: "https://solana.com"
      },
      {
        id: "fall-5",
        title: "Incertitude macro-économique accrue : les rendements obligataires mondiaux se stabilisent",
        category: "Macro",
        source: "Financial Times",
        time: "Il y a 2h",
        sentiment: "neutral",
        url: "https://reuters.com"
      }
    ];
  }

  // Vite middleware integrated for development or production serve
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
