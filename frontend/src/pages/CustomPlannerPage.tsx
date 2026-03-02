import { usePageMeta } from '../hooks/usePageMeta';
import CustomPlannerForm from '../components/planner/CustomPlannerForm';

export default function CustomPlannerPage() {
  usePageMeta(
    'Custom Tour Planner',
    'Plan your perfect Kashmir vacation with our custom tour planner. Tell us your preferences and we will create a personalized itinerary just for you.'
  );

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-br from-kashmir-primary/10 to-background py-20">
        <div className="container text-center">
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Plan Your Custom Kashmir Tour</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Tell us about your dream Kashmir vacation and we'll create a personalized itinerary just for you
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <CustomPlannerForm />
        </div>
      </section>

      {/* Info */}
      <section className="border-t border-border/40 bg-muted/30 py-16">
        <div className="container max-w-3xl text-center">
          <h2 className="mb-6 text-2xl font-bold">How It Works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-kashmir-primary text-lg font-bold text-white">
                1
              </div>
              <h3 className="font-semibold">Share Your Preferences</h3>
              <p className="text-sm text-muted-foreground">
                Fill out the form with your travel details and interests
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-kashmir-primary text-lg font-bold text-white">
                2
              </div>
              <h3 className="font-semibold">We Create Your Itinerary</h3>
              <p className="text-sm text-muted-foreground">
                Our experts design a personalized tour matching your needs
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-kashmir-primary text-lg font-bold text-white">
                3
              </div>
              <h3 className="font-semibold">Confirm & Travel</h3>
              <p className="text-sm text-muted-foreground">
                Review, adjust if needed, and embark on your Kashmir adventure
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
