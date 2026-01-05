// Generate mock analysis data for demo purposes
// In production, this would be replaced with actual AI transcription and analysis

export function generateMockAnalysis(fileName) {
  const duration = '12:34';
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return {
    callInfo: {
      fileName,
      duration,
      date,
    },
    overallScore: 76,
    metrics: {
      talkRatio: { salesperson: 55, customer: 45 },
      questionsAsked: 8,
      avgResponseTime: 1.8,
      fillerWords: 12,
      interruptions: 2,
      positiveLanguage: 78,
    },
    transcript: generateTranscript(),
    sentimentData: generateSentimentData(),
    coaching: generateCoachingData(),
  };
}

function generateTranscript() {
  return [
    {
      speaker: 'Salesperson',
      timestamp: '0:00',
      text: "Hi Sarah, thanks so much for taking the time to speak with me today. I'm really excited to learn more about your team's challenges and see how we might be able to help.",
      sentiment: 0.75,
      confidence: 0.94,
      keywords: ['thanks', 'excited', 'help'],
    },
    {
      speaker: 'Customer',
      timestamp: '0:15',
      text: "Hi! Yes, of course. We've been looking for a solution for a while now, so I'm curious to hear what you have to offer.",
      sentiment: 0.68,
      confidence: 0.91,
      keywords: ['solution', 'curious'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '0:28',
      text: "That's great to hear. Before I dive into our solution, I'd love to understand more about your current situation. What does your current workflow look like for managing customer relationships?",
      sentiment: 0.72,
      confidence: 0.93,
      keywords: ['understand', 'workflow', 'relationships'],
    },
    {
      speaker: 'Customer',
      timestamp: '0:45',
      text: "Well, honestly, it's a bit of a mess right now. We're using spreadsheets for tracking leads, and our sales team is getting frustrated because there's no central place to see customer history.",
      sentiment: 0.35,
      confidence: 0.89,
      keywords: ['mess', 'spreadsheets', 'frustrated'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '1:08',
      text: "I really appreciate you being so candid about that. It sounds like the lack of visibility is creating some real pain points for your team. How is this affecting your ability to close deals?",
      sentiment: 0.65,
      confidence: 0.92,
      keywords: ['appreciate', 'candid', 'visibility', 'pain points'],
    },
    {
      speaker: 'Customer',
      timestamp: '1:28',
      text: "It's definitely impacting us. I'd say we're probably losing about 20% of potential deals because reps don't have the context they need when following up with prospects. It's really frustrating.",
      sentiment: 0.28,
      confidence: 0.95,
      keywords: ['impacting', 'losing', '20%', 'frustrating'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '1:52',
      text: "Wow, 20% - that's significant. Let me share how our platform specifically addresses this. We have a unified customer view that automatically pulls in all interactions...",
      sentiment: 0.7,
      confidence: 0.88,
      keywords: ['significant', 'platform', 'unified view'],
    },
    {
      speaker: 'Customer',
      timestamp: '2:15',
      text: "That does sound helpful. But I'm wondering about the implementation. We've had bad experiences with long rollouts in the past.",
      sentiment: 0.45,
      confidence: 0.91,
      keywords: ['helpful', 'implementation', 'bad experiences'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '2:32',
      text: "That's a really valid concern, and I hear that a lot. Our average implementation time is just 2 weeks, and we provide dedicated onboarding support throughout the process.",
      sentiment: 0.72,
      confidence: 0.93,
      keywords: ['valid concern', '2 weeks', 'support'],
    },
    {
      speaker: 'Customer',
      timestamp: '2:50',
      text: "Two weeks? That's much better than I expected. What about integrations with our existing tools? We use Slack and have a custom ERP system.",
      sentiment: 0.62,
      confidence: 0.9,
      keywords: ['two weeks', 'integrations', 'Slack', 'ERP'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '3:10',
      text: "Great question! We have native Slack integration, and for your custom ERP, we offer an open API. Many of our clients with custom systems have found it straightforward to connect.",
      sentiment: 0.75,
      confidence: 0.92,
      keywords: ['native integration', 'API', 'straightforward'],
    },
    {
      speaker: 'Customer',
      timestamp: '3:32',
      text: "Okay, that's reassuring. What about pricing? We're a team of about 50 people, but only 20 would need full access.",
      sentiment: 0.55,
      confidence: 0.94,
      keywords: ['pricing', '50 people', '20 full access'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '3:48',
      text: "For a team of 20 users, you'd be looking at our Professional tier which is $45 per user per month. We also offer viewer-only seats at a reduced rate for those who just need visibility.",
      sentiment: 0.68,
      confidence: 0.91,
      keywords: ['Professional tier', '$45', 'viewer-only'],
    },
    {
      speaker: 'Customer',
      timestamp: '4:12',
      text: "Hmm, that's a bit more than we budgeted. Is there any flexibility there?",
      sentiment: 0.38,
      confidence: 0.89,
      keywords: ['more than budgeted', 'flexibility'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '4:22',
      text: "I understand budget is always a consideration. If you commit to an annual plan, we can offer a 20% discount. Plus, when you factor in that 20% deal loss you mentioned earlier, the ROI becomes very compelling.",
      sentiment: 0.72,
      confidence: 0.93,
      keywords: ['budget', 'annual plan', '20% discount', 'ROI'],
    },
    {
      speaker: 'Customer',
      timestamp: '4:48',
      text: "That's a fair point. I hadn't thought about it that way. Let me discuss with my team and the finance department. What would the next steps look like?",
      sentiment: 0.65,
      confidence: 0.92,
      keywords: ['fair point', 'discuss', 'next steps'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '5:08',
      text: "Absolutely! I can send over a formal proposal with all the details we discussed. Would it be helpful if I set up a demo with your sales team leads so they can see the product firsthand?",
      sentiment: 0.78,
      confidence: 0.94,
      keywords: ['proposal', 'demo', 'sales team leads'],
    },
    {
      speaker: 'Customer',
      timestamp: '5:25',
      text: "Yes, that would be great. Can we schedule that for next week? Maybe Tuesday or Wednesday afternoon?",
      sentiment: 0.72,
      confidence: 0.95,
      keywords: ['schedule', 'next week', 'Tuesday', 'Wednesday'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '5:38',
      text: "Tuesday afternoon works perfectly. How about 2 PM? I'll send a calendar invite with a Zoom link and include any team members you'd like to have join.",
      sentiment: 0.82,
      confidence: 0.93,
      keywords: ['Tuesday', '2 PM', 'calendar invite', 'Zoom'],
    },
    {
      speaker: 'Customer',
      timestamp: '5:52',
      text: "Perfect. I'll have our VP of Sales and two team leads join. Looking forward to it!",
      sentiment: 0.85,
      confidence: 0.96,
      keywords: ['VP of Sales', 'team leads', 'looking forward'],
    },
    {
      speaker: 'Salesperson',
      timestamp: '6:05',
      text: "Wonderful! Thank you so much for your time today, Sarah. I'm really looking forward to showing your team how we can help streamline your sales process. Have a great rest of your day!",
      sentiment: 0.88,
      confidence: 0.94,
      keywords: ['thank you', 'looking forward', 'streamline', 'great day'],
    },
    {
      speaker: 'Customer',
      timestamp: '6:22',
      text: "Thanks, you too! Talk soon.",
      sentiment: 0.78,
      confidence: 0.97,
      keywords: ['thanks', 'talk soon'],
    },
  ];
}

function generateSentimentData() {
  return [
    { time: '0:00', engagement: 0.75, customerEngagement: 0.65, note: 'Opening - warm greeting' },
    { time: '0:30', engagement: 0.72, customerEngagement: 0.7, keyMoment: 'positive', note: 'Good discovery question asked' },
    { time: '1:00', engagement: 0.65, customerEngagement: 0.35 },
    { time: '1:30', engagement: 0.68, customerEngagement: 0.28, keyMoment: 'negative', note: 'Customer expressing frustration' },
    { time: '2:00', engagement: 0.7, customerEngagement: 0.45 },
    { time: '2:30', engagement: 0.72, customerEngagement: 0.55, keyMoment: 'positive', note: 'Addressed implementation concern well' },
    { time: '3:00', engagement: 0.75, customerEngagement: 0.62 },
    { time: '3:30', engagement: 0.68, customerEngagement: 0.55, note: 'Pricing discussion begins' },
    { time: '4:00', engagement: 0.65, customerEngagement: 0.38, keyMoment: 'negative', note: 'Budget objection raised' },
    { time: '4:30', engagement: 0.72, customerEngagement: 0.55, keyMoment: 'positive', note: 'ROI reframe handled well' },
    { time: '5:00', engagement: 0.78, customerEngagement: 0.65 },
    { time: '5:30', engagement: 0.82, customerEngagement: 0.72, keyMoment: 'positive', note: 'Demo scheduled successfully' },
    { time: '6:00', engagement: 0.85, customerEngagement: 0.8, note: 'Strong close with next steps' },
    { time: '6:30', engagement: 0.88, customerEngagement: 0.85, keyMoment: 'positive', note: 'Positive call ending' },
  ];
}

function generateCoachingData() {
  return {
    strengths: [
      {
        title: 'Excellent Discovery Questions',
        description: 'You asked thoughtful, open-ended questions that helped uncover the customer\'s pain points. The question about workflow impact was particularly effective.',
        timestamp: '0:28',
      },
      {
        title: 'Strong Objection Handling',
        description: 'When the customer raised concerns about implementation time and budget, you addressed them directly with specific data (2 weeks, 20% discount) rather than being defensive.',
        timestamp: '2:32',
      },
      {
        title: 'Effective Value Reframing',
        description: 'You connected the pricing to the 20% deal loss they mentioned earlier, helping the customer see the ROI rather than just the cost. This is advanced consultative selling.',
        timestamp: '4:22',
      },
    ],
    improvements: [
      {
        title: 'Missed Deeper Pain Exploration',
        description: 'When the customer mentioned losing 20% of deals, there was an opportunity to dig deeper into the financial impact and emotional frustration before presenting the solution.',
        suggestion: "Tell me more about that 20% - what does that represent in terms of annual revenue? How does that make you and your team feel?",
        timestamp: '1:52',
      },
      {
        title: 'Could Have Involved More Stakeholders Earlier',
        description: 'The VP of Sales and team leads are joining the demo, but they weren\'t mentioned until the end. Earlier discovery about the decision-making process could have been valuable.',
        suggestion: "Who else is typically involved in decisions like this? It would be great to understand everyone's priorities.",
        timestamp: '5:25',
      },
      {
        title: 'No Discussion of Competition',
        description: 'The customer mentioned they\'ve "been looking for a solution for a while." This was a missed opportunity to understand what other options they\'ve considered and why those haven\'t worked.',
        suggestion: "You mentioned you've been looking for a while - what solutions have you evaluated, and what's been missing for you?",
        timestamp: '0:15',
      },
    ],
    keyTakeaway: 'This was a strong sales call with a positive outcome - you secured a demo with key decision-makers. Your discovery skills and objection handling were solid. To level up, focus on deeper pain exploration before presenting solutions, and always understand the competitive landscape and full buying committee early in the conversation.',
    resources: [
      {
        title: 'SPIN Selling Methodology',
        type: 'Training Module',
      },
      {
        title: 'Handling Price Objections',
        type: 'Video Course',
      },
      {
        title: 'Multi-Stakeholder Selling',
        type: 'Best Practices Guide',
      },
    ],
  };
}
