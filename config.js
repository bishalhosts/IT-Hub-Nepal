// ===== SETTINGS. Edit these two lines. They are used on every page. =====

// REPLACE WITH YOUR GOOGLE APPS SCRIPT URL (the Web App URL that ends in /exec). See README step 2.
const SCRIPT_URL = "REPLACE_WITH_YOUR_APPS_SCRIPT_URL";

// REPLACE WITH YOUR FACEBOOK PAGE URL, for example https://www.facebook.com/yourpage
// The big "Join IT-Hub Nepal" button on the home page, the Facebook links, and the message after signup all use it.
// Until you set it, the home button simply opens the Join page.
const FACEBOOK_URL = "REPLACE_WITH_YOUR_FACEBOOK_PAGE_URL";

// ===== Do not edit below this line =====
const hasFacebook = FACEBOOK_URL.startsWith("https://");
if (hasFacebook) {
  document.querySelectorAll("[data-facebook]").forEach((a) => {
    a.href = FACEBOOK_URL;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
}
