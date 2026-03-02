export function generatePlannerSummary(data: {
  travelers: string;
  travelDates: string;
  budget: string;
  interests: string;
  destinations: string;
}): string {
  const lines = [
    `Number of Travelers: ${data.travelers}`,
    `Travel Dates: ${data.travelDates}`,
    `Budget Range: ${data.budget}`,
    `Preferred Destinations: ${data.destinations}`,
    `Interests & Activities: ${data.interests}`,
  ];

  return lines.join('\n');
}
