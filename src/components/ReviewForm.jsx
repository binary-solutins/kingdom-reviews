import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { useState } from 'react'
import StarRating from './StarRating'
import { submitReview } from '../api/reviewsApi'

// ─── Validation Schema (All Optional) ─────────────────────────────────────────
const schema = Yup.object({
  fullName: Yup.string().optional().nullable(),
  mobile: Yup.string()
    .optional()
    .nullable()
    .transform((value) => (value === '' ? null : value))
    .test('len', 'Enter a valid 10-digit mobile number', (val) => !val || /^[6-9]\d{9}$/.test(val)),
  email: Yup.string().email('Enter a valid email address').optional().nullable(),
  cityState: Yup.string().optional().nullable(),
  ageGroup: Yup.string().optional().nullable(),
  visitDate: Yup.string()
    .optional()
    .nullable()
    .test('not-future', 'Visit date cannot be in the future', (val) => {
      if (!val) return true
      return new Date(val) <= new Date()
    }),
  visitType: Yup.string().optional().nullable(),
  numVisitors: Yup.string().optional().nullable(),
  timeSpent: Yup.string().optional().nullable(),
  attractions: Yup.array().optional().nullable(),
  childrenStatus: Yup.string().optional().nullable(),
  ratingVariety: Yup.number().optional().nullable(),
  ratingThrill: Yup.number().optional().nullable(),
  ratingKidsFriendly: Yup.number().optional().nullable(),
  ratingWaitTime: Yup.number().optional().nullable(),
  ratingCleanliness: Yup.number().optional().nullable(),
  ratingChangingRooms: Yup.number().optional().nullable(),
  ratingFood: Yup.number().optional().nullable(),
  ratingSeating: Yup.number().optional().nullable(),
  ratingValue: Yup.number().optional().nullable(),
  ratingLifeguard: Yup.number().optional().nullable(),
  ratingStaff: Yup.number().optional().nullable(),
  ratingFirstAid: Yup.number().optional().nullable(),
  ratingOverall: Yup.number().optional().nullable(),
  reviewTitle: Yup.string().optional().nullable(),
  reviewText: Yup.string().optional().nullable(),
  loveMost: Yup.string().optional().nullable(),
  improve: Yup.string().optional().nullable(),
  recommend: Yup.string().optional().nullable(),
  hearAbout: Yup.string().optional().nullable(),
  consent: Yup.boolean().optional(),
})

// ─── Static Data (Exact Enums from Backend) ───────────────────────────────────
const AGE_GROUPS = ['Under 18', '18–25', '26–35', '36–45', '46–60', '60+']
const VISIT_TYPES = ['Family Trip', 'Friends Group', 'Couple', 'School / College Trip', 'Corporate Outing', 'Solo Visit']
const GROUP_SIZES = ['1–2 persons', '3–5 persons', '6–10 persons', '11–20 persons', 'More than 20']
const TIME_SPENT_OPTIONS = ['Less than 2 hours', '2–4 hours', '4–6 hours', 'Full day (6+ hours)']

const ATTRACTIONS = [
  { id: 'wave-pool', label: 'Wave Pool' },
  { id: 'water-slides', label: 'Water Slides' },
  { id: 'lazy-river', label: 'Lazy River' },
  { id: 'kids-pool', label: 'Kids Pool' },
  { id: 'adult-pool', label: 'Adult Pool' },
  { id: 'rain-dance', label: 'Rain Dance' },
  { id: 'tube-slides', label: 'Tube Slides' },
  { id: 'body-slides', label: 'Body Slides' },
  { id: 'splash-pad', label: 'Splash Pad' },
]

const CHILDREN_OPTIONS = [
  { value: 'Yes, with kids under 10', label: 'Yes, with kids under 10' },
  { value: 'Yes, with kids 10-15', label: 'Yes, with kids 10-15' },
  { value: 'No children', label: 'No children' },
]

