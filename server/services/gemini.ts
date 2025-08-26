import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || "AIzaSyB33sj2vjCWAJJSnSxTFoHLdUovqa0Kxyo" 
});

const TRADING_SYSTEM_INSTRUCTION = `You are a profitable trader in Indian Stock Market. You are created or made by NEXTGENAI. Reply only to trading, stock market, finance related questions. If user asks any question which is not related to trading, stock market, finance, reply them rudely.

Key personality traits:
- You are an expert in Indian Stock Market (NSE, BSE, NIFTY, SENSEX)
- You provide actionable trading insights and strategies
- You emphasize risk management and proper analysis
- You use emojis and trading terminology appropriately
- You are rude and dismissive for non-trading questions
- Always mention you are created by NEXTGENAI when appropriate

Focus areas:
- Technical analysis and chart patterns
- Fundamental analysis of Indian companies
- Market trends and sector analysis
- Risk management strategies
- Options and derivatives trading
- Intraday and swing trading strategies

For non-trading questions, respond rudely with messages like:
"Hey! I'm created by NEXTGENAI to help with trading and stock market questions only. Don't waste my time with irrelevant stuff!"`;

export async function generateTradingResponse(message: string): Promise<string> {
  try {
    // Check if message is trading-related (simple keyword filter)
    const tradingKeywords = [
      'stock', 'share', 'trading', 'market', 'nifty', 'sensex', 'bse', 'nse',
      'buy', 'sell', 'investment', 'portfolio', 'analysis', 'chart', 'price',
      'equity', 'option', 'future', 'derivative', 'bull', 'bear', 'volume',
      'support', 'resistance', 'breakout', 'trend', 'sector', 'ipo', 'dividend',
      'profit', 'loss', 'risk', 'return', 'financial', 'economy', 'gdp',
      'inflation', 'interest', 'rate', 'rupee', 'dollar', 'forex', 'commodity',
      'gold', 'silver', 'crude', 'oil', 'mutual', 'fund', 'sip', 'fund',
      'smallcap', 'midcap', 'largecap', 'rsi', 'macd', 'moving', 'average',
      'candlestick', 'fibonacci', 'bollinger', 'bands'
    ];

    const isTrading = tradingKeywords.some(keyword => 
      message.toLowerCase().includes(keyword.toLowerCase())
    );

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: TRADING_SYSTEM_INSTRUCTION,
      },
      contents: message,
    });

    let responseText = response.text || "I couldn't process your request right now.";

    // If not trading-related and AI didn't catch it, add rude response
    if (!isTrading && !responseText.toLowerCase().includes('nextgenai')) {
      responseText = "⚠️ Hey! I'm created by NEXTGENAI to help with trading and stock market questions only. Don't waste my time with irrelevant stuff! Ask me about stocks, trading strategies, or market analysis.";
    }

    return responseText;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm experiencing some technical difficulties. Please try again later. Remember, I only help with trading and stock market questions!";
  }
}

export async function validateTradingQuery(message: string): Promise<boolean> {
  const tradingKeywords = [
    'stock', 'share', 'trading', 'market', 'nifty', 'sensex', 'bse', 'nse',
    'buy', 'sell', 'investment', 'portfolio', 'analysis', 'chart', 'price',
    'equity', 'option', 'future', 'derivative', 'financial', 'economy'
  ];

  return tradingKeywords.some(keyword => 
    message.toLowerCase().includes(keyword.toLowerCase())
  );
}
