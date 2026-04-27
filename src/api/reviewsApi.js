import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || 'https://estateosapi.softarotechnolabs.com'
const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || 'admin123'

const api = axios.create({
  baseURL: BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ─── Attraction ID → Display Label ───────────────────────────────────────────
// These are standard labels for the rides
const ATTRACTION_LABELS = {
  'wave-pool': 'Wave Pool',
  'water-slides': 'Water Slides',
  'lazy-river': 'Lazy River',
  'kids-pool': 'Kids Pool',
  'adult-pool': 'Adult Pool',
  'rain-dance': 'Rain Dance',
  'tube-slides': 'Tube Slides',
  'body-slides': 'Body Slides',
  'splash-pad': 'Splash Pad',
}

/**
 * mapFormToPayload
 * Now that the form uses raw enum values directly, we just map names.
 * All fields are optional as per user request.
 */
export function mapFormToPayload(data) {
  return {
    name: data.fullName || undefined,
    phone: data.mobile || undefined,
    email: data.email || undefined,
    city: data.cityState || undefined,
    ageGroup: data.ageGroup || undefined,
    visitDate: data.visitDate ? new Date(data.visitDate).toISOString() : undefined,
    visitType: data.visitType || undefined,
    groupSize: data.numVisitors || undefined,
    timeSpent: data.timeSpent || undefined,
    ridesEnjoyed: (data.attractions || []).map((id) => ATTRACTION_LABELS[id] || id),
    visitedWithChildren: data.childrenStatus || undefined,
    ratingOverall: data.ratingOverall || undefined,
    ratingRideVariety: data.ratingVariety || undefined,
    ratingThrill: data.ratingThrill || undefined,
    ratingKidsFriendly: data.ratingKidsFriendly || undefined,
    ratingWaitTime: data.ratingWaitTime || undefined,
    ratingCleanliness: data.ratingCleanliness || undefined,
    ratingChangingRooms: data.ratingChangingRooms || undefined,
    ratingFood: data.ratingFood || undefined,
    ratingSeating: data.ratingSeating || undefined,
    ratingValue: data.ratingValue || undefined,
    ratingLifeguard: data.ratingLifeguard || undefined,
    ratingStaff: data.ratingStaff || undefined,
    ratingFirstAid: data.ratingFirstAid || undefined,
    reviewTitle: data.reviewTitle || undefined,
    reviewText: data.reviewText || undefined,
    likedMost: data.loveMost || undefined,
    improvements: data.improve || undefined,
    wouldRecommend: data.recommend || undefined,
    heardFrom: data.hearAbout || undefined,
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────
export const submitReview = (formData) =>
  api.post('/api/reviews', mapFormToPayload(formData))

// ─── Admin API ────────────────────────────────────────────────────────────────
const adminHeaders = { 'x-admin-key': ADMIN_KEY }

export const getReviews = (params = {}) =>
  api.get('/api/reviews', { params })

export const getReviewSummary = () =>
  api.get('/api/reviews/summary')

export const getReviewById = (id) =>
  api.get(`/api/reviews/${id}`)

export const updateReviewStatus = (id, status) =>
  api.patch(`/api/reviews/${id}/status`, { status }, { headers: adminHeaders })

export const deleteReview = (id) =>
  api.delete(`/api/reviews/${id}`, { headers: adminHeaders })
