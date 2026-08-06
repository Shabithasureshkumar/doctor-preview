export interface Doctor {
  name: string
  title: string
  credentials: string
  rating: number
  reviewCount: number
  languages: string
  experience: string
  fee: number
  videoConsultAvailable: boolean
  inPersonAvailable: boolean
  verified: boolean
  availableToday: boolean
  image: string
  about: string
}

export interface Specialization {
  icon: string
  label: string
}

export interface EducationItem {
  year: string
  title: string
  subtitle: string
}

export interface ExperienceItem {
  icon: string
  title: string
  place: string
  period: string
}

export interface ServiceItem {
  icon: string
  label: string
}

export interface ReviewBreakdownRow {
  stars: number
  percent: number
}

export interface ReviewsSummary {
  average: number
  total: number
  breakdown: ReviewBreakdownRow[]
}

export interface Review {
  initials: string
  name: string
  text: string
}

export interface AvailabilityGroup {
  day: string
  slots: string[]
}

export interface ConsultationOption {
  icon: string
  title: string
  duration: string
  price: string
}

export interface ClinicAmenity {
  icon: string
  label: string
}

export interface ClinicInfo {
  name: string
  address: string
  amenities: ClinicAmenity[]
}

export interface Faq {
  question: string
  answer?: string
}

export const doctor: Doctor = {
  name: 'Dr. Sarah Mitchell',
  title: 'Senior Consultant – Internal Medicine',
  credentials: 'MBBS, MD (Internal Medicine), Fellowship in Preventive Care',
  rating: 4.9,
  reviewCount: 2483,
  languages: 'English · Tamil · Hindi',
  experience: '15+ Years Experience',
  fee: 800,
  videoConsultAvailable: true,
  inPersonAvailable: true,
  verified: true,
  availableToday: true,
  image: '/src/assets/images/doctor.svg',
  about:
    'Dr. Sarah Mitchell is a highly experienced Internal Medicine specialist dedicated to providing personalized, evidence-based healthcare. She focuses on preventive medicine, chronic disease management, and long-term wellness. Her patient-first approach combines compassionate care with advanced digital healthcare technology to ensure accurate diagnosis, effective treatment, and continuous health monitoring.'
}

export const specializations: Specialization[] = [
  { icon: 'Stethoscope', label: 'General Medicine' },
  { icon: 'HeartPulse', label: 'Diabetes Care' },
  { icon: 'Activity', label: 'Hypertension Management' },
  { icon: 'Sparkles', label: 'Thyroid Disorders' },
  { icon: 'Baby', label: "Women's Health" },
  { icon: 'ShieldCheck', label: 'Preventive Health Checkups' },
  { icon: 'Scale', label: 'Weight Management' },
  { icon: 'Salad', label: 'Lifestyle Medicine' },
  { icon: 'Microscope', label: 'Chronic Disease Management' },
  { icon: 'FlaskConical', label: 'Health Screening' },
  { icon: 'Apple', label: 'Nutrition Guidance' },
  { icon: 'Users', label: 'Family Medicine' }
]

export const education: EducationItem[] = [
  { year: '2020', title: 'Fellowship in Preventive Medicine', subtitle: 'Board Certified Physician' },
  { year: '2016', title: 'MD – Internal Medicine', subtitle: 'Medical Council Registered' },
  { year: '2011', title: 'MBBS', subtitle: 'Government Medical College' }
]

export const experience: ExperienceItem[] = [
  { icon: 'Building2', title: 'Senior Consultant', place: 'Apollo Health Center', period: '2020 – Present' },
  { icon: 'Building2', title: 'Consultant Physician', place: 'Fortis Hospital', period: '2016 – 2020' },
  { icon: 'Building2', title: 'Resident Doctor', place: 'Government Medical College', period: '2012 – 2016' }
]