const RECOMMEND_OPTIONS = [
  { value: 'Definitely Yes', label: 'Definitely Yes' },
  { value: 'Probably Yes', label: 'Probably Yes' },
  { value: 'Not Sure', label: 'Not Sure' },
  { value: 'Probably No', label: 'Probably No' },
]

const HEAR_ABOUT_OPTIONS = [
  { value: 'Google', label: 'Google' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'Facebook', label: 'Facebook' },
  { value: 'Friend / Family', label: 'Friend / Family' },
  { value: 'YouTube', label: 'YouTube' },
  { value: 'Roadside Board', label: 'Roadside Board' },
]

const RATING_GROUPS = [
  {
    key: 'rides',
    title: 'Rides & Attractions',
    color: '#0ea5c9',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="12" r="9" /><polyline points="12 8 12 12 14 14" />
      </svg>
    ),
    items: [
      { name: 'ratingVariety', label: 'Variety of Rides' },
      { name: 'ratingThrill', label: 'Thrill & Excitement' },
      { name: 'ratingKidsFriendly', label: 'Kids Friendly Attractions' },
      { name: 'ratingWaitTime', label: 'Wait Times at Rides' },
    ],
  },
  {
    key: 'facilities',
    title: 'Facilities & Comfort',
    color: '#7c3aed',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    items: [
      { name: 'ratingCleanliness', label: 'Cleanliness of Park' },
      { name: 'ratingChangingRooms', label: 'Changing Rooms & Lockers' },
      { name: 'ratingFood', label: 'Food & Snack Quality' },
      { name: 'ratingSeating', label: 'Seating & Rest Areas' },
      { name: 'ratingValue', label: 'Value for Money' },
    ],
  },
  {
    key: 'safety',
    title: 'Safety & Staff',
    color: '#059669',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    items: [
      { name: 'ratingLifeguard', label: 'Lifeguard & Safety Measures' },
      { name: 'ratingStaff', label: 'Staff Behaviour & Helpfulness' },
      { name: 'ratingFirstAid', label: 'First Aid Availability' },
    ],
  },
]

// ─── Helper Components ────────────────────────────────────────────────────────
function SectionHeader({ number, title, subtitle }) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-cyan-accent to-navy flex items-center justify-center text-white font-outfit font-bold text-sm shadow-md">
        {number}
      </div>
      <div>
        <h2 className="font-playfair font-semibold text-xl text-navy">{title}</h2>
        {subtitle && (
          <p className="font-outfit text-sm text-navy/50 mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  )
}

function FormField({ label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="font-outfit text-sm font-medium text-navy/80">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="text-red-500 text-xs font-outfit">{error}</p>
      )}
    </div>
  )
}

