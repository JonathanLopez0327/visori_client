export type BusinessContext = {
  niche: string;
  goal: "reach" | "leads" | "sales" | "community";
  hoursPerWeek: 1 | 3 | 5 | 10;
};

export type PostRecommendation = {
  day: string;
  time: string;
  format: "reel" | "carousel" | "story" | "post";
  action: string;
  reason: string;
};

export type WeeklyPlan = {
  recommendations: PostRecommendation[];
  basedOnPosts: number;
  weeksOfData: number;
};
