// Random quotes/news that will be displayed in the toast
const NEWS_ITEMS = [
  '🎉 "The only way to do great work is to love what you do." - Steve Jobs',
  '💡 "Innovation distinguishes between a leader and a follower." - Steve Jobs',
  '🚀 "Life is what happens when you\'re busy making other plans." - John Lennon',
  '⭐ "The future belongs to those who believe in the beauty of their dreams." - Eleanor Roosevelt',
  '🎯 "It is during our darkest moments that we must focus to see the light." - Aristotle',
  '💪 "The only impossible journey is the one you never begin." - Tony Robbins',
  '🌟 "What lies behind us and what lies before us are tiny matters compared to what lies within us." - Ralph Waldo Emerson',
  '🔥 "Success is not final, failure is not fatal: it is the courage to continue that counts." - Winston Churchill',
  '📱 "Your website is the most powerful sales tool you have." - Jason Fried',
  '🎁 "The customer\'s perception is your reality." - Kate Zabriskie',
];

export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    // Get a random quote/news
    const randomNews =
      NEWS_ITEMS[Math.floor(Math.random() * NEWS_ITEMS.length)];

    return res.status(200).json({
      news: randomNews,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in /api/news:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