export default function ReviewForm({ onSubmitSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const reviewTextMax = 1000

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      attractions: [],
      email: '',
      timeSpent: '',
      childrenStatus: '',
      hearAbout: '',
    },
  })

  const reviewText = watch('reviewText') || ''
  const charCount = reviewText.length

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      await submitReview(data)
      toast.success('Your review has been submitted! Thank you.')
      onSubmitSuccess()
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.message || 'Something went wrong. Please try again.'
      toast.error(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-8"
      aria-label="Water Park Review Form"
    >
      {/* ══ Section 1 — Personal Information ══════════════════════════════ */}
      <div className="section-card">
        <SectionHeader
          number="1"
          title="Personal Information"
          subtitle="Tell us about yourself (optional)"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Full Name" error={errors.fullName?.message}>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Rahul Sharma"
              {...register('fullName')}
              className={`form-input ${errors.fullName ? 'error' : ''}`}
            />
          </FormField>

          <FormField label="Mobile Number" error={errors.mobile?.message}>
            <input
              id="mobile"
              type="tel"
              placeholder="10-digit mobile number"
              maxLength={10}
              {...register('mobile')}
              className={`form-input ${errors.mobile ? 'error' : ''}`}
            />
          </FormField>

          <FormField label="Email Address" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...register('email')}
              className={`form-input ${errors.email ? 'error' : ''}`}
            />
          </FormField>

          <FormField label="City / State" error={errors.cityState?.message}>
            <input
              id="cityState"
              type="text"
              placeholder="e.g. Mumbai, Maharashtra"
              {...register('cityState')}
              className={`form-input ${errors.cityState ? 'error' : ''}`}
            />
          </FormField>

          <FormField label="Age Group" error={errors.ageGroup?.message}>
            <select
              id="ageGroup"
              {...register('ageGroup')}
              className={`form-input ${errors.ageGroup ? 'error' : ''}`}
            >
              <option value="">Select age group</option>
              {AGE_GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Visit Date" error={errors.visitDate?.message}>
            <input
              id="visitDate"
              type="date"
              max={today}
              {...register('visitDate')}
              className={`form-input ${errors.visitDate ? 'error' : ''}`}
            />
          </FormField>

          <div className="md:col-span-2">
            <FormField label="Visit Type" error={errors.visitType?.message}>
              <select
                id="visitType"
                {...register('visitType')}
                className={`form-input ${errors.visitType ? 'error' : ''}`}
              >
                <option value="">Select visit type</option>
                {VISIT_TYPES.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </FormField>
          </div>
        </div>
      </div>

      {/* ══ Section 2 — Visit Details ══════════════════════════════════════ */}
      <div className="section-card">
        <SectionHeader
          number="2"
          title="Visit Details"
          subtitle="Share details about your visit"
        />
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Number of Visitors" error={errors.numVisitors?.message}>
              <select
                id="numVisitors"
                {...register('numVisitors')}
                className={`form-input ${errors.numVisitors ? 'error' : ''}`}
              >
                <option value="">Select group size</option>
                {GROUP_SIZES.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </FormField>

            <FormField label="Time Spent at Park" error={errors.timeSpent?.message}>
              <select
                id="timeSpent"
                {...register('timeSpent')}
                className="form-input"
              >
                <option value="">Select duration</option>
                {TIME_SPENT_OPTIONS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </FormField>
          </div>

          <div>
            <label className="font-outfit text-sm font-medium text-navy/80 block mb-3">
              Rides &amp; Attractions Enjoyed
            </label>
            <Controller
              name="attractions"
              control={control}
              defaultValue={[]}
              render={({ field }) => (
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {ATTRACTIONS.map((attr) => {
                    const checked = field.value?.includes(attr.id)
                    return (
                      <div key={attr.id} className="attraction-check">
                        <input
                          type="checkbox"
                          id={`attr-${attr.id}`}
                          checked={checked}
                          onChange={() => {
                            const newVal = checked
                              ? field.value.filter((v) => v !== attr.id)
                              : [...(field.value || []), attr.id]
                            field.onChange(newVal)
                          }}
                        />
                        <label htmlFor={`attr-${attr.id}`}>
                          <span className="text-xs leading-tight font-medium">{attr.label}</span>
                        </label>
                      </div>
                    )
                  })}
                </div>
              )}
            />
          </div>

          <div>
            <label className="font-outfit text-sm font-medium text-navy/80 block mb-3">
              Visited with Children
            </label>
            <div className="flex flex-wrap gap-3">
              {CHILDREN_OPTIONS.map((opt) => (
                <div key={opt.value} className="radio-pill">
                  <input
                    type="radio"
                    id={`children-${opt.value}`}
                    value={opt.value}
                    {...register('childrenStatus')}
                  />
                  <label htmlFor={`children-${opt.value}`}>{opt.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ Section 3 — Ratings ════════════════════════════════════════════ */}
      <div className="section-card">
        <SectionHeader
          number="3"
          title="Rate Your Experience"
          subtitle="How did we do? (optional)"
        />
        <div className="flex flex-col divide-y divide-gray-100">
          {RATING_GROUPS.map((group) => (
            <div key={group.key} className="py-7 first:pt-0">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: group.color + '1a', color: group.color }}
                >
                  {group.icon}
                </span>
                <span className="font-outfit font-semibold text-navy/80 text-xs tracking-widest uppercase">
                  {group.title}
                </span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {group.items.map((r, idx) => (
                <div key={r.name} className={`flex items-center justify-between py-3 ${idx < group.items.length - 1 ? 'border-b border-gray-50' : ''}`}>
                  <span className="font-outfit text-sm text-navy/65 flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: group.color }} />
                    {r.label}
                  </span>
                  <StarRating name={r.name} setValue={setValue} watchValue={watch(r.name)} size="sm" />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-navy p-8 text-center">
          <p className="font-outfit text-white/40 text-xs uppercase tracking-[0.2em] mb-2">
            Overall Experience
          </p>
          <h3 className="font-playfair text-white text-2xl font-semibold mb-6">
            How would you rate your visit overall?
          </h3>
          <div className="flex justify-center mb-3">
            <StarRating name="ratingOverall" setValue={setValue} watchValue={watch('ratingOverall')} size="lg" error={errors.ratingOverall?.message} />
          </div>
        </div>
      </div>

      {/* ══ Section 4 — Written Feedback ══════════════════════════════════ */}
      <div className="section-card">
        <SectionHeader
          number="4"
          title="Written Feedback"
          subtitle="Your thoughts in your own words"
        />
        <div className="flex flex-col gap-5">
          <FormField label="Review Title" error={errors.reviewTitle?.message}>
            <input id="reviewTitle" type="text" placeholder="e.g. Amazing outing!" {...register('reviewTitle')} className="form-input" />
          </FormField>

          <FormField label="Detailed Review" error={errors.reviewText?.message}>
            <div className="relative">
              <textarea id="reviewText" rows={5} maxLength={reviewTextMax} placeholder="Tell us more..." {...register('reviewText')} className="form-input resize-none" />
              <span className="absolute bottom-3 right-4 text-xs font-outfit text-navy/40">{charCount} / {reviewTextMax}</span>
            </div>
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="What did you love most?" error={errors.loveMost?.message}>
              <input id="loveMost" type="text" placeholder="e.g. The wave pool" {...register('loveMost')} className="form-input" />
            </FormField>
            <FormField label="What could be improved?" error={errors.improve?.message}>
              <input id="improve" type="text" placeholder="e.g. Food variety" {...register('improve')} className="form-input" />
            </FormField>
          </div>

          <div>
            <label className="font-outfit text-sm font-medium text-navy/80 block mb-3">
              Would you recommend us?
            </label>
            <div className="flex flex-wrap gap-3">
              {RECOMMEND_OPTIONS.map((opt) => (
                <div key={opt.value} className="radio-pill">
                  <input type="radio" id={`recommend-${opt.value}`} value={opt.value} {...register('recommend')} />
                  <label htmlFor={`recommend-${opt.value}`}>{opt.label}</label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="font-outfit text-sm font-medium text-navy/80 block mb-3">
              How did you hear about us?
            </label>
            <div className="flex flex-wrap gap-3">
              {HEAR_ABOUT_OPTIONS.map((opt) => (
                <div key={opt.value} className="radio-pill">
                  <input type="radio" id={`hear-${opt.value}`} value={opt.value} {...register('hearAbout')} />
                  <label htmlFor={`hear-${opt.value}`}>{opt.label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ Consent & Submit ═══════════════════════════════════════════════ */}
      <div className="section-card">
        <div className="flex items-start gap-3 mb-6">
          <input type="checkbox" id="consent" {...register('consent')} className="mt-1 w-5 h-5 rounded border-2 border-gray-300 accent-cyan-accent cursor-pointer flex-shrink-0" />
          <label htmlFor="consent" className="font-outfit text-sm text-navy/70 cursor-pointer leading-relaxed">
            I confirm this review is based on my genuine experience and agree it may be published.
          </label>
        </div>

        <button type="submit" id="submit-review-btn" disabled={isSubmitting} className="submit-btn disabled:opacity-60">
          {isSubmitting ? 'Submitting...' : 'Submit My Review'}
        </button>
      </div>
    </form>
  )
}