export const conditions: string[] = [
  'Diabetes','Hypertension','Fever','Migraine','Asthma','PCOS','Thyroid Disorders',
  'Obesity','High Cholesterol','Digestive Disorders','Anemia','Skin Allergy',
  'Arthritis','Vitamin Deficiency','Stress & Anxiety'
]

export const services: ServiceItem[] = [
  { icon: 'Video', label: 'Video Consultation' },
  { icon: 'Building2', label: 'Clinic Consultation' },
  { icon: 'RefreshCw', label: 'Follow-up Consultation' },
  { icon: 'ClipboardCheck', label: 'Health Checkup' },
  { icon: 'FileText', label: 'Prescription Renewal' },
  { icon: 'MessageCircleQuestion', label: 'Second Opinion' },
  { icon: 'Activity', label: 'Chronic Disease Monitoring' },
  { icon: 'ShieldCheck', label: 'Preventive Health Assessment' },
  { icon: 'Package', label: 'Health Packages' },
  { icon: 'FileBadge', label: 'Medical Certificates' }
]

export const reviewsSummary: ReviewsSummary = {
  average: 4.9,
  total: 2483,
  breakdown: [
    { stars: 5, percent: 92 },
    { stars: 4, percent: 6 },
    { stars: 3, percent: 1 },
    { stars: 2, percent: 0.5 },
    { stars: 1, percent: 0.5 }
  ]
}

export const reviews: Review[] = [
  { initials: 'EJ', name: 'Emily Johnson', text: 'Dr. Sarah explained everything clearly and made me feel comfortable throughout the consultation.' },
  { initials: 'RK', name: 'Rahul Kumar', text: 'Very professional and patient. The online consultation was smooth and the treatment worked perfectly.' },
  { initials: 'PN', name: 'Priya Nair', text: 'Excellent experience. Highly recommend for diabetes management.' }
]

export const availability: AvailabilityGroup[] = [
  { day: 'Today', slots: ['09:00 AM', '09:30 AM', '10:00 AM', '11:30 AM'] },
  { day: 'Tomorrow', slots: ['02:00 PM', '02:30 PM', '03:00 PM', '04:30 PM'] },
  { day: 'Friday', slots: ['09:00 AM', '10:30 AM', '06:00 PM'] }
]

export const consultationOptions: ConsultationOption[] = [
  { icon: 'Video', title: 'Video Consultation', duration: '30 Minutes', price: '₹800' },
  { icon: 'Building2', title: 'Clinic Visit', duration: '30 Minutes', price: '₹900' },
  { icon: 'Phone', title: 'Phone Consultation', duration: '20 Minutes', price: '₹600' },
  { icon: 'Home', title: 'Home Visit', duration: 'Available on Request', price: '—' }
]

export const clinic: ClinicInfo = {
  name: 'Apollo Health Center',
  address: '123 Health Avenue, Chennai, Tamil Nadu',
  amenities: [
    { icon: 'Accessibility', label: 'Wheelchair Accessible' },
    { icon: 'ParkingCircle', label: 'Parking Available' },
    { icon: 'FileText', label: 'Digital Prescription' },
    { icon: 'Pill', label: 'Pharmacy Available' },
    { icon: 'FlaskConical', label: 'Laboratory Available' },
    { icon: 'Siren', label: 'Emergency Support' }
  ]
}

export const insurances: string[] = ['Star Health','ICICI Lombard','HDFC ERGO','Niva Bupa','Care Health','Aditya Birla Health']

export const faqs: Faq[] = [
  { question: 'Does the doctor accept walk-in appointments?', answer: 'Yes, walk-in visits are welcomed at Apollo Health Center subject to availability. Booking a slot in advance is recommended for shorter wait times.' },
  { question: 'Can I book a video consultation?' },
  { question: 'How long does a consultation take?' },
  { question: 'Can prescriptions be renewed online?' },
  { question: 'What is the cancellation policy?' }
]

export const navLinks: string[] = ['Home','About','Our Care Team','ADHD Care','Weight Loss','Telehealth','Mental Health']
