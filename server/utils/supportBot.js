export const WELCOME_MESSAGE =
  "Hi! I'm the Animal-Hub Support Bot 🐾. Ask me anything about login & OTP, selling animals/products, photo uploads, orders, safety, or contacting our team.";

export function generateSupportBotReply(userText) {
  const text = String(userText || '').toLowerCase();

  if (/\b(hi|hello|hey|namaste|hii|hola)\b/.test(text)) {
    return "Hello! Welcome to Animal-Hub Support. How can I help you today? You can ask about OTP/login, selling & photos, orders, safety, or human email support.";
  }

  if (/(otp|verification|verify|code|mail nahi|email nahi)/.test(text)) {
    return 'For email OTP issues:\n1. Check your Spam / Junk folder for "Your Animal-Hub verification code".\n2. Confirm your email address has no typos.\n3. Wait for the 60-second cooldown and click Resend OTP.\nStill stuck? Send us an email on /help (animalhub.200211@gmail.com).';
  }

  if (/(forgot|reset|password|pass|login|signin|sign in)/.test(text)) {
    return 'To reset your password, go to Log out → click "Forgot password?" on /login → enter your email to receive a 6-digit reset OTP → set a new password (8+ characters). You can also change it anytime under Profile → Privacy & security.';
  }

  if (/(google|oauth|gmail login)/.test(text)) {
    return 'Click "Continue with Google" on the login page to sign in with your Google account. Your profile is linked and saved in MongoDB automatically, and you stay signed in across refreshes.';
  }

  if (/(sell|listing|post|publish|bechna|upload|photo|image|pic)/.test(text)) {
    return 'To post a listing: tap Sell (/sell/animal or /sell/product), fill in details and price, and upload up to 4 photos (JPG, PNG, WebP, or GIF, max 5 MB each — stored securely in MongoDB GridFS). Edit, pause, mark as sold, or delete anytime from My Listings.';
  }

  if (/(edit|pause|delete|remove|sold)/.test(text)) {
    return 'Open My Listings (/my-listings) from the menu or Profile. Each listing has Edit, Pause / Resume, Mark as sold, and Delete buttons.';
  }

  if (/(order|buy|purchase|checkout|delivery|pickup|track|cancel|refund)/.test(text)) {
    return 'Track active and past orders under Orders (/orders). Buyers can message the seller or cancel an active order. Sellers (in Seller Mode) can mark orders Accepted, Ready for pickup, or Completed. For payment/refund disputes, email us from /help with your Order ID.';
  }

  if (/(payment|upi|cash|card|pay|money|price)/.test(text)) {
    return 'Animal-Hub supports Pickup and Local Delivery (+₹350) with UPI, Cash on delivery, or Card / NetBanking options at checkout. Always inspect animals and health records before completing payment.';
  }

  if (/(fraud|scam|fake|cheat|report|block|unsafe|vet|health)/.test(text)) {
    return 'Stay safe: meet sellers in daylight, verify vaccination/health records, and look for the green Verified badge. To report a suspicious seller, click the Report button inside your buyer-seller chat in Messages or choose "Report Fraud / Safety" on the /help email form.';
  }

  if (/(location|city|area|nearby|address)/.test(text)) {
    return 'Update your primary city anytime under Profile → Location (/profile/location). On Explore (/search), choose the Nearby chip to filter listings close to you.';
  }

  if (/(human|agent|team|email|contact|support|call|talk|owner)/.test(text)) {
    return 'You can reach our human support team directly at animalhub.200211@gmail.com (daily, 9:00 AM – 8:00 PM IST) using the Contact Support email form on /help — select your topic and optional Order ID so we can reply quickly!';
  }

  if (/(thank|thanks|thx|shukriya|dhanyavad|bye|ok|okay|done)/.test(text)) {
    return "You're welcome! Happy to help anytime. Wishing you safe and trusted trading on Animal-Hub 🐾.";
  }

  return "Thanks for reaching out! I can help with: OTP & Login, Password Reset, Selling & Photo Uploads, Orders/Delivery, Payments, Reporting Fraud, or Location settings. For anything else, please use the Contact Support email form on /help (animalhub.200211@gmail.com) and our team will reply to you.";
}
