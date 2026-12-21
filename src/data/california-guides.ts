export const CALIFORNIA_GUIDES = [
  {
    slug: 'torrance',
    kind: 'city',
    shortTitle: 'Torrance',
    nearby: 'Redondo Beach, Hermosa Beach, Manhattan Beach, Gardena, Lawndale, Lomita, Palos Verdes Estates, Rancho Palos Verdes, Rolling Hills and Rolling Hills Estates',
    title: 'Torrance traffic school and South Bay tickets',
    description: 'Check the courthouse on a Torrance, Redondo Beach or Gardena ticket, find the LA court’s traffic school option and separate parking fines from course fees.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'long-beach',
    kind: 'city',
    shortTitle: 'Long Beach',
    nearby: 'Signal Hill, San Pedro, Wilmington, Harbor City and Catalina Island',
    title: 'Long Beach traffic school and Harbor Area tickets',
    description: 'Find the Long Beach courthouse, check a Signal Hill or San Pedro ticket and confirm that Los Angeles Superior Court received your traffic school completion.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'inglewood',
    kind: 'city',
    shortTitle: 'Inglewood',
    nearby: 'Hawthorne, El Segundo and Lennox',
    title: 'Inglewood traffic school for Hawthorne and El Segundo drivers',
    description: 'Check your Inglewood courthouse notice, find traffic school instructions for Hawthorne and El Segundo tickets and see how to request more time.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'compton',
    kind: 'city',
    shortTitle: 'Compton',
    nearby: 'Carson, Lynwood and Paramount',
    title: 'Compton traffic school for Carson, Lynwood and Paramount tickets',
    description: 'Match your notice to Compton Courthouse, look up your LA County ticket and check the court total before buying an online course.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'bellflower',
    kind: 'city',
    shortTitle: 'Bellflower',
    nearby: 'Lakewood, Cerritos, Artesia, Hawaiian Gardens and Norwalk',
    title: 'Bellflower traffic school for Lakewood and Cerritos tickets',
    description: 'Check the Flower Street courthouse address, compare Bellflower and Downey notices and find recorded traffic information for a Los Angeles County ticket.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'westminster',
    kind: 'city',
    shortTitle: 'Westminster',
    nearby: 'Seal Beach, Huntington Beach, Los Alamitos, Cypress and Garden Grove',
    title: 'Westminster traffic school for West Justice Center tickets',
    description: 'Find the Orange County traffic school request for a West Justice Center ticket, locate your OC Pay number and check your completion deadline.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'los-angeles-county',
    kind: 'county',
    shortTitle: 'Los Angeles County',
    title: 'Los Angeles County traffic school',
    description:
      'See how to request traffic school in Los Angeles County, separate the court fee from tuition and check whether the court received your completion.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'orange-county',
    kind: 'county',
    shortTitle: 'Orange County',
    title: 'Orange County traffic school',
    description:
      'Find your OC Pay number, use My Court Portal to request traffic school and learn how to ask for more time to finish an Orange County course.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'san-diego-county',
    kind: 'county',
    shortTitle: 'San Diego County',
    title: 'San Diego County traffic school',
    description:
      'Match your filing location to a San Diego court code, check the completion window and find out who needs to submit proof after class.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'cost',
    kind: 'article',
    shortTitle: 'What it costs',
    title: 'How much does traffic school cost in California?',
    description:
      'Add up your ticket, the court’s traffic school fee and course tuition. See a Los Angeles example and learn which charges to check before paying.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'eligibility',
    kind: 'article',
    shortTitle: 'Checking eligibility',
    title: 'Can I take traffic school in California?',
    description:
      'Check your court notice, license, vehicle and ticket history. Learn when to contact the traffic clerk before paying for a California course.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'check-completion',
    kind: 'article',
    shortTitle: 'Checking court receipt',
    title: 'Did the court receive my traffic school completion?',
    description:
      'Check your California traffic school record with the court. Learn what to ask the school if your course is finished but your case still looks open.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: '18-month-rule',
    kind: 'article',
    shortTitle: 'The 18-month rule',
    title: 'California’s 18-month traffic school rule',
    description:
      'Learn which two ticket dates count under California’s 18-month rule and what to check if you signed up for traffic school on an earlier ticket.',
    lastReviewed: '2026-12-21',
  },
  {
    slug: 'deadline',
    kind: 'article',
    shortTitle: 'Deadlines and extensions',
    title: 'What if my California traffic school deadline is close?',
    description:
      'Check which deadline is approaching, compare county extension instructions and find the court to contact if time is short or the date has passed.',
    lastReviewed: '2026-12-21',
  },
] as const

