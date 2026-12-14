/**
 * ============================================================================
 * SHERU BHAI: INDIAN BUSINESS EMPIRE — ADS CONFIGURATION FILE (ads.js)
 * ============================================================================
 * Edit this file directly in your GitHub repository to turn ads ON or OFF
 * without rebuilding the game!
 *
 * Supported Ad Networks:
 *   - Adsterra (320x50, 468x60, 300x250 banners, Direct Link, Popunder, Social Bar)
 *   - Monetag (Smartlink / Direct Link, In-Page Push, Vignette, Multitag)
 *   - Google AdSense (Auto Ads + ads.txt verification)
 *   - Any custom HTML / JavaScript banner ad code
 * ============================================================================
 */
window.SHERU_ADS_CONFIG = {
  // Master switch: set to false to pause all ads instantly
  enabled: true,

  // 1. GOOGLE ADSENSE (Optional)
  // Example: "ca-pub-1234567890123456" (also add your line to ads.txt)
  adsenseClient: "",

  // 2. DIRECT LINK / SMARTLINK (Adsterra or Monetag)
  // Paste your full https:// direct link URL below. Leave "" to disable.
  directLink: "https://asiafilm.org/4/a6ff6b23a16332272be8955bc00a498d",
  directLinkOnPlay: true,      // Open Direct Link when player taps START EMPIRE
  directLinkOnReward: true,    // Open Direct Link on "+5 LV BOOST" and "2x Collect"
  directLinkEveryMin: 5,       // Minimum minutes between automatic Direct Link opens

  // 3. STICKY BOTTOM BANNER — MOBILE (320x50)
  // Paste your Adsterra / AdSense 320x50 HTML/script banner code inside backticks (
  banner320x50: `<script>
  atOptions = {
    'key' : 'b4a232a62276006ae64e1e25fdec5db5',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/b4a232a62276006ae64e1e25fdec5db5"></script>`,

  // 4. STICKY BOTTOM BANNER — DESKTOP / TABLET (468x60)
  // Paste your Adsterra / AdSense 468x60 HTML/script banner code inside backticks (`...`)
  banner468x60: `<script>
  atOptions = {
    'key' : '04ecd5f57adbcdb4d832351740f76684',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/04ecd5f57adbcdb4d832351740f76684"></script>`,

  // 5. IN-MARKET SPONSORED CARD (300x250)
  // Shows smoothly inside the Sheru Market business list. Leave empty to hide.
  banner300x250: `<script>
  atOptions = {
    'key' : '8705d3f81160fa3a397d6df160c238da',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/8705d3f81160fa3a397d6df160c238da"></script>`,

  // 6. GLOBAL AD SCRIPTS (Optional: Adsterra Social Bar / Popunder / Monetag Tag)
  // Paste <script ...></script> tags inside backticks (`...`)
  globalHeadScripts: `<script data-cfasync="false" src="https://bauval.org/14/a64244b222dd5d1c34f83c365de0398c"></script>`,
};
