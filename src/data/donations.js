const names = [
  'Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Thompson',
  'Jessica Martinez', 'James Wilson', 'Amanda Lee', 'Robert Brown',
  'Jennifer Davis', 'Christopher Taylor', 'Lisa Anderson', 'Matthew Garcia',
  'Ashley White', 'Daniel Moore', 'Nicole Jackson', 'Andrew Harris',
  'Michelle Clark', 'Joshua Lewis', 'Stephanie Walker', 'Kevin Hall',
  'Rachel Young', 'Brandon King', 'Lauren Wright', 'Ryan Lopez',
  'Megan Hill', 'Justin Scott', 'Brittany Green', 'Tyler Adams',
  'Samantha Baker', 'Jordan Nelson', 'Olivia Carter', 'Nathan Mitchell'
];

const messages = [
  'In memory of my grandmother', 'Hope this helps someone', 'Every bit counts',
  'For a cancer-free future', 'Supporting the fight', 'Together we can win',
  'In honor of survivors', 'Praying for healing', 'Standing with patients',
  'For research and hope', 'Every donation matters', 'Supporting families',
  'Fighting back together', 'Hope and healing', 'Making a difference'
];

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateDonations() {
  const donations = [];
  const startDate = new Date(2024, 0, 1);
  const endDate = new Date();
  
  const numDonations = 28;
  
  for (let i = 0; i < numDonations; i++) {
    const date = randomDate(startDate, endDate);
    const amount = Math.floor(Math.random() * 2000) + 25;
    const roundedAmount = Math.round(amount / 5) * 5;
    
    donations.push({
      id: i + 1,
      donorName: names[Math.floor(Math.random() * names.length)],
      amount: roundedAmount,
      date: date.toISOString().split('T')[0],
      message: messages[Math.floor(Math.random() * messages.length)]
    });
  }
  
  return donations.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const donationData = generateDonations();