type GuideSlug = (typeof CALIFORNIA_GUIDES)[number]['slug']

interface OfficialLink {
  label: string
  href: string
}

interface GuideSection {
  heading: string
  text: string
  points?: string[]
  table?: {
    headings: [string, string]
    rows: [string, string][]
  }
  sources?: OfficialLink[]
}

interface CaliforniaGuideContent {
  answer: string
  primaryLink: OfficialLink
  sections: GuideSection[]
  related: GuideSlug[]
}

const statewide = {
  label: 'California Courts traffic school guide',
  href: 'https://selfhelp.courts.ca.gov/traffic/traffic-school',
}
const findCourt = {
  label: 'Find your county’s traffic court',
  href: 'https://courts.ca.gov/find-your-court',
}
const eligibilityRule = {
  label: 'California Rule of Court 4.104',
  href: 'https://courts.ca.gov/cms/rules/index/four/rule4_104',
}
const schoolList = {
  label: 'Check a school on the DMV list',
  href: 'https://www.dmv.ca.gov/portal/vehicle-industry-services/occupational-licensing/occupational-license-lookup/traffic-school-list/',
}
const losAngeles = {
  label: 'Los Angeles court instructions',
  href: 'https://www.lacourt.org/division/traffic/TR0042.aspx',
}
const losAngelesExtension = {
  label: 'Los Angeles extension instructions',
  href: 'https://www.lacourt.org/division/traffic/TR0043.aspx',
}
const orangeCounty = {
  label: 'Orange County court instructions',
  href: 'https://www.occourts.org/divisions/traffic/traffic-school',
}
const orangeCountyPortal = {
  label: 'Orange County’s My Court Portal',
  href: 'https://www.occourts.org/divisions/traffic/my-court-portal-traffic-and-criminal',
}
const sanDiego = {
  label: 'San Diego court instructions',
  href: 'https://www.sdcourt.ca.gov/sdcourt/traffic3/trafficschool',
}
const sanDiegoLocations = {
  label: 'San Diego traffic office contacts',
  href: 'https://www.sdcourt.ca.gov/sdcourt/traffic3/trafficlocations',
}

