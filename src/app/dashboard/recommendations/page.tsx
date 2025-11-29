import { PageHeader } from "@/components/ui/page-header";
import { RecommendationForm } from "./recommendation-form";

export default function RecommendationsPage() {
  return (
    <>
      <PageHeader
        title="AI Workshop Recommendations"
        description="Tell us about your learning journey and interests, and our AI will suggest workshops for you."
      />
      <RecommendationForm />
    </>
  );
}
