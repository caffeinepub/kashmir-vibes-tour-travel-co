export function buildInquiryContext(params: {
  packageName?: string;
  duration?: string;
  price?: string;
  plannerSummary?: string;
}): string {
  const parts: string[] = [];

  if (params.packageName) {
    parts.push(`Package: ${params.packageName}`);
    if (params.duration) {
      parts.push(`Duration: ${params.duration}`);
    }
    if (params.price) {
      parts.push(`Price: ₹${params.price} per person`);
    }
  }

  if (params.plannerSummary) {
    parts.push('\nCustom Tour Plan:');
    parts.push(params.plannerSummary);
  }

  return parts.join('\n');
}

export function parseInquiryContext(search: Record<string, string | undefined>): {
  packageName?: string;
  duration?: string;
  price?: string;
  plannerSummary?: string;
} {
  return {
    packageName: search.package,
    duration: search.duration,
    price: search.price,
    plannerSummary: search.plannerSummary,
  };
}