export const CALIFORNIA_GUIDE_CONTENT: Record<GuideSlug, CaliforniaGuideContent> = {
  compton: {
    answer: 'If your notice lists Compton Courthouse, start with Los Angeles Superior Court. Use the ticket number or driver’s license lookup to see whether traffic school is available for your case.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'A Carson ticket with a Compton address',
        text: 'The county directory includes Carson, Lynwood and Paramount in the Compton district. Look for 200 W. Compton Boulevard, Compton, CA 90220 on your notice. If it names a different location, follow that assignment even if Compton is closer.',
        sources: [{ label: 'Compton courthouse directory', href: 'https://locator.lacounty.gov/lac/Location/3176538/los-angeles-county-superior-court---south-central-district---compton' }],
      },
      {
        heading: 'What does the amount on the notice cover?',
        text: 'Compare the court’s traffic school total with the amount for paying the ticket alone. Check whether the processing fee is already included. Budget separately for a licensed school and save both receipts.',
        points: ['If the traffic school option is missing, ask the court about eligibility before enrolling.', 'Once approved, write down the last day to finish and confirm how the school reports completion.'],
        sources: [schoolList, statewide],
      },
    ],
    related: ['los-angeles-county', 'cost', 'torrance', 'long-beach'],
  },
  bellflower: {
    answer: 'For a Lakewood or Cerritos ticket, check the courthouse printed on your citation. If it names Bellflower, the county lists recorded traffic information at (562) 804-8024.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'Bellflower or Downey?',
        text: 'The Bellflower directory includes Artesia, Lakewood, Hawaiian Gardens and Cerritos. Norwalk appears in both courthouse directories, so use the address on the notice to identify the right office.',
        table: { headings: ['Court', 'Address'], rows: [
          ['Bellflower', '10025 E. Flower Street, Bellflower, CA 90706'],
          ['Downey', '7500 E. Imperial Highway, Downey, CA 90242'],
        ] },
        sources: [
          { label: 'Bellflower court and phone numbers', href: 'https://locator.lacounty.gov/lac/Location/3176783/los-angeles-county-superior-court---southeast-district---bellflower-courthouse' },
          { label: 'Downey court directory', href: 'https://locator.lacounty.gov/lac/Location/3176536/los-angeles-county-superior-court---southeast-district---downey' },
        ],
      },
      {
        heading: 'What to ask before the response date',
        text: 'Have your citation handy and ask the traffic clerk whether you can request traffic school, what the court charges and when the course must be complete. If you have already enrolled and need more time, check your case for an extension before the deadline.',
        sources: [losAngelesExtension],
      },
    ],
    related: ['los-angeles-county', 'long-beach', 'deadline'],
  },
  westminster: {
    answer: 'A Seal Beach ticket can list the Stephen K. Tamura West Justice Center in Westminster. If your notice names this court, use Orange County’s My Court Portal, even if you live in Long Beach.',
    primaryLink: orangeCountyPortal,
    sections: [
      {
        heading: 'Check your West Justice Center notice',
        text: 'The court is at 8141 13th Street, Westminster, CA 92683. It handles traffic cases and lists communities including Huntington Beach, Seal Beach, Cypress, Los Alamitos and Garden Grove. The court lists (657) 622-5900 for the location.',
        sources: [{ label: 'West Justice Center details and directions', href: 'https://www.occourts.org/location/stephen-k-tamura-west-justice-center' }],
      },
      {
        heading: 'Find the two numbers for your request',
        text: 'On the front of the Violation Information Notice, look to the right of your citation number for the OC Pay number. Have both ready when you open My Court Portal.',
        points: ['Check that the court offers traffic school for your case and save its confirmation.', 'If you need extra time to finish, request a course completion extension. A later payment date alone does not tell you when the class is due.'],
        sources: [orangeCounty],
      },
    ],
    related: ['orange-county', 'long-beach', 'deadline'],
  },
  torrance: {
    answer: 'Look for the court name on your ticket first. If it says Torrance Courthouse, use the Los Angeles Superior Court traffic school page to look up your case and check whether you can enroll.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'Which South Bay court is on the notice?',
        text: 'Torrance Courthouse is at 825 Maple Avenue, Torrance, CA 90503. The county directory specifies the part of Torrance west of Western Avenue. Even within Torrance, check your assigned location before making a trip.',
        points: [
          'The directory also lists Redondo Beach, Hermosa Beach and Manhattan Beach.',
          'Other listed communities include Gardena, Lawndale, Lomita, Palos Verdes Estates, Rancho Palos Verdes, Rolling Hills and Rolling Hills Estates.',
        ],
        sources: [{ label: 'County directory for Torrance Courthouse', href: 'https://locator.lacounty.gov/lac/Location/3176785/los-angeles-county-superior-court---southwest-district---torrance-courthouse' }],
      },
      {
        heading: 'Was it a City of Torrance parking ticket?',
        text: 'For a city parking citation, follow the parking instructions on the ticket. The city has a separate lookup using the citation or license plate number. You can skip the course search for that citation.',
        sources: [{ label: 'City of Torrance parking tickets', href: 'https://www.torranceca.gov/How-Do-I/Pay/Parking-Tickets' }],
      },
      {
        heading: 'Compare the full price before enrolling',
        text: 'For a moving violation, check your traffic school option with the court. Save the approved deadline and the court payment receipt. When comparing online schools, add tuition and required extras to that court total only once.',
        sources: [schoolList, statewide],
      },
    ],
    related: ['los-angeles-county', 'cost', 'eligibility', 'inglewood', 'compton'],
  },
  'long-beach': {
    answer: 'If your ticket names Long Beach Courthouse, check the case with Los Angeles Superior Court. You can start online with your ticket number or driver’s license number.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'Match the Magnolia Avenue location',
        text: 'The county lists Long Beach Courthouse at 275 Magnolia Avenue, Long Beach, CA 90802. Its district includes Signal Hill, San Pedro, Wilmington, Harbor City and Catalina Island. Check the location printed on your notice before heading downtown.',
        sources: [{ label: 'County directory for Long Beach Courthouse', href: 'https://locator.lacounty.gov/lac/Location/3176789/los-angeles-county-superior-court---south-district---long-beach-courthouse' }],
      },
      {
        heading: 'Live in Long Beach but have an Orange County ticket?',
        text: 'Use the county handling the citation. If your notice says Orange County Superior Court, follow its OC Pay instructions. For a Los Angeles case, use the LA court lookup and save the completion deadline when the court approves your request.',
        sources: [orangeCountyPortal, losAngeles],
      },
      {
        heading: 'Confirm your course reached the court',
        text: 'Keep your school receipt and completion date. LA Superior Court recommends checking the ticket online at least a week after you finish. If your deadline is closer or the record is missing, contact the school and court promptly.',
        sources: [losAngeles],
      },
    ],
    related: ['los-angeles-county', 'orange-county', 'check-completion', 'torrance', 'bellflower', 'westminster'],
  },
  inglewood: {
    answer: 'For an Inglewood Courthouse traffic ticket, open the Los Angeles Superior Court instructions and check your case before paying a school. Keep the response date on your notice handy.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'Check the Regent Street address',
        text: 'The county lists Inglewood Courthouse at 1 Regent Street, Inglewood, CA 90301. The district also covers Hawthorne, El Segundo and Lennox. If you live in one of those cities but your notice names another court, follow that notice.',
        sources: [{ label: 'County directory for Inglewood Courthouse', href: 'https://locator.lacounty.gov/lac/Location/3176787/los-angeles-county-superior-court---southwest-district---torrance' }],
      },
      {
        heading: 'Which date is coming up?',
        text: 'If you still need to respond to the ticket, ask the court about traffic school before the response date. If the court has already approved traffic school, look for the separate course completion date in your confirmation.',
        sources: [statewide],
      },
      {
        heading: 'Request more time on an LA case',
        text: 'Use the court’s extension lookup to see which options your case offers. Check that the extension applies to completing traffic school. Keep the original deadline on your calendar until the court confirms a new one.',
        sources: [losAngelesExtension],
      },
    ],
    related: ['los-angeles-county', 'deadline', 'eligibility', 'torrance'],
  },
  'los-angeles-county': {
    answer:
      'Los Angeles Superior Court lists a $64 processing fee and 64 days to finish traffic school. The fee goes to the court. Your school charges tuition separately. Check your notice for the exact amount and due date.',
    primaryLink: losAngeles,
    sections: [
      {
        heading: 'Start with your ticket',
        text:
          'Check that Los Angeles Superior Court handles your case. Its traffic school page lets you look up the ticket by ticket number or driver’s license number. If the option is missing, ask the clerk about your case before you buy a course.',
        points: [
          'Check that the court offers traffic school for your violation. Review your license status and any prior traffic school election with the court.',
          'If you choose traffic school, request it through the court. You can also ask by phone, mail, at the clerk’s window or during arraignment.',
          'Save the court’s confirmation and put the completion date on your calendar.',
        ],
        sources: [eligibilityRule],
      },
      {
        heading: 'Budget for the court and the course',
        text:
          'The court lists a nonrefundable $64 fee in addition to the ticket amount, sometimes called bail. Check whether the payment total on your screen already includes that fee before adding it again. Then compare the final price from each school.',
        sources: [losAngeles, schoolList],
      },
      {
        heading: 'Leave time to check the court record',
        text:
          'The school sends the completion record to the DMV electronically. The court retrieves it from the DMV. Los Angeles recommends looking up your ticket at least a week after finishing to check receipt. If your deadline is closer, contact the school and the court right away.',
      },
      {
        heading: 'Need more time?',
        text:
          'Los Angeles lets eligible drivers request one 60-day extension for completion. Look up your ticket through the extension page. If the option is missing, ask the traffic clerk what is available. Keep your original deadline until the court confirms another date.',
        sources: [losAngelesExtension],
      },
    ],
    related: ['torrance', 'long-beach', 'inglewood', 'cost', 'deadline', 'check-completion'],
  },
  'orange-county': {
    answer:
      'Have your citation number and OC Pay number ready for Orange County’s online traffic school request. Both appear on your court notice. My Court Portal also handles extension requests.',
    primaryLink: orangeCountyPortal,
    sections: [
      {
        heading: 'Find the two numbers on your notice',
        text:
          'Look on the front of the Violation Information Notice. Your OC Pay number sits to the right of the citation number. The court uses it to identify your case online and by phone.',
        points: [
          'Missing your notice? Use the court’s OC Pay lookup with your case or citation number.',
          'The court says a new citation may take up to 21 days to appear online. Call the court if your response date is near and the search comes up empty.',
        ],
        sources: [
          {
            label: 'Find your OC Pay number',
            href: 'https://www.occourts.org/online-services/oc-pay',
          },
        ],
      },
      {
        heading: 'Check whether you can request it online',
        text:
          'Orange County’s online enrollment instructions cover citations that are still current and have no previous extensions or court appearances. If your case falls outside those conditions, ask the court about your options. Its Automated Information and Payment Center is available at (657) 622-8459.',
        points: [
          'If your notice allows traffic school, open My Court Portal as a guest or sign in.',
          'Select the traffic school option, review the total due to the court and save your payment confirmation.',
          'Check the school’s license and tuition separately before enrolling. Keep your court receipt handy.',
        ],
        sources: [orangeCounty, schoolList],
      },
      {
        heading: 'Ask for the right extension',
        text:
          'A payment extension changes when money is due. If you need longer to finish the class, ask for a completion extension. Orange County accepts a one-time completion extension request online or through the automated phone service. Have your OC Pay number ready and confirm the new date.',
        sources: [orangeCountyPortal],
      },
      {
        heading: 'Check how proof reaches the court',
        text:
          'Orange County describes electronic reporting for accepted online courses. For a classroom course, follow the certificate submission instructions the court gives you. In either case, confirm receipt with the court before your deadline.',
        sources: [orangeCounty],
      },
    ],
    related: ['westminster', 'eligibility', 'deadline', 'check-completion'],
  },
  'san-diego-county': {
    answer:
      'San Diego Superior Court gives eligible drivers a one-time 90-day period to finish traffic school. When you enroll, use the court code for the office that handles your ticket. Check your court confirmation for the exact deadline.',
    primaryLink: sanDiego,
    sections: [
      {
        heading: 'Check the courtesy notice first',
        text:
          'Look for the traffic school option on your notice. San Diego directs drivers to confirm eligibility before attending. Contact the office handling your ticket if the notice is missing or unclear.',
        points: [
          'Request traffic school and arrange court payment through the court’s portal or contact your filing office for other options.',
          'Record the completion date even if you make installment payments. The court still lists a 90-day completion period for installment plans.',
          'Check the school’s license and course price before you pay tuition.',
        ],
        sources: [
          {
            label: 'San Diego court payment and request portal',
            href: 'https://portal.prod2.odyssey.sdcourt.ca.gov/ODYPortalProd2',
          },
          schoolList,
        ],
      },
      {
        heading: 'Which San Diego court code should I use?',
        text:
          'Match the filing office on your case to the court’s list below. Your home address can be in a different district. If the location is unclear or the code differs from your paperwork, check with the filing office first.',
        table: {
          headings: ['Filing office', 'Court code'],
          rows: [
            ['Central Traffic (Kearny Mesa)', '37480'],
            ['East County', '37440'],
            ['North County', '37465'],
            ['South County', '37485'],
          ],
        },
        sources: [sanDiego, sanDiegoLocations],
      },
      {
        heading: 'Avoid a mismatch when you enroll',
        text:
          'Double-check your name, date of birth, driver’s license number, case or citation number and court code with the school. A mismatch can keep your completion from reaching the correct case. Use the court and school websites for those details.',
      },
      {
        heading: 'If your license is from another state',
        text:
          'San Diego describes electronic reporting for California license holders. If you hold an out-of-state license and receive a paper certificate, the court places responsibility on you to send the signed original. Confirm the address and date with your filing office.',
        sources: [sanDiegoLocations],
      },
    ],
    related: ['eligibility', 'check-completion', 'deadline'],
  },
  cost: {
    answer:
      'Your total depends on three amounts. Start with the ticket balance, include the court’s traffic school fee once, then add the school’s final checkout price.',
    primaryLink: statewide,
    sections: [
      {
        heading: 'Read the two totals on your notice',
        text:
          'If the court gives you one amount for paying the ticket and a second for choosing traffic school, the difference tells you how much the court adds for that option. Check the labels before you add a separate fee.',
        table: {
          headings: ['Amount', 'Where to look'],
          rows: [
            ['Ticket balance', 'The fine or bail line on your notice'],
            ['Traffic school fee', 'The court’s itemized payment screen'],
            ['Course tuition and extras', 'The school’s final checkout screen'],
          ],
        },
        sources: [findCourt],
      },
      {
        heading: 'A Los Angeles example',
        text:
          'Suppose your ticket lists $250 in bail. Los Angeles lists a $64 traffic school processing fee, bringing the court payment in this example to $314. If your notice already shows $314 for the traffic school option, add only the school’s checkout total to that figure.',
        points: [
          'Total spending in this example is $314 plus the school’s final price.',
          'The extra cost of choosing traffic school in this example is $64 plus that school price.',
          'Use the amounts from your own case. Other counties can charge different fees.',
        ],
        sources: [losAngeles],
      },
      {
        heading: 'Compare the same course at checkout',
        text:
          'Choose the California court traffic school course at each school you check. Confirm the provider’s name and license, and ask which reporting services are included. Review optional rush processing, extra copies and refund terms before entering payment information.',
        sources: [schoolList],
      },
      {
        heading: 'If the court balance is hard to pay',
        text:
          'Ask the clerk about payment arrangements before the due date. Orange County, for example, describes installment agreements and a way to ask the court to consider financial hardship. Ask separately when you must finish the course.',
        sources: [orangeCounty],
      },
    ],
    related: ['los-angeles-county', 'orange-county', 'san-diego-county'],
  },
  eligibility: {
    answer:
      'Start with the court notice for this ticket. Look for a traffic school option and check the response date. If the option is missing or the notice never arrived, contact the court before paying a school.',
    primaryLink: findCourt,
    sections: [
      {
        heading: 'What should I check on my ticket?',
        text:
          'California Courts describes the usual situation as a driver with a valid license, a qualifying ticket in a noncommercial vehicle and no recent use of traffic school. Check the details below with the traffic clerk.',
        points: [
          'Read the violation and the alleged speed on your ticket. Ask the clerk about violations worth more than one point, alcohol or drug offenses, or a speed more than 25 mph above the limit.',
          'Check whether you chose or attended traffic school for a previous ticket. The dates of the two violations matter.',
          'Mention a commercial license, a commercial vehicle or any missed court appearance. Each can change how the court handles a request.',
        ],
        sources: [statewide, eligibilityRule],
      },
      {
        heading: 'What if the clerk cannot approve my request?',
        text:
          'Rule 4.104 sets limits on what a clerk can grant. In some circumstances a judicial officer can consider an individual request. Ask the court whether your case allows a request for review, how to make it and what date you must respond by.',
        sources: [eligibilityRule],
      },
      {
        heading: 'Does the type of license matter?',
        text:
          'Yes. For an eligible noncommercial driver, timely completion may keep a point from appearing on the public record. A commercial license can change what insurers see even if you were driving a personal vehicle. Confirm how your court handles your license and vehicle combination.',
        sources: [statewide],
      },
      {
        heading: 'Before choosing an online school',
        text:
          'Get the court’s permission, confirm your payment arrangements and write down your completion deadline. Use the DMV’s instruction type filter to find online schools. Match the school’s name and license number to its listing before you pay.',
        sources: [schoolList],
      },
    ],
    related: ['18-month-rule', 'cost', 'deadline'],
  },
  'check-completion': {
    answer:
      'Save your school’s receipt, then confirm that the court matched the completion to your case. A receipt shows you finished the course. Only the court can confirm what it recorded for your ticket.',
    primaryLink: findCourt,
    sections: [
      {
        heading: 'Gather the details for a status check',
        text:
          'Keep the school’s name, the date you finished and your receipt together with the court notice. Open your county’s official traffic page. Look up the case there, or call the traffic clerk if the online record is unclear.',
        points: [
          'Ask the school when it sent the completion and which court and case number it used.',
          'Ask the clerk whether the court received the record and matched it to your ticket.',
          'Confirm whether a payment, document or other step is still outstanding.',
        ],
      },
      {
        heading: 'How long should I wait?',
        text:
          'Los Angeles suggests checking your ticket at least a week after you finish. That timing applies to its lookup process. If any deadline is close, call the court and school now instead of waiting for an online update.',
        sources: [losAngeles],
      },
      {
        heading: 'Who sends the proof?',
        text:
          'Your county, course format and license may change what you need to do. Follow the instructions for your individual case.',
        points: [
          'In Orange County, accepted online programs report electronically. Classroom students should check the court’s submission directions.',
          'In San Diego County, drivers with out-of-state licenses who receive paper certificates must send the signed original. Check the filing office and court code with the school.',
        ],
        sources: [orangeCounty, sanDiego],
      },
      {
        heading: 'The school sent it but the court cannot find it',
        text:
          'Compare the details the school used with your court notice. Ask the school to correct any mismatch through its reporting process. Keep a record of whom you spoke with and when. Ask the court what it requires while you wait and whether the original deadline still applies.',
        sources: [findCourt],
      },
    ],
    related: ['deadline', 'san-diego-county', 'los-angeles-county'],
  },
  '18-month-rule': {
    answer:
      'Compare the dates of the two violations. Under California Rule 4.104, a clerk cannot grant a new request within 18 months of a previous violation for which you chose or attended traffic school.',
    primaryLink: eligibilityRule,
    sections: [
      {
        heading: 'Which dates do I compare?',
        text:
          'Find the date the earlier violation happened and the date of the new violation. Payment dates, court appearance dates and the day you finished your course can all fall much later.',
        table: {
          headings: ['Example event', 'Date'],
          rows: [
            ['Earlier violation', 'January 15, 2025'],
            ['Earlier course finished', 'April 2, 2025'],
            ['New violation', 'June 15, 2026'],
          ],
        },
        sources: [eligibilityRule],
      },
      {
        heading: 'How the example works',
        text:
          'The two violations occurred 17 months apart. If you elected traffic school on the first ticket, the second falls inside the clerk’s 18-month restriction. The April completion date does not start the clock. Waiting to pay the second ticket leaves both violation dates unchanged.',
      },
      {
        heading: 'What if I signed up but never finished?',
        text:
          'The rule also covers an election to attend. Ask the earlier court whether it recorded that election. Then ask the court handling your new ticket to review both violation dates before you buy another course.',
        sources: [findCourt],
      },
      {
        heading: 'What if the dates are close to 18 months?',
        text:
          'Have the traffic clerk check the exact dates and your previous case history. Even when enough time has passed, the court still considers factors such as the new violation, your license and the vehicle involved. Follow the response deadline on the current ticket.',
        sources: [statewide],
      },
    ],
    related: ['eligibility', 'deadline', 'cost'],
  },
  deadline: {
    answer:
      'Check whether your next deadline is to respond to the ticket, pay the court or finish traffic school. If you may miss it, contact the court handling your case today and ask what options are still available.',
    primaryLink: findCourt,
    sections: [
      {
        heading: 'Find the date that applies today',
        text:
          'Read your latest court notice or confirmation alongside the original ticket. A payment plan can have a different schedule from the course. Keep the current date on your calendar until the court confirms a change.',
        points: [
          'Still deciding? Check the date to respond or request traffic school.',
          'Already enrolled? Confirm when the court needs completion and how long the school takes to report it.',
          'Already finished? Check whether the court received the record. Keep your receipt nearby.',
        ],
        sources: [statewide],
      },
      {
        heading: 'Where can I request more time?',
        text:
          'Start with the county on the ticket. County procedures differ, and the court decides whether an extension is available for your case.',
        table: {
          headings: ['County', 'What to check'],
          rows: [
            ['Los Angeles', 'Look up the ticket to see if you can request one 60-day completion extension.'],
            ['Orange', 'Use your OC Pay number to request a one-time completion extension online or by phone.'],
            ['San Diego', 'The court lists one 90-day completion period. Ask the filing office about your particular deadline.'],
          ],
        },
        sources: [losAngelesExtension, orangeCounty, sanDiego],
      },
      {
        heading: 'If you already missed the date',
        text:
          'Contact the clerk promptly. Explain whether you finished, when the school reported your completion and which deadline passed. Ask what the court has recorded, whether it will consider a request for additional time and how to submit supporting documents.',
        sources: [findCourt],
      },
      {
        heading: 'Before paying for rush service',
        text:
          'Ask the school what it can send, when it can send it and how you will confirm delivery. A faster report from a school cannot extend a court deadline. Only rely on a new date after the court confirms it.',
      },
    ],
    related: ['los-angeles-county', 'orange-county', 'san-diego-county'],
  },
}
