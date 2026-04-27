import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import {
  getReviews,
  getReviewSummary,
  getReviewById,
  updateReviewStatus,
  deleteReview,
} from '../api/reviewsApi'
import toast from 'react-hot-toast'

// ─── Helpers ──────────────────────────────────────────────────────────────────
function StarDisplay({ value }) {
  const val = parseFloat(value) || 0
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={s <= Math.round(val) ? '#f0b429' : 'none'}
          stroke={s <= Math.round(val) ? '#f0b429' : '#d1d5db'}
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-navy/60 font-outfit">{val > 0 ? val.toFixed(1) : '—'}</span>
    </div>
  )
}

function StatusBadge({ status }) {
  const map = {
    approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    rejected: 'bg-red-100 text-red-600 border-red-200',
    pending: 'bg-amber-100 text-amber-700 border-amber-200',
  }
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-outfit font-medium border capitalize ${
        map[status] || 'bg-gray-100 text-gray-600 border-gray-200'
      }`}
    >
      {status || 'pending'}
    </span>
  )
}

function StatCard({ label, value, sub, color }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <p className="font-outfit text-xs text-navy/40 uppercase tracking-widest mb-1">{label}</p>
      <p className={`font-playfair text-3xl font-bold ${color || 'text-navy'}`}>{value ?? '—'}</p>
      {sub && <p className="font-outfit text-xs text-navy/50 mt-1">{sub}</p>}
    </div>
  )
}

// ─── Confirmation Modal ───────────────────────────────────────────────────────
function ConfirmationModal({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Delete', loading = false }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: 'rgba(6,24,46,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <h3 className="font-playfair text-xl font-bold text-navy mb-2">{title}</h3>
          <p className="font-outfit text-sm text-navy/50 leading-relaxed">
            {message}
          </p>
        </div>
        <div className="flex border-t border-gray-100">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-4 font-outfit font-semibold text-sm text-navy/40 hover:bg-gray-50 transition-colors border-r border-gray-100 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 py-4 font-outfit font-semibold text-sm text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Review Detail Modal ──────────────────────────────────────────────────────
function ReviewModal({ review, onClose, onStatusChange, onTriggerDelete }) {
  const [statusLoading, setStatusLoading] = useState(false)

  const handleStatus = async (status) => {
    setStatusLoading(true)
    try {
      await updateReviewStatus(review.id, status)
      toast.success(`Review marked as ${status}`)
      onStatusChange(review.id, status)
      onClose()
    } catch {
      toast.error('Failed to update status')
    } finally {
      setStatusLoading(false)
    }
  }

  const field = (label, value) =>
    value ? (
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-xs text-navy/40 uppercase tracking-wider">{label}</span>
        <span className="font-outfit text-sm text-navy/80">{Array.isArray(value) ? value.join(', ') : value}</span>
      </div>
    ) : null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(6,24,46,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div>
            <h3 className="font-playfair text-xl font-semibold text-navy">
              {review.reviewTitle || 'Review Details'}
            </h3>
            <p className="font-outfit text-sm text-navy/50 mt-0.5">
              by {review.name} &bull; {review.city}
            </p>
          </div>
          <button onClick={onClose} className="text-navy/30 hover:text-navy transition-colors p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          <div className="flex items-center justify-between bg-bluebg rounded-xl p-4">
            <div>
              <p className="font-outfit text-xs text-navy/40 uppercase tracking-widest mb-1">Overall Rating</p>
              <StarDisplay value={review.ratingOverall} />
            </div>
            <StatusBadge status={review.status} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {field('Visit Date', review.visitDate ? new Date(review.visitDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : null)}
            {field('Visit Type', review.visitType)}
            {field('Group Size', review.groupSize)}
            {field('Time Spent', review.timeSpent)}
            {field('Age Group', review.ageGroup)}
            {field('Phone', review.phone)}
            {field('Email', review.email)}
            {field('Children Status', review.visitedWithChildren)}
          </div>

          {review.ridesEnjoyed?.length > 0 && (
            <div>
              <p className="font-outfit text-xs text-navy/40 uppercase tracking-wider mb-2">Rides Enjoyed</p>
              <div className="flex flex-wrap gap-2">
                {review.ridesEnjoyed.map((r) => (
                  <span key={r} className="px-3 py-1 rounded-full bg-cyan-accent/10 text-cyan-dark text-xs font-outfit border border-cyan-accent/20">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}

          {review.reviewText && (
            <div className="bg-bluebg rounded-xl p-4">
              <p className="font-outfit text-xs text-navy/40 uppercase tracking-wider mb-2">Review</p>
              <p className="font-outfit text-sm text-navy/75 leading-relaxed">{review.reviewText}</p>
            </div>
          )}

          <div>
            <p className="font-outfit text-xs text-navy/40 uppercase tracking-wider mb-3">Detailed Ratings</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Ride Variety', review.ratingRideVariety],
                ['Thrill', review.ratingThrill],
                ['Kids Friendly', review.ratingKidsFriendly],
                ['Wait Times', review.ratingWaitTime],
                ['Cleanliness', review.ratingCleanliness],
                ['Changing Rooms', review.ratingChangingRooms],
                ['Food Quality', review.ratingFood],
                ['Seating', review.ratingSeating],
                ['Value for Money', review.ratingValue],
                ['Lifeguard', review.ratingLifeguard],
                ['Staff', review.ratingStaff],
                ['First Aid', review.ratingFirstAid],
              ]
                .filter(([, v]) => v !== null && v !== undefined)
                .map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                    <span className="font-outfit text-xs text-navy/60">{label}</span>
                    <StarDisplay value={val} />
                  </div>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {field('Liked Most', review.likedMost)}
            {field('Improvements', review.improvements)}
            {field('Would Recommend', review.wouldRecommend)}
            {field('Heard From', review.heardFrom)}
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex items-center gap-3 flex-wrap">
          <button onClick={() => handleStatus('approved')} disabled={statusLoading || review.status === 'approved'} className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-outfit font-semibold text-sm transition-colors disabled:opacity-40">Approve</button>
          <button onClick={() => handleStatus('rejected')} disabled={statusLoading || review.status === 'rejected'} className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-outfit font-semibold text-sm transition-colors disabled:opacity-40">Reject</button>
          <button onClick={() => onTriggerDelete(review.id)} className="py-2.5 px-5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-outfit font-semibold text-sm transition-colors">Delete</button>
        </div>
      </div>
    </div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const { logout } = useAuth()
  const [summary, setSummary] = useState(null)
  const [reviews, setReviews] = useState([])
  const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 1 })
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({ page: 1, limit: 10, min_rating: '', sort: 'date' })
  const [selectedReview, setSelectedReview] = useState(null)
  const [loadingDetail, setLoadingDetail] = useState(false)

  // Delete Confirmation State
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const fetchSummary = useCallback(async () => {
    try {
      const res = await getReviewSummary()
      setSummary(res.data?.data || res.data)
    } catch {
      toast.error('Could not load summary')
    }
  }, [])

  const fetchReviews = useCallback(async (f) => {
    setLoading(true)
    try {
      const params = { page: f.page, limit: f.limit, sort: f.sort }
      if (f.min_rating) params.min_rating = f.min_rating
      const res = await getReviews(params)
      const data = res.data?.data || res.data
      setReviews(data.reviews || [])
      setPagination({
        page: data.currentPage || f.page,
        total: data.totalReviews || 0,
        totalPages: data.totalPages || 1,
      })
    } catch {
      toast.error('Could not load reviews')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSummary()
    fetchReviews(filters)
  }, [filters, fetchSummary, fetchReviews])

  const openDetail = async (id) => {
    setLoadingDetail(true)
    try {
      const res = await getReviewById(id)
      setSelectedReview(res.data?.review || res.data?.data || res.data)
    } catch {
      toast.error('Could not load review details')
    } finally {
      setLoadingDetail(false)
    }
  }

  const handleStatusChange = (id, status) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    fetchSummary()
  }

  const executeDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    try {
      await deleteReview(deleteTarget)
      toast.success('Review deleted successfully')
      setReviews((prev) => prev.filter((r) => r.id !== deleteTarget))
      if (selectedReview?.id === deleteTarget) setSelectedReview(null)
      fetchSummary()
    } catch {
      toast.error('Failed to delete review')
    } finally {
      setIsDeleting(false)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="min-h-screen bg-bluebg pb-20">
      <div className="bg-navy sticky top-0 z-40 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-playfair font-bold text-xl text-gold">Kingdom</span>
            <span className="text-white/20">|</span>
            <span className="font-outfit text-sm text-white/60">Admin Dashboard</span>
          </div>
          <button onClick={logout} className="font-outfit text-sm text-white/50 hover:text-white transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        {/* Stats Row */}
        <div>
          <h2 className="font-playfair text-xl font-semibold text-navy mb-4">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard label="Total Reviews" value={summary?.totalReviews} color="text-navy" />
            <StatCard label="Avg Overall" value={summary?.averageRatings?.avgOverall ? parseFloat(summary.averageRatings.avgOverall).toFixed(1) : '—'} sub="out of 5.0" color="text-gold" />
            <StatCard label="Ride Quality" value={summary?.averageRatings?.avgRideVariety ? parseFloat(summary.averageRatings.avgRideVariety).toFixed(1) : '—'} sub="Variety avg" color="text-cyan-accent" />
            <StatCard label="Staff/Safety" value={summary?.averageRatings?.avgStaff ? parseFloat(summary.averageRatings.avgStaff).toFixed(1) : '—'} sub="Staff avg" color="text-emerald-600" />
          </div>
        </div>

        {/* Charts/Breakdown Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-playfair text-lg font-semibold text-navy mb-6">Rating Breakdown</h3>
            <div className="flex flex-col gap-4">
              {[5, 4, 3, 2, 1].map((star) => {
                const item = summary?.ratingBreakdown?.find(b => b.rating === star)
                const count = item ? parseInt(item.count) : 0
                const total = summary?.totalReviews || 1
                const percent = (count / total) * 100
                return (
                  <div key={star} className="flex items-center gap-4">
                    <span className="w-12 font-outfit text-xs text-navy/60 font-medium">{star} Stars</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gold rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="w-8 font-outfit text-xs text-navy/40 text-right">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-playfair text-lg font-semibold text-navy mb-6">Most Enjoyed Rides</h3>
            <div className="flex flex-wrap gap-2">
              {summary?.mostEnjoyedRides?.rows?.slice(0, 10).map((r) => (
                <div key={r.ride} className="flex items-center gap-2 px-4 py-2 bg-bluebg rounded-xl border border-gray-100">
                  <span className="font-outfit text-sm text-navy/80 font-medium">{r.ride}</span>
                  <span className="px-2 py-0.5 bg-cyan-accent text-white rounded-lg text-[10px] font-bold">{r.count}</span>
                </div>
              ))}
              {!summary?.mostEnjoyedRides?.rows?.length && <p className="text-navy/30 text-sm font-outfit">No ride data available</p>}
            </div>
          </div>
        </div>

        {/* Reviews Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
            <h2 className="font-playfair text-lg font-semibold text-navy">Review Management</h2>
            <div className="flex flex-wrap items-center gap-3">
              <select value={filters.min_rating} onChange={(e) => setFilters(f => ({ ...f, min_rating: e.target.value, page: 1 }))} className="text-sm font-outfit text-navy/70 border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-cyan-accent">
                <option value="">All Ratings</option>
                {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n}+ Stars</option>)}
              </select>
              <select value={filters.sort} onChange={(e) => setFilters(f => ({ ...f, sort: e.target.value, page: 1 }))} className="text-sm font-outfit text-navy/70 border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-cyan-accent">
                <option value="date">Latest First</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-bluebg">
                <tr>
                  {['Reviewer', 'Visit Details', 'Overall', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 font-outfit text-xs font-semibold text-navy/40 uppercase tracking-widest">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr><td colSpan="5" className="py-20 text-center text-navy/30">Loading reviews...</td></tr>
                ) : reviews.length === 0 ? (
                  <tr><td colSpan="5" className="py-20 text-center text-navy/30">No reviews found</td></tr>
                ) : (
                  reviews.map((r) => (
                    <tr key={r.id} className="hover:bg-bluebg/30 transition-colors group">
                      <td className="px-5 py-4">
                        <p className="font-outfit font-semibold text-navy text-sm">{r.name}</p>
                        <p className="font-outfit text-xs text-navy/40">{r.city} &bull; {r.phone}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-outfit text-sm text-navy/70">{r.visitType}</p>
                        <p className="font-outfit text-[11px] text-navy/40">{r.visitDate ? new Date(r.visitDate).toLocaleDateString() : '—'}</p>
                      </td>
                      <td className="px-5 py-4"><StarDisplay value={r.ratingOverall} /></td>
                      <td className="px-5 py-4"><StatusBadge status={r.status} /></td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => openDetail(r.id)} className="p-2 bg-bluebg text-cyan-accent rounded-lg hover:bg-cyan-accent hover:text-white transition-all shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg></button>
                          <button onClick={() => setDeleteTarget(r.id)} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all shadow-sm"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
              <span className="text-xs font-outfit text-navy/40">Page {pagination.page} of {pagination.totalPages}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => setFilters(f => ({ ...f, page: f.page - 1 }))} disabled={filters.page <= 1} className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm disabled:opacity-30">Prev</button>
                <button onClick={() => setFilters(f => ({ ...f, page: f.page + 1 }))} disabled={filters.page >= pagination.totalPages} className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm disabled:opacity-30">Next</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedReview && (
        <ReviewModal
          review={selectedReview}
          onClose={() => setSelectedReview(null)}
          onStatusChange={handleStatusChange}
          onTriggerDelete={(id) => setDeleteTarget(id)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!deleteTarget}
        title="Confirm Deletion"
        message="Are you sure you want to delete this review? This action cannot be undone and the review will be permanently removed."
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={isDeleting}
      />
    </div>
  )
}
