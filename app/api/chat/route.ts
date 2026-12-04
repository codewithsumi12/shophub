// The AI chat API route (POST /api/chat).
// If an OpenAI key is set in .env.local (OPENAI_API_KEY), the
// question is answered by GPT-4o-mini with the store catalog.
// Without a key, a simple built-in search answers from the
// catalog, so the assistant still works everywhere.

import { NextResponse } from "next/server";
import { products } from "../../../lib/products";

// words that point to a category or a type of product
const KEYWORDS: { words: string[]; category: string }[] = [
  { words: ["headphone", "earphone", "earbuds", "audio", "music", "speaker", "sound"], category: "Audio" },
  { words: ["watch", "fitness", "wearable", "running", "gym"], category: "Wearables" },
  { words: ["chair", "desk", "office", "stand", "laptop", "work"], category: "Office" },
  { words: ["keyboard", "webcam", "charger", "power bank", "accessories", "camera", "video call"], category: "Accessories" }
];

// find a budget like "under $100" or "below 200" in the message
function findBudget(text: string) {
  const match = text.match(/(under|below|less than|max|within)\s*\$?\s*(\d+)/);
  if (match) {
    return Number(match[2]);
  }
  return 0;
}

// simple answer from the catalog, used when there is no AI key
function answerFromCatalog(message: string) {
  const text = message.toLowerCase();
  const budget = findBudget(text);
  const wantsCheap = text.includes("cheap") || text.includes("budget") || text.includes("affordable");

  // step 1 - find products whose name matches the words typed
  let matches = products.filter((p) => {
    const name = p.name.toLowerCase();
    const words = text.split(/[^a-z0-9]+/);
    for (let i = 0; i < words.length; i++) {
      if (words[i].length > 3 && name.includes(words[i])) {
        return true;
      }
    }
    return false;
  });

  // step 2 - if no name matched, use the category keywords
  if (matches.length === 0) {
    for (let i = 0; i < KEYWORDS.length; i++) {
      for (let j = 0; j < KEYWORDS[i].words.length; j++) {
        if (text.includes(KEYWORDS[i].words[j])) {
          matches = products.filter((p) => p.category === KEYWORDS[i].category);
          break;
        }
      }
      if (matches.length > 0) break;
    }
  }

  // step 3 - apply the budget if the user gave one
  const beforeBudget = matches;
  if (budget > 0) {
    matches = matches.filter((p) => p.price <= budget);
  }

  // step 3b - if the exact product is above the budget, suggest
  // other products of the same category that fit the budget
  if (matches.length === 0 && budget > 0 && beforeBudget.length > 0) {
    const cats: string[] = [];
    for (let i = 0; i < beforeBudget.length; i++) {
      if (!cats.includes(beforeBudget[i].category)) {
        cats.push(beforeBudget[i].category);
      }
    }
    matches = products.filter(
      (p) => cats.includes(p.category) && p.price <= budget
    );
    if (matches.length > 0) {
      const sortedAlt = [...matches].sort((a, b) => b.rating - a.rating);
      let reply =
        "The exact product you asked for is above $" + budget + ", but here is a similar option in the same category:";
      for (let i = 0; i < sortedAlt.length; i++) {
        reply =
          reply +
          "\n\n• " + sortedAlt[i].name + " — $" + sortedAlt[i].price + " (★" + sortedAlt[i].rating + ", " + sortedAlt[i].category + ")";
      }
      reply = reply + "\n\nYou can see it on the Shop page and add it to your cart from there.";
      return reply;
    }
  }

  // step 4 - sort: cheapest first if they asked for cheap,
  // otherwise the best rated first
  const sorted = [...matches].sort((a, b) =>
    wantsCheap ? a.price - b.price : b.rating - a.rating
  );

  if (sorted.length === 0) {
    if (budget > 0) {
      return "Sorry, I could not find a product like that under $" + budget + ". The closest options are our Portable Charger 20,000mAh ($49) and Laptop Stand ($59). Try a higher budget or ask me about a category like Audio or Office.";
    }
    const top = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);
    let reply = "I can help you find products from our store. Our top rated products are:\n";
    for (let i = 0; i < top.length; i++) {
      reply = reply + "\n• " + top[i].name + " — $" + top[i].price + " (★" + top[i].rating + ")";
    }
    reply = reply + "\n\nTry asking: 'I need headphones under $100'.";
    return reply;
  }

  let reply = "Here is what I found for you:";
  const show = sorted.slice(0, 3);
  for (let i = 0; i < show.length; i++) {
    reply = reply + "\n\n• " + show[i].name + " — $" + show[i].price + " (★" + show[i].rating + ", " + show[i].category + ")";
  }
  reply = reply + "\n\nYou can see them on the Shop page and add them to your cart from there.";
  return reply;
}

// answer with OpenAI GPT-4o-mini when a key is available
async function answerWithOpenAI(message: string) {
  const catalog = products
    .map((p) => p.name + " - $" + p.price + " - " + p.category + " - rating " + p.rating)
    .join("\n");
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + process.env.OPENAI_API_KEY
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are the ShopHub shopping assistant. Recommend only products from this catalog and always mention the price:\n" + catalog
        },
        { role: "user", content: message }
      ]
    })
  });
  const data = await res.json();
  return data.choices[0].message.content as string;
}

export async function POST(request: Request) {
  const body = await request.json();
  const message = String(body.message || "");

  if (process.env.OPENAI_API_KEY) {
    try {
      const reply = await answerWithOpenAI(message);
      return NextResponse.json({ reply: reply });
    } catch (e) {
      // if the AI call fails, fall back to the catalog answer
      return NextResponse.json({ reply: answerFromCatalog(message) });
    }
  }

  return NextResponse.json({ reply: answerFromCatalog(message) });
}
