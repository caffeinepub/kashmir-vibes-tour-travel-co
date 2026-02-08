import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from '@tanstack/react-router';
import { Users, Calendar, IndianRupee, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generatePlannerSummary } from './plannerSummary';

interface PlannerFormData {
  travelers: string;
  travelDates: string;
  budget: string;
  interests: string;
  destinations: string;
}

export default function CustomPlannerForm() {
  const navigate = useNavigate();
  const [budgetRange, setBudgetRange] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<PlannerFormData>();

  const formData = watch();

  const onSubmit = (data: PlannerFormData) => {
    const summary = generatePlannerSummary({
      ...data,
      budget: budgetRange,
    });

    navigate({
      to: '/contact',
      search: {
        plannerSummary: summary,
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-kashmir-primary">
            <Users className="h-5 w-5" />
            Travel Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="travelers">
                Number of Travelers <span className="text-destructive">*</span>
              </Label>
              <Input
                id="travelers"
                type="number"
                min="1"
                {...register('travelers', { required: 'Number of travelers is required' })}
                placeholder="e.g., 2"
                className={errors.travelers ? 'border-destructive' : ''}
              />
              {errors.travelers && <p className="text-sm text-destructive">{errors.travelers.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="travelDates">
                Preferred Travel Dates <span className="text-destructive">*</span>
              </Label>
              <Input
                id="travelDates"
                {...register('travelDates', { required: 'Travel dates are required' })}
                placeholder="e.g., 15-20 March 2026"
                className={errors.travelDates ? 'border-destructive' : ''}
              />
              {errors.travelDates && <p className="text-sm text-destructive">{errors.travelDates.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">
              Budget Range (per person) <span className="text-destructive">*</span>
            </Label>
            <Select value={budgetRange} onValueChange={setBudgetRange} required>
              <SelectTrigger id="budget" className={!budgetRange ? 'border-destructive' : ''}>
                <SelectValue placeholder="Select your budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Under ₹15,000">Under ₹15,000</SelectItem>
                <SelectItem value="₹15,000 - ₹25,000">₹15,000 - ₹25,000</SelectItem>
                <SelectItem value="₹25,000 - ₹40,000">₹25,000 - ₹40,000</SelectItem>
                <SelectItem value="Above ₹40,000">Above ₹40,000</SelectItem>
              </SelectContent>
            </Select>
            {!budgetRange && <p className="text-sm text-destructive">Budget range is required</p>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-kashmir-primary">
            <MapPin className="h-5 w-5" />
            Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="destinations">
              Preferred Destinations <span className="text-destructive">*</span>
            </Label>
            <Input
              id="destinations"
              {...register('destinations', { required: 'Preferred destinations are required' })}
              placeholder="e.g., Gulmarg, Pahalgam, Sonmarg"
              className={errors.destinations ? 'border-destructive' : ''}
            />
            {errors.destinations && <p className="text-sm text-destructive">{errors.destinations.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="interests">
              Interests & Activities <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="interests"
              {...register('interests', { required: 'Interests are required' })}
              placeholder="e.g., Adventure sports, photography, cultural experiences, relaxation..."
              rows={4}
              className={errors.interests ? 'border-destructive' : ''}
            />
            {errors.interests && <p className="text-sm text-destructive">{errors.interests.message}</p>}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <Button
          type="submit"
          size="lg"
          className="bg-kashmir-primary hover:bg-kashmir-primary/90"
          disabled={!budgetRange}
        >
          Proceed to Enquiry
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </form>
  );
}
