import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/supabaseClient';
import { useTranslation } from 'react-i18next';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

// Form validation schema
const artisanSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  specialization: z.string().min(1, 'Please select a specialization'),
  experience: z.string().min(1, 'Please enter your experience'),
  state: z.string().min(1, 'Please select a state'),
  city: z.string().min(1, 'Please enter your city'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  email: z.string().email('Please enter a valid email address'),
  age: z.number().min(18, 'Age must be at least 18').max(100, 'Age must be less than 100'),
  gender: z.enum(['male', 'female', 'other'], {
    required_error: 'Please select a gender',
  }),
  image_url: z.string().optional(),
});

type ArtisanFormData = z.infer<typeof artisanSchema>;

// Indian states for the dropdown
const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
];

// Experience options
const experienceOptions = [
  '1-2 years', '3-5 years', '6-10 years', '11-15 years',
  '16-20 years', '21-25 years', '26-30 years', '30+ years'
];

// Specialization options (common Indian crafts)
const specializationOptions = [
  'Madhubani Painting', 'Banarasi Saree Weaving', 'Channapatna Toys',
  'Kashmiri Carpets', 'Blue Pottery', 'Kantha Embroidery',
  'Bidriware', 'Phulkari Embroidery', 'Dhokra Metal Casting',
  'Pattachitra Painting', 'Kalighat Painting', 'Warli Painting',
  'Block Printing', 'Tie & Dye', 'Zardosi Embroidery',
  'Silver Filigree', 'Brass Work', 'Terracotta Pottery',
  'Stone Carving', 'Wood Carving', 'Lacquer Work',
  'Bamboo Craft', 'Cane Work', 'Jute Work', 'Other'
];

interface ArtisanRegistrationDialogProps {
  children: React.ReactNode;
}

export default function ArtisanRegistrationDialog({ children }: ArtisanRegistrationDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();
  const { toast } = useToast();

  const form = useForm<ArtisanFormData>({
    resolver: zodResolver(artisanSchema),
    defaultValues: {
      name: '',
      specialization: '',
      experience: '',
      state: '',
      city: '',
      description: '',
      phone: '',
      email: '',
      age: 18,
      gender: undefined,
      image_url: '',
    },
  });

  const onSubmit = async (data: ArtisanFormData) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('artisans')
        .insert([{
          name: data.name,
          specialization: data.specialization,
          experience: data.experience,
          state: data.state,
          city: data.city,
          description: data.description,
          phone: data.phone,
          email: data.email,
          age: data.age,
          gender: data.gender,
          image_url: data.image_url || null,
          status: 'pending', // New registrations start as pending
        }]);

      if (error) {
        throw error;
      }

      toast({
        title: t('Registration Successful'),
        description: t('Your artisan registration has been submitted and is pending approval. We will contact you soon.'),
      });

      form.reset();
      setOpen(false);
    } catch (error) {
      console.error('Error submitting artisan registration:', error);
      toast({
        title: t('Registration Failed'),
        description: t('There was an error submitting your registration. Please try again.'),
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-noto">
            {t('Register as Artisan')}
          </DialogTitle>
          <DialogDescription>
            {t('Join our community of skilled artisans. Fill out the form below with your details.')}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('Personal Information')}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Full Name')} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t('Enter your full name')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Email Address')} *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder={t('Enter your email')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Phone Number')} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t('Enter phone number')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Age')} *</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="18"
                          max="100"
                          placeholder="Age"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Gender')} *</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          value={field.value}
                          className="flex space-x-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="male" id="male" />
                            <Label htmlFor="male">{t('Male')}</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="female" id="female" />
                            <Label htmlFor="female">{t('Female')}</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="other" id="other" />
                            <Label htmlFor="other">{t('Other')}</Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Professional Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('Professional Information')}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="specialization"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Specialization')} *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select your craft')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {specializationOptions.map((specialization) => (
                            <SelectItem key={specialization} value={specialization}>
                              {specialization}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="experience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('Years of Experience')} *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select experience')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {experienceOptions.map((experience) => (
                            <SelectItem key={experience} value={experience}>
                              {experience}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('Description')} *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('Tell us about your craft, your journey as an artisan, and what makes your work special...')}
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Location Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('Location')}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('State')} *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('Select your state')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state} value={state}>
                              {state}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('City')} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t('Enter your city')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Image URL (Optional) */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('Portfolio')}</h3>

              <FormField
                control={form.control}
                name="image_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('Profile Image URL')} ({t('Optional')})</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('Enter image URL (optional)')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isSubmitting}
              >
                {t('Cancel')}
              </Button>
              <Button type="submit" disabled={isSubmitting} className="btn-heritage">
                {isSubmitting ? t('Submitting...') : t('Register as Artisan')}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
