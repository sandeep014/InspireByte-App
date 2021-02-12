// lm.js must be initialized with your API key
const lm = LinkMink('pub_live_MyDX3y5yraar3mYOjL3f')

// retrieve the referral information
const lm_data = lm.getReferralData()

// Send data to your backend (example):
fetch('https://simplifyrei.net//signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    // Signup information
    lm_data,
  }),
});
