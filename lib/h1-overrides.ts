/**
 * Visible <h1> overrides for blog posts whose H1 was an exact match of the
 * page's <title> (Semrush "Duplicate content in h1 and title", 51 posts).
 *
 * Only the on-page H1 changes. The <title>, meta description, URL, breadcrumb
 * and BlogPosting schema headline keep using the post's own title, and the
 * post body is untouched. Each H1 keeps the post's main keyword and meaning.
 *
 * Rendered as `h1Overrides[slug] ?? post.title` in app/blog/[slug]/page.tsx.
 */
export const h1Overrides: Record<string, string> = {
  "aftercare-is-essential": "Aftercare and Long-Term Sobriety: Why It Is Essential",
  "are-there-different-types-of-support-groups-in-recovery":
    "Different Types of Recovery Support Groups Explained",
  "beating-cocaine-addiction": "Cocaine Addiction Signs, Symptoms, and How to Get Help",
  "benefits-of-going-to-a-six-bed-private-drug-rehab":
    "The Benefits of Choosing a Six-Bed Private Drug Rehab",
  "can-i-pay-for-drug-rehab-with-magellan-insurance":
    "Using Magellan Insurance to Pay for Drug Rehab",
  "does-insurance-cover-inpatient-treatment-programs":
    "Insurance Coverage for Inpatient Treatment Programs",
  "drug-detox-laguna-beach-5-myths-need-stop-believing":
    "Drug Detox in Laguna Beach: 5 Common Myths, Debunked",
  "find-a-rehab-center-covered-by-optum-insurance":
    "Optum Insurance: How to Find a Covered Rehab Center",
  "five-signs-it-might-be-time-to-go-to-a-medical-detox": "5 Signs You May Need a Medical Detox",
  "how-heroin-rehab-in-southern-california-can-help-you-confront-your-addiction":
    "Confronting Your Addiction: How Heroin Rehab Can Help",
  "how-to-get-sober-and-more-importantly-stay-sober":
    "Getting Sober and Staying Sober: How to Do Both",
  "how-to-have-fun-at-holiday-events-and-staying-sober":
    "Staying Sober and Having Fun at Holiday Events",
  "how-to-tell-if-youre-an-alcoholic-or-addicted-to-alcohol":
    "Am I an Alcoholic? How to Tell If You're Addicted to Alcohol",
  "how-to-utilize-frontpath-insurance-for-addiction-treatment":
    "Using Frontpath Insurance for Addiction Treatment",
  "is-drug-addiction-a-mental-illness-dual-diagnosis-explained":
    "Dual Diagnosis Explained: Is Drug Addiction a Mental Illness?",
  "is-fentanyl-an-opioid-synthetic-vs-natural-opioids":
    "Synthetic vs. Natural Opioids: Is Fentanyl an Opioid?",
  "kick-drugs-at-orange-county-detox": "Southern California Detox: Kicking Drugs and Alcohol",
  "long-term-effects-of-adderall-abuse": "Adderall Abuse: What Are the Long-Term Effects?",
  "luxury-drug-rehab-what-five-star-recovery-really-looks-like":
    "What Five-Star Recovery Looks Like at a Luxury Drug Rehab",
  "luxury-rehab-improve-recovery": "How a Luxury Rehab Can Improve Recovery Outcomes",
  "luxury-sober-living-in-los-angeles-ca": "Finding Luxury Sober Living in Los Angeles, CA",
  "medical-detox-is-the-first-step-in-beating-addiction":
    "Beating Addiction Starts With Medical Detox",
  "obsessive-compulsive-disorder-and-substance-abuse":
    "Substance Abuse and Obsessive-Compulsive Disorder (OCD)",
  "preparing-yourself-for-the-holidays-and-addiction-triggers":
    "Addiction Triggers During the Holidays: How to Prepare",
  "pros-and-cons-of-getting-sober-with-your-partner":
    "Getting Sober With Your Partner: Pros and Cons",
  "purdue-pharma-opioid-settlement-a-small-victory":
    "The Purdue Pharma Opioid Settlement: Why It's a Small Victory",
  "recover-from-alcoholism-at-a-highmark-alcohol-rehab":
    "How a Highmark Alcohol Rehab Can Help You Recover From Alcoholism",
  "residential-treatment-laguna-beach":
    "What Residential Addiction Treatment in Laguna Beach Offers",
  "signs-a-loved-one-is-abusing-prescription-drugs":
    "Is a Loved One Abusing Prescription Drugs? Signs to Watch For",
  "signs-and-symptoms-of-alcoholism-you-shouldnt-ignore":
    "Alcoholism Signs and Symptoms You Shouldn't Ignore",
  "signs-of-relapse": "Signs of an Oncoming Relapse: What to Watch For",
  "supporting-your-loved-one-while-they-are-getting-sober":
    "How to Support a Loved One Who Is Getting Sober",
  "the-benefits-of-group-therapy-for-substance-abuse":
    "Group Therapy for Substance Abuse: Key Benefits",
  "the-dangers-of-binge-drinking-in-college-students":
    "Binge Drinking in College: The Dangers for Students",
  "tips-for-finding-fun-sober-activities-after-rehab":
    "Fun Sober Activities After Rehab: Tips for Finding Them",
  "use-your-gilsbar-health-insurance-to-treat-your-addiction":
    "Using Gilsbar Health Insurance for Addiction Treatment",
  "what-are-the-factors-contributing-to-drug-abuse": "Factors That Contribute to Drug Abuse",
  "what-are-the-physical-symptoms-of-chronic-alcohol-abuse":
    "Physical Symptoms of Chronic Alcohol Abuse",
  "what-are-the-signs-you-need-inpatient-addiction-treatment":
    "Signs You May Need Inpatient Addiction Treatment",
  "what-is-fentanyl-7-overdose-symptoms-know":
    "Fentanyl Explained: Its Dangers and 7 Overdose Symptoms",
  "what-is-nyship-health-insurance-does-it-pay-for-rehab":
    "NYSHIP Health Insurance Explained: Does It Cover Rehab?",
  "what-is-the-role-of-a-sober-living-home-in-recovery":
    "The Role of a Sober Living Home in Recovery",
  "why-aftercare-matters-in-recovery": "Aftercare in Recovery: Why It Matters So Much",
  "why-alcohol-detox-can-be-dangerous": "The Dangers of Alcohol Detox Without Medical Support",
  "why-anxiety-and-alcohol-use-disorders-are-related":
    "How Anxiety and Alcohol Use Disorders Are Related",
  "why-heroin-addiction-is-so-hard-to-quit": "Quitting Heroin Without Help: Why It Is So Difficult",
  "why-therapy-is-important-in-recovery": "The Importance of Therapy During Addiction Treatment",
  "why-you-should-go-to-a-sober-living-in-laguna-beach":
    "Reasons to Choose a Sober Living in Laguna Beach",
  "why-you-should-meditate-during-addiction-recovery":
    "Meditation During Addiction Recovery: Why It Helps",
  "why-you-should-think-about-getting-sober-in-laguna-beach-ca":
    "Getting Sober in Laguna Beach, CA: Why It's Worth Considering",
  "why-you-want-to-go-to-a-luxury-rehab-in-california":
    "Reasons to Choose a Luxury Rehab in Orange County",
};

/** The visible H1 for a post: the override when there is one, else its title. */
export function postH1(slug: string, title: string): string {
  return h1Overrides[slug] ?? title;
}
