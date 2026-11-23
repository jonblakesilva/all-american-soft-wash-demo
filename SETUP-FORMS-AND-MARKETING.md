# Setup: Survey, Quiz, Link-in-Bio and Social Content

This guide sets up four extras that come with the template:

| Page or tool | Address | What it does |
| --- | --- | --- |
| Satisfaction survey | `/survey` | Asks customers how you did, then shows a big "Leave us a Google review" button to everyone |
| Service quiz | `/quiz` | A short "Find the right service" quiz, with booking and call buttons underneath |
| Link in bio | `/links` | A simple mobile page of buttons for your Instagram, Facebook, TikTok and Google profiles |
| Social content kit | `marketing/social-content/` | 30 everyday posts plus holidays, as a file you upload to your social planner |

The forms are not built into the site. You build each one in whatever form tool or CRM you already use (your CRM, HubSpot, Jotform, Typeform, Tally, Google Forms and so on), copy its embed code, and paste it into the site. That way the leads go wherever you already manage them.

**Need a CRM?** HighLevel handles contacts, forms, surveys, texting, missed-call text back, review requests, booking calendars and the social planner in one place, and its forms paste straight into this template. [Start HighLevel with an extended free trial](https://heyjonathanblake.com/go/highlevel). *(Affiliate link: the template's creator may earn a commission, at no extra cost to you.)*

## Part 1: Fill in your links

1. Open `src/config/business.ts`.
2. Set `bookingUrl` (your booking calendar), `reviewUrl` (your direct Google review link), and `storeUrl` (your store, or `""` to hide the button).
3. Fill in `socials` with the full address of each profile you have. Blank ones are hidden.
4. Run `npm run build` then `npm run check-placeholders`. It warns you if a sample link is still in place.

## Part 2: Connect each form

For each form, do these four steps:

1. In your form tool, build a form with the questions listed below.
2. Copy its embed code (look for "Embed", "Share" or "Website code"). An iframe or a script snippet both work.
3. Paste it between the backticks of the matching slot in `src/config/forms.ts`.
4. Run `npm run dev` and check the page.

Until a slot is filled, you will see a dashed setup box while developing. On the live site, visitors see a simple "Call us" button instead, never setup text.

### Survey: `surveyEmbed`, page `/survey`

Form name: **Satisfaction Survey**. Suggested questions and field names:

| Question | Type | Suggested field name |
| --- | --- | --- |
| First name | Short text, required | `first_name` |
| Email or phone (ask for at least one) | Email and phone | `email`, `phone` |
| How likely are you to recommend us? | Rating buttons 0 to 10, required | `satisfaction_score` |
| What went well? | Long text | `survey_went_well` |
| What could be better? | Long text | `survey_could_be_better` |
| Would you recommend us? | Choice: Yes, Maybe, No | `would_recommend` |
| You may share my feedback publicly | Checkbox | `feedback_share_ok` |
| Know someone who could use our help? (optional) | Name and phone | `referral_name`, `referral_phone` |

The "Leave us a Google review" button sits below the form on the page and shows to everyone, whatever their score. You do not need to add it to the form.

### Quiz: `quizEmbed`, page `/quiz`

Form name: **Service Quiz**. One question per screen with a progress bar works best (most form tools have a "multi-step" or "quiz" mode):

| Step | Question | Choices | Suggested field name |
| --- | --- | --- | --- |
| 1 | What do you need? | Your services, plus "Other" | `service_requested` |
| 2 | What type of property? | Home, Business, Rental | `property_type` |
| 3 | When do you need it? | ASAP, Within 2 weeks, Within a month, 1 to 3 months, Just researching | `project_timeline` |
| 4 | Budget range | Under $1,000, $1,000 to $5,000, $5,000 to $15,000, $15,000+, Not sure yet | `budget_range` |
| 5 | Address or zip code | Short text | `project_address` |
| 6 | Contact details | First name, last name, phone, email | `first_name`, `last_name`, `phone`, `email` |

On the last step, add an optional, unticked checkbox (`sms_consent`) with this wording:

> I agree to receive text messages from [your business name] about my request. Message and data rates may apply.

Do not add a "Reply STOP" line. Most CRMs and texting tools add opt-out wording on their own. If your tool does not, add what the law requires for your area.

After the quiz, the page already shows "Book a free estimate" and "Call" buttons, so you can keep your form's own thank-you message short.

### Link in bio contact box: `linksContactEmbed`, page `/links`

Form name: **Link in Bio Contact**. Keep it short:

| Question | Type | Suggested field name |
| --- | --- | --- |
| First name and last name | Short text, required | `first_name`, `last_name` |
| Phone | Phone, required | `phone` |
| Email | Email | `email` |
| Message | Long text | `message` |
| Text message consent (optional, unticked) | Checkbox, same wording as the quiz | `sms_consent` |

### If you use a CRM

Create a custom field for each suggested field name above (type: text, choice or checkbox as listed), and map each form question to it. Then point each form at the follow-up you want:

- **Satisfaction Survey**: your review or feedback follow-up, so low scores reach you quickly.
- **Service Quiz**: tag the contact as a new lead so your instant follow-up (text or call) starts right away.
- **Link in Bio Contact**: tag as a new lead as well.

If a choice value in your form matches a dropdown option in your CRM exactly, the CRM may copy it into that dropdown field. That is helpful when it is intended. For consent boxes, use values like "Consented" and "Declined" rather than Yes and No.

## Part 3: Test every form

1. Run `npm run dev` and open `/survey`, `/quiz` and `/links`.
2. Submit each form once with test details (use your own phone and email).
3. Confirm the test lead shows up in your form tool or CRM, with every answer in the right field.
4. Confirm the thank-you message works and that the "Leave us a Google review" button on `/survey` opens your real review page.
5. Delete your test leads.

## Part 4: Use the link-in-bio page

Set the link in your profile (the "website" or "link" box) to `https://your-domain.com/links` on:

- Instagram (Edit profile, Links)
- Facebook (Page, Edit page info, Website)
- TikTok (Edit profile, Website)
- Google Business Profile (Edit profile, Business information, Website, or add it as a link)

`/survey` and `/links` are hidden from search engines on purpose. `/quiz` is indexed so people can find it.

Handy extras: text or email `/survey` to customers after each job, and add `/quiz` to ads and social posts.

## Part 5: Make the social content calendar

1. Install [Python 3](https://www.python.org/downloads/) if you do not have it.
2. In a terminal, go into the `marketing/social-content` folder.
3. Run the one command shown in `marketing/social-content/README.md` with your own business name, city, trade, three main services, booking link, phone and a start date.
4. You get `<business>-social.csv` (the upload file, 30 everyday posts plus about 24 holidays and season starts, dates worked out automatically each year) and `<business>-photo-list.csv` (which photo goes with each post).
5. In your CRM's Social Planner, upload the CSV, pick your connected accounts and attach photos.
6. Review the calendar and approve it.
