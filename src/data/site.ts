export const SITE = {
  businessName: 'DeccanDesk',
  founderName: 'Ashish Avinash Pradhan',
  founderFirstName: 'Ashish',
  whoWeHelp: 'Tuition and coaching centres',
  audienceWord: 'centre',
  audiencePeople: 'parents',
  city: 'Pune',
  bookingUrl: 'https://cal.com/ashish-pradhan/20min',
  offerName: 'The Evening Reply Fix',
  aboutLine:
    'We help tuition and coaching centres in Pune reply to parents on WhatsApp the same evening with clear answers on fees, batch timings and demo bookings.',
} as const;

export const NAV_LINKS = [
  { label: 'What changes', href: '#what-changes' },
  { label: 'Sample builds', href: '#sample-builds' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Questions', href: '#questions' },
] as const;

export interface ChatMessage {
  id: string;
  sender: 'parent' | 'centre';
  text: string;
  time: string;
}

export interface ChatScenario {
  id: string;
  tabLabel: string;
  contactName: string;
  subtitle: string;
  messages: ChatMessage[];
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'fees',
    tabLabel: 'Fee Replies',
    contactName: 'Parent Enquiry',
    subtitle: 'WhatsApp chat',
    messages: [
      {
        id: 'f1',
        sender: 'parent',
        text: 'Hello, what are your fees for Class 10 Maths and Science?',
        time: '7:42 PM',
      },
      {
        id: 'f2',
        sender: 'centre',
        text: 'Good evening. We share the full fee details based on your child’s board and chosen subjects. Which board is your child in, CBSE, ICSE or State Board?',
        time: '7:42 PM',
      },
      {
        id: 'f3',
        sender: 'parent',
        text: 'CBSE. Looking for the new evening batch.',
        time: '7:43 PM',
      },
      {
        id: 'f4',
        sender: 'centre',
        text: 'Got it. I have noted CBSE Class 10 Maths and Science. Our team shares the fee sheet and payment options with you right here on WhatsApp, or we can confirm a demo seat first.',
        time: '7:43 PM',
      },
    ],
  },
  {
    id: 'timings',
    tabLabel: 'Batch Timings',
    contactName: 'Parent Enquiry',
    subtitle: 'WhatsApp chat',
    messages: [
      {
        id: 't1',
        sender: 'parent',
        text: 'Hi, do you have an evening batch for Class 9 after school?',
        time: '8:05 PM',
      },
      {
        id: 't2',
        sender: 'centre',
        text: 'Good evening. Yes, we have weekday evening batches and weekend options for Class 9. Do you prefer Monday to Friday or Saturday and Sunday?',
        time: '8:05 PM',
      },
      {
        id: 't3',
        sender: 'parent',
        text: 'Weekday evenings work best for us.',
        time: '8:06 PM',
      },
      {
        id: 't4',
        sender: 'centre',
        text: 'Great. Our current weekday evening batch schedule is ready for you here. Would you like to visit for a demo class this week?',
        time: '8:06 PM',
      },
    ],
  },
  {
    id: 'demo',
    tabLabel: 'Demo Booking',
    contactName: 'Parent Enquiry',
    subtitle: 'WhatsApp chat',
    messages: [
      {
        id: 'd1',
        sender: 'parent',
        text: 'Can my daughter attend a demo class before we decide?',
        time: '8:21 PM',
      },
      {
        id: 'd2',
        sender: 'centre',
        text: 'Of course. Please share your daughter’s class, board and a day that suits your family so we can note your demo request.',
        time: '8:21 PM',
      },
      {
        id: 'd3',
        sender: 'parent',
        text: 'Class 8 ICSE, Friday evening works.',
        time: '8:22 PM',
      },
      {
        id: 'd4',
        sender: 'centre',
        text: 'Thank you. Your demo request for Class 8 ICSE on Friday evening is saved. Our front desk will confirm the slot and classroom address with you shortly.',
        time: '8:22 PM',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'The Evening Reply Fix',
  'Fee Replies',
  'Batch Timings',
  'Demo Booking',
] as const;

export const MARQUEE_ROW_TWO = [
  'For Tuition and coaching centres',
  'Pune',
  'Runs on your WhatsApp',
] as const;

export const CHANGES_CARDS = [
  {
    id: 'change-fees',
    icon: 'wallet' as const,
    heading: 'You stop leaving evening fee questions unanswered',
    body: 'When parents message after class hours asking about fees, your WhatsApp replies the same evening using the exact answers you approved once.',
  },
  {
    id: 'change-timings',
    icon: 'clock' as const,
    heading: 'Your batch timings reach parents while they are looking',
    body: 'No waiting until morning for a staff member to copy and paste schedules. Parents get your approved batch timing reply right when they ask.',
  },
  {
    id: 'change-demo',
    icon: 'calendar' as const,
    heading: 'You make booking a demo class simple on WhatsApp',
    body: 'Interested parents get clear steps to share their child’s class, board and preferred day, so your front desk starts the morning with organised demo requests.',
  },
] as const;

export const SAMPLE_BUILDS = [
  {
    id: 'build-fees',
    label: 'Sample build',
    title: 'Evening fee reply flow',
    image: '/images/work-1.jpg',
    imageAlt:
      'A friendly staff member smiling at her phone at a bright wooden coaching centre reception desk in Pune',
    bubbleTitle: 'Same-evening reply',
    bubbleText: 'Could you share the Class 10 fee details for CBSE?',
    bubbleReply: 'Shared clearly using your approved wording.',
    whatYouGet:
      'A WhatsApp reply flow written around your classes, boards and fee rules. You answer a few questions once and check every reply before it goes live.',
    whatChanges:
      'Parents who message in the evening get clear fee guidance instead of silence, and your team spends less time typing the same answer again and again.',
  },
  {
    id: 'build-timings',
    label: 'Sample build',
    title: 'Batch timing lookup reply',
    image: '/images/work-2.jpg',
    imageAlt:
      'A coaching centre director standing in a sunlit classroom doorway in Pune between batches, glancing at his phone',
    bubbleTitle: 'Evening enquiry',
    bubbleText: 'Do you have a weekday evening batch for Class 9?',
    bubbleReply: 'Approved schedule sent on WhatsApp.',
    whatYouGet:
      'Your weekday and weekend batch schedules turned into short, clear WhatsApp replies that match how parents actually ask.',
    whatChanges:
      'You stop losing momentum between classes. Parents see when your batches run right away and know what to do next.',
  },
  {
    id: 'build-demo',
    label: 'Sample build',
    title: 'Demo class booking guide',
    image: '/images/work-3.jpg',
    imageAlt:
      'A smiling mother walking out of a modern coaching centre entrance in Pune holding her phone',
    bubbleTitle: 'Demo request noted',
    bubbleText: 'Class 8 ICSE, Friday evening',
    bubbleReply: 'Ready for your front desk to confirm.',
    whatYouGet:
      'A guided WhatsApp reply that explains how to book a demo and collects the parent’s child class, board and preferred day.',
    whatChanges:
      'Every morning your front desk sees clear demo requests waiting, instead of scattered missed calls and incomplete chats.',
  },
] as const;

export const STEPS = [
  {
    number: '01',
    title: 'Book your free audit call',
    body: 'Pick a time on the calendar. We look at how your centre handles evening WhatsApp enquiries today.',
  },
  {
    number: '02',
    title: 'Get your plan',
    body: 'You answer a few simple questions once about your fees, batch timings and demo process. We map out your replies clearly.',
  },
  {
    number: '03',
    title: 'We set it up on your WhatsApp',
    body: 'You check every reply before anything goes live, and we handle the rest of the setup for your centre.',
  },
] as const;

export const AUDIT_BENEFITS = [
  {
    title: 'Where you lose parents today',
    body: 'A clear look at where evening enquiries slow down or go unanswered.',
  },
  {
    title: 'What to automate first',
    body: 'Which fee, batch timing or demo replies will take the biggest load off your desk.',
  },
  {
    title: 'A clear price for your centre',
    body: 'An honest quote matched to your classes and setup, shared right on the call.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: 'faq-who',
    question: 'Who is this for?',
    answer:
      'This is built for tuition and coaching centres in Pune that receive parent enquiries on WhatsApp in the evening and want a calm, clear way to reply about fees, batch timings and demo classes.',
  },
  {
    id: 'faq-cost',
    question: 'What does it cost?',
    answer:
      'It depends on your centre and what you need set up. You get a clear plan and a price on the free audit call.',
  },
  {
    id: 'faq-setup',
    question: 'What do you set up for us?',
    answer:
      'We set up The Evening Reply Fix on your WhatsApp: replies that answer parents the same evening about fees, batch timings and how to book a demo. You answer a few questions once and check the replies before they go live, and we do the rest.',
  },
  {
    id: 'faq-start',
    question: 'How do we start?',
    answer:
      'Click any "Book a free audit call" button on this page to pick a time that suits you. There are no forms to fill out first.',
  },
] as const;
