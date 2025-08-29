
export interface SubscriptionLimits {
  projects: number;
  templates: number;
  batch_size: number;
  monthly_docs: number;
}

export function getSubscriptionLimits(plan: "free" | "niv1" | "niv2" | "pro"): SubscriptionLimits {
  const limits = {
    free: {
      projects: 1,
      templates: 2,
      batch_size: 10,
      monthly_docs: 100
    },
    niv1: {
      projects: 5,
      templates: 5,
      batch_size: 50,
      monthly_docs: 1000
    },
    niv2: {
      projects: -1, // unlimited
      templates: 10,
      batch_size: 70,
      monthly_docs: 2000
    },
    pro: {
      projects: -1, // unlimited
      templates: 25,
      batch_size: 150,
      monthly_docs: 10000
    }
  };

  return limits[plan] || limits.free;
}