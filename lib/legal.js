// Content for the three policy pages. Blocks: a string = paragraph, { list: [...] } = bullet list.
export const LEGAL_UPDATED = 'December 13, 2026';
export const LEGAL_EMAIL = 'info@airfare-travel.com';

export const LEGAL_PAGES = {
  privacy: {
    path: '/privacy',
    nav: 'Privacy Policy',
    eyebrow: 'Your information, handled with care',
    title: 'Privacy Policy',
    intro:
      'This policy explains what information Airfare Travel may collect when you use our website or contact us, how we use it, and the choices you have. We have written it in plain language.',
    highlights: ['No passwords or one-time codes needed', 'We do not sell personal information', 'Ask us to correct or delete your details'],
    sections: [
      {
        id: 'who-we-are',
        title: 'Who we are',
        body: [
          'Airfare Travel ("Airfare Travel", "we", "us") is an independent travel agency that offers flight-booking assistance and travel guidance. We are not an airline, and we are not an official airline customer-service department.',
          'This policy applies to airfare-travel.com, including our Miles & Points page, and to conversations you have with us by phone or email.',
        ],
      },
      {
        id: 'information-we-collect',
        title: 'Information we may collect',
        body: [
          'We collect only what is useful to help you. Depending on how you use the site, this may include:',
          {
            list: [
              'Contact details you share, such as your name, email address and phone number.',
              'Trip details you tell us about, such as travel dates, destinations, passenger names as they appear on travel documents, and preferences or accessibility needs.',
              'Messages you send by email or the topic you discuss with us by phone.',
              'Basic technical information, such as browser type, device type, approximate location derived from your IP address, and the pages you visit.',
              'Your display preferences on this site, such as text size and colour theme, stored on your own device.',
            ],
          },
          'Please do not send us passwords, bank or loyalty-account log-in details, payment-card PINs, one-time passcodes or full payment-card numbers by phone or email. We do not need them to help you.',
        ],
      },
      {
        id: 'how-we-use-it',
        title: 'How we use your information',
        body: [
          {
            list: [
              'To respond to your questions and provide the travel assistance you request.',
              'To compare options, prepare itinerary information and explain fare conditions.',
              'To follow up on your enquiry, with your agreement, and to send confirmations or service messages.',
              'To keep our website secure, understand how it is used and improve it.',
              'To meet legal, tax, accounting and fraud-prevention obligations.',
            ],
          },
          'We do not use your information to make decisions about you by automated means that would have legal or similarly significant effects.',
        ],
      },
      {
        id: 'sharing',
        title: 'Who we share it with',
        body: [
          'We do not sell your personal information. We share it only when needed to deliver what you asked for or to run our business:',
          {
            list: [
              'Airlines, hotels, car-rental companies and other travel providers, so that a booking or request you approve can be made or changed.',
              'Service providers that support us, such as email and website hosting providers and payment processors where payment is taken.',
              'Professional advisers, regulators or law enforcement where we are legally required or permitted to do so.',
              'A successor business, if Airfare Travel is ever merged with or acquired by another company, subject to this policy.',
            ],
          },
          'Providers are expected to handle your information only for the services they perform for us and to protect it appropriately.',
        ],
      },
      {
        id: 'cookies',
        title: 'Cookies and similar technologies',
        body: [
          'Our site stores your text-size and colour-theme choices in your browser\'s local storage. This stays on your device and is not used to identify you.',
          'The site loads fonts from Google Fonts and may use essential website and hosting cookies. You can block or delete cookies in your browser settings.',
        ],
      },
      {
        id: 'retention',
        title: 'How long we keep information',
        body: [
          'We keep personal information only as long as needed for the purpose it was collected, to resolve queries or disputes, and to meet legal, tax and accounting requirements. When it is no longer needed we delete it or anonymise it.',
        ],
      },
      {
        id: 'security',
        title: 'Security',
        body: [
          'We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security. Keep your own devices, email account and travel documents safe.',
        ],
      },
      {
        id: 'your-choices',
        title: 'Your choices and rights',
        body: [
          'Depending on where you live, you may have the right to:',
          {
            list: [
              'Ask what personal information we hold about you and request a copy.',
              'Ask us to correct information that is inaccurate or incomplete.',
              'Ask us to delete your information, subject to records we must keep by law.',
              'Object to or ask us to limit certain uses, and withdraw consent you previously gave.',
              'Opt out of marketing messages at any time using the link in the message or by emailing us.',
            ],
          },
          'To make a request, email us at the address below. We may need to confirm your identity first, and we will reply within a reasonable time.',
        ],
      },
      {
        id: 'children',
        title: 'Children',
        body: [
          'Our services are meant for adults. We do not knowingly collect personal information from children under 13. Where a booking includes a child traveller, the details are provided by the parent or guardian making the booking.',
        ],
      },
      {
        id: 'third-party',
        title: 'Links to other websites',
        body: [
          'Our site may link to airline, hotel, loyalty-program or other third-party websites. Those sites have their own privacy practices, and we are not responsible for them. Please read their policies before sharing information.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to this policy',
        body: [
          'We may update this policy from time to time. The "Last updated" date at the top of this page shows when it last changed. If we make significant changes we will take reasonable steps to let you know.',
        ],
      },
    ],
  },

  terms: {
    path: '/terms',
    nav: 'Terms & Conditions',
    eyebrow: 'Clear terms, no surprises',
    title: 'Terms & Conditions',
    intro:
      'These terms set out how our website and travel-assistance services may be used. Please read them before booking or asking us to act on your behalf.',
    highlights: ['Independent travel agency', 'Costs explained before you confirm', 'Provider rules always apply'],
    sections: [
      {
        id: 'about',
        title: 'About these terms',
        body: [
          'By using airfare-travel.com or asking Airfare Travel for assistance, you agree to these Terms & Conditions and to our Privacy Policy and Refund & Cancellation Policy. If you do not agree, please do not use the site or our services.',
        ],
      },
      {
        id: 'our-role',
        title: 'Our role as an independent agency',
        body: [
          'Airfare Travel is an independent travel agency. We are not an airline, hotel, car-rental company, bank, credit-card issuer or loyalty program, and we are not affiliated with, endorsed by or sponsored by any of them.',
          'We help you compare options, understand conditions and arrange travel. The travel itself is provided by third-party suppliers, and their terms apply to your journey.',
        ],
      },
      {
        id: 'services',
        title: 'Our services',
        body: [
          'Our assistance may include comparing flight options, explaining fare rules, helping with changes or cancellations, supporting questions about eligible miles and points, and answering general travel questions. Information we give is for general guidance and does not replace the supplier\'s official terms.',
          'We may decline or stop a request if we cannot reasonably assist, if information is incomplete, or if we suspect misuse or fraud.',
        ],
      },
      {
        id: 'fares',
        title: 'Fares, availability and pricing',
        body: [
          'Fares, schedules, seat availability and conditions are set by airlines and other suppliers and can change at any time until a booking is confirmed and ticketed. A quote or comparison is not a guarantee of price or availability.',
          'Agency service or processing fees may apply. Airline charges, taxes, fare differences and third-party fees can also apply. We will explain applicable costs before you confirm, and you should ask if anything is unclear.',
        ],
      },
      {
        id: 'your-responsibilities',
        title: 'Your responsibilities',
        body: [
          {
            list: [
              'Give accurate, complete information, including passenger names exactly as they appear on passports or travel documents.',
              'Check itineraries, dates, times and conditions carefully before confirming and as soon as you receive them.',
              'Hold valid passports, visas, health documents and any other entry requirements for every country on your route.',
              'Keep your passwords, one-time codes and payment details private. We will never need them by phone.',
            ],
          },
        ],
      },
      {
        id: 'bookings-payments',
        title: 'Bookings and payments',
        body: [
          'A booking is only made after you have reviewed the details and given your approval. Payment must be made using a method we accept, and you confirm that you are authorised to use it.',
          'Tickets and reservations are subject to the rules of the airline or supplier, which may restrict changes, cancellations and refunds. Please see our Refund & Cancellation Policy for more.',
        ],
      },
      {
        id: 'miles-points',
        title: 'Miles, points and reward programs',
        body: [
          'Reward program owners control earning, transfers, redemption rates, availability, taxes, fees, expiry and other terms. Any assistance with miles or points is subject to program rules and supplier confirmation, and you remain the owner of your accounts.',
          'Any redemption or transfer must follow the provider\'s official process and your explicit approval. We do not need your loyalty-program password or one-time codes.',
        ],
      },
      {
        id: 'third-parties',
        title: 'Third-party services and links',
        body: [
          'We may rely on suppliers and other third parties, and may link to their sites. We do not control them and are not responsible for their content, availability or actions.',
        ],
      },
      {
        id: 'liability',
        title: 'Limits of our responsibility',
        body: [
          'We take reasonable care in providing our services. To the fullest extent permitted by law, we are not liable for delays, cancellations, schedule changes, denied boarding, loss, injury or other events caused by airlines or other suppliers, by events outside our reasonable control (such as severe weather, strikes or government action), or by inaccurate information supplied by you.',
          'Nothing in these terms excludes liability that cannot be excluded by law. Where liability can be limited, it is limited, to the extent permitted, to the service fees you paid us for the affected service.',
          'We recommend considering travel insurance for cancellations, delays, medical needs and baggage.',
        ],
      },
      {
        id: 'website-use',
        title: 'Using this website',
        body: [
          'You may use the site for lawful, personal purposes. You must not misuse it, attempt to gain unauthorised access, interfere with its operation, or copy its content for commercial use without our written permission. The text, design, logo and images on this site belong to Airfare Travel or its licensors.',
        ],
      },
      {
        id: 'law',
        title: 'Governing law and disputes',
        body: [
          'We would always like to resolve concerns directly, so please contact us first. These terms are governed by the laws that apply to our business location, and any dispute we cannot resolve informally will be handled by the competent courts there, unless mandatory consumer law in your country provides otherwise.',
        ],
      },
      {
        id: 'changes',
        title: 'Changes to these terms',
        body: [
          'We may update these terms from time to time. The updated version applies from the "Last updated" date shown on this page. Continued use of the site or our services after a change means you accept the updated terms.',
        ],
      },
    ],
  },

  refund: {
    path: '/refund-policy',
    nav: 'Refund & Cancellation Policy',
    eyebrow: 'Understand it before you book',
    title: 'Refund & Cancellation Policy',
    intro:
      'Refunds and cancellations depend mostly on the airline or supplier and the fare you chose. This page explains how it works and how we can help.',
    highlights: ['Airline rules decide most refunds', 'We help with the process', 'Ask about costs before confirming'],
    sections: [
      {
        id: 'overview',
        title: 'The short version',
        body: [
          'Airfare Travel is an independent agency. Whether a ticket can be changed, cancelled or refunded is decided by the airline or supplier under the fare rules shown when you booked. We explain those rules, help you request a change or refund, and keep you informed. We cannot promise an outcome that the supplier\'s rules do not allow.',
        ],
      },
      {
        id: 'before-you-book',
        title: 'Before you confirm a booking',
        body: [
          'Before you approve a booking we will explain, as clearly as we can:',
          {
            list: [
              'Whether the fare is refundable, partly refundable, changeable or non-refundable.',
              'Any change or cancellation fees the airline charges.',
              'Our own service or processing fees, and whether they are refundable.',
              'Any deadline that applies, such as free-cancellation windows.',
            ],
          },
          'Please read the fare conditions carefully. If anything is unclear, ask us before you pay.',
        ],
      },
      {
        id: 'cancellations',
        title: 'Cancelling a booking',
        body: [
          'To cancel, contact us as soon as possible by phone or email with your booking reference and the names on the booking. The earlier you ask, the more options usually remain.',
          {
            list: [
              'Refundable fares: the airline refunds the amount allowed under its rules, after any airline cancellation fee.',
              'Non-refundable fares: the airline may keep all or most of the fare. Taxes or unused airport charges may sometimes be recoverable, or a credit may be offered.',
              'Cancellations by us at your request may still be subject to the airline\'s own timelines and our non-refundable service fees, as disclosed to you.',
            ],
          },
        ],
      },
      {
        id: 'changes',
        title: 'Changing a booking',
        body: [
          'Many tickets can be changed, sometimes for a fee plus any fare difference. We can help you review options and submit the change. Changes are not confirmed until the airline or supplier confirms them.',
        ],
      },
      {
        id: 'airline-cancellations',
        title: 'If the airline cancels or changes your flight',
        body: [
          'When an airline cancels a flight or makes a significant schedule change, you may be entitled to a rebooking or a refund under the airline\'s policy and applicable passenger-rights rules. Contact us and we will help you understand your choices and make the request. The decision and the timing rest with the airline.',
        ],
      },
      {
        id: 'service-fees',
        title: 'Our service fees',
        body: [
          'Agency service or processing fees may apply, and will be explained before you confirm. Unless we tell you otherwise at the time, service fees cover the work already carried out for you and may not be refundable once a booking has been ticketed or a service delivered. If we make an error, we will correct it or refund the affected fee.',
        ],
      },
      {
        id: 'refund-process',
        title: 'How refunds are processed',
        body: [
          {
            list: [
              'We submit your request to the airline or supplier and share the reference with you.',
              'The airline decides whether the request is approved and the amount.',
              'Approved refunds are returned to the original form of payment. Timing depends on the airline and your bank or card issuer, and can take several weeks.',
              'We will let you know when we receive an update, and you can always ask us for the latest status.',
            ],
          },
        ],
      },
      {
        id: 'miles-points',
        title: 'Miles, points and reward bookings',
        body: [
          'Reward bookings follow the loyalty program\'s own rules. Reinstatement of miles or points, redeposit fees, taxes and timing are set by the program owner. We can help you ask, but we cannot guarantee reinstatement.',
        ],
      },
      {
        id: 'non-refundable',
        title: 'Situations that may not be refundable',
        body: [
          {
            list: [
              'Missed flights or no-shows, unless the fare rules allow otherwise.',
              'Incorrect passenger names or details supplied by the traveller, which may need a paid correction.',
              'Missing visas, passports or entry documents.',
              'Change of mind on a non-refundable fare.',
            ],
          },
          'Travel insurance may help cover some of these situations. Please check your policy.',
        ],
      },
      {
        id: 'disputes',
        title: 'Questions or concerns',
        body: [
          'If you are unhappy with how a request was handled, tell us what happened and your booking reference. We will review it and respond as quickly as we reasonably can. If you believe a payment was made in error, you may also contact your bank or card issuer.',
        ],
      },
    ],
  },

  flightAssistance: {
    path: '/flight-changes-cancellations-refund-assistance',
    nav: 'Flight Change & Refund Assistance',
    eyebrow: 'Clear help with your existing flight',
    title: 'Flight Changes, Cancellations & Refund Assistance',
    intro:
      'Get patient guidance on changing a flight, cancelling a booking or understanding whether a refund or travel credit may be available.',
    highlights: ['Review airline and fare rules', 'Understand fees and timelines', 'Plain-language assistance'],
    sections: [
      {
        id: 'what-we-can-help-with',
        title: 'What we can help with',
        body: [
          'Airfare Travel can help you review the information shown for your ticket and explain the next steps. We can assist with requests involving:',
          {
            list: [
              'Changing travel dates, times or destinations.',
              'Cancelling a booking or checking whether it is eligible for cancellation.',
              'Understanding refund eligibility and likely fees.',
              'Requesting or tracking a refund from an airline or travel supplier.',
              'Choosing a rebooking, refund or travel-credit option after a schedule disruption.',
            ],
          },
          'The airline or travel supplier makes the final decision under the fare rules and applicable policies.',
        ],
      },
      {
        id: 'before-request',
        title: 'Information to have ready',
        body: [
          'Having the following details ready helps us understand your request:',
          {
            list: [
              'The airline booking reference or ticket number.',
              'Passenger names exactly as shown on the booking.',
              'Your travel dates and route.',
              'The change or cancellation you are requesting.',
              'Any message or notice you received from the airline.',
            ],
          },
          'Please do not send passwords, one-time codes or full payment-card details.',
        ],
      },
      {
        id: 'ticket-rules',
        title: 'Fare rules determine your options',
        body: [
          'A ticket may be refundable, partly refundable, non-refundable or eligible for a fee-free change depending on the fare purchased. Airline rules, taxes, travel credits and schedule-change policies can also affect the outcome.',
          'We explain the available choices before you confirm a request. A quote or review is not a guarantee that a supplier will approve a refund or change.',
        ],
      },
      {
        id: 'airline-cancellation',
        title: 'If the airline changed or cancelled your flight',
        body: [
          'If an airline cancelled a flight or made a significant schedule change, it may offer rebooking, refund or travel-credit options. Available choices vary by airline and the circumstances.',
          'We can help you review the airline notice, compare the options and submit the request to the relevant supplier. The supplier confirms the result and timing.',
        ],
      },
      {
        id: 'refund-process',
        title: 'How a refund request works',
        body: [
          {
            list: [
              'We review the ticket conditions and explain the likely eligibility.',
              'We submit the request to the airline or supplier when you approve us to proceed.',
              'The supplier decides whether to approve the request and the amount to return.',
              'Approved refunds usually return to the original payment method; processing time depends on the supplier and your bank or card issuer.',
            ],
          },
          'If there is a delay, we can help you track the request, but we cannot control supplier or bank processing times.',
        ],
      },
      {
        id: 'fees',
        title: 'Change and service fees',
        body: [
          'Airline change fees, cancellation fees, fare differences and any travel-credit restrictions may apply. Our agency service or processing fees are separate and will be explained before you confirm the request.',
          'Fees may remain applicable once work or a booking action has been completed. Ask us to explain all known costs before giving approval.',
        ],
      },
      {
        id: 'not-refunded',
        title: 'When a refund may not be available',
        body: [
          {
            list: [
              'The fare is marked non-refundable and no supplier exception applies.',
              'The passenger is a no-show and the fare rules do not allow a refund or credit.',
              'A requested change is outside the ticket conditions.',
              'Required travel documents were not available or the issue was outside the supplier\'s control.',
              'A third-party bank or card issuer has not yet completed processing an approved refund.',
            ],
          },
        ],
      },
      {
        id: 'contact',
        title: 'Start a request',
        body: [
          'Contact us by phone or email with your booking reference and the change or cancellation you need. We will explain the next step in plain language and the costs that may apply.',
        ],
      },
    ],
  },
};
