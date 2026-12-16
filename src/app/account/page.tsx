'use client'

import {
  Calendar,
  Camera,
  Check,
  Copy,
  Edit3,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import React, { ReactNode, useState } from 'react'

interface UserProfile {
  id: string
  fullName: string
  username: string
  email: string
  emailVerified: boolean
  phone: string
  location: string
  timezone: string
  bio: string
  role: string
  plan: string
  joinedDate: string
  avatarUrl: string
}

export default function AccountDashboardPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [copiedId, setCopiedId] = useState(false)

  const [profile, setProfile] = useState<UserProfile>({
    id: 'usr_98a7f62c41e0',
    fullName: 'Elena Vance',
    username: 'elena.vance',
    email: 'elena.vance@example.com',
    emailVerified: true,
    phone: '+1 (212) 555-0194',
    location: 'New York, NY',
    timezone: 'EST (UTC-5)',
    bio: 'Product designer focused on clean interfaces, design systems, and accessible web applications.',
    role: 'Lead Designer',
    plan: 'Pro Plan',
    joinedDate: 'October 14, 2023',
    avatarUrl: 'https://unsplash.com',
  })

  const [formData, setFormData] = useState<UserProfile>(profile)

  const handleCopyId = () => {
    navigator.clipboard.writeText(profile.id)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), 2000)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setProfile(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData(profile)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Page Title */}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Account Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal profile, contact details, and workspace
            preferences.
          </p>
        </div>

        {/* Identity Hero Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {/* Avatar with Hover Overlay */}
              <div className="relative group shrink-0">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-slate-50"
                />
                <button
                  type="button"
                  aria-label="Change avatar"
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/50 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              {/* Primary Identity */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl font-semibold text-slate-900">
                    {profile.fullName}
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Sparkles className="w-3 h-3" />
                    {profile.plan}
                  </span>
                </div>

                <p className="text-sm text-slate-500 font-medium">
                  @{profile.username} &middot; {profile.role}
                </p>

                <div className="flex items-center gap-2 pt-0.5 text-xs text-slate-500">
                  <span>{profile.email}</span>
                  {profile.emailVerified && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Toggle */}
            <div className="self-start sm:self-center">
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4 text-slate-500" />
                  Edit Profile
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-3.5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    form="profile-form"
                    className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Two-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left/Main Column: Personal & Contact Details */}
          <form
            id="profile-form"
            onSubmit={handleSave}
            className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-base font-semibold text-slate-900">
                Personal Information
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Your public display details and primary contact methods.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <DetailField
                icon={<User className="w-4 h-4 text-slate-400" />}
                label="Full Name"
                value={profile.fullName}
                isEditing={isEditing}
                inputValue={formData.fullName}
                onChange={(val) => setFormData({ ...formData, fullName: val })}
              />

              {/* Username */}
              <DetailField
                icon={
                  <span className="text-slate-400 text-sm font-medium">@</span>
                }
                label="Username"
                value={profile.username}
                isEditing={isEditing}
                inputValue={formData.username}
                onChange={(val) => setFormData({ ...formData, username: val })}
              />

              {/* Email */}
              <DetailField
                icon={<Mail className="w-4 h-4 text-slate-400" />}
                label="Email Address"
                value={profile.email}
                isEditing={isEditing}
                type="email"
                inputValue={formData.email}
                onChange={(val) => setFormData({ ...formData, email: val })}
              />

              {/* Phone */}
              <DetailField
                icon={<Phone className="w-4 h-4 text-slate-400" />}
                label="Phone Number"
                value={profile.phone}
                isEditing={isEditing}
                type="tel"
                inputValue={formData.phone}
                onChange={(val) => setFormData({ ...formData, phone: val })}
              />

              {/* Location */}
              <DetailField
                icon={<MapPin className="w-4 h-4 text-slate-400" />}
                label="Location"
                value={profile.location}
                isEditing={isEditing}
                inputValue={formData.location}
                onChange={(val) => setFormData({ ...formData, location: val })}
              />

              {/* Timezone */}
              <DetailField
                icon={<Globe className="w-4 h-4 text-slate-400" />}
                label="Timezone"
                value={profile.timezone}
                isEditing={isEditing}
                inputValue={formData.timezone}
                onChange={(val) => setFormData({ ...formData, timezone: val })}
              />
            </div>

            {/* Bio (Full Width) */}
            <div className="pt-2">
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
                Bio
              </label>
              {isEditing ? (
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none transition-colors"
                />
              ) : (
                <p className="text-sm text-slate-700 leading-relaxed">
                  {profile.bio}
                </p>
              )}
            </div>
          </form>

          {/* Right Column: Account Metadata & Security Snapshot */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-5">
              <div className="border-b border-slate-100 pb-3.5">
                <h3 className="text-base font-semibold text-slate-900">
                  Account Metadata
                </h3>
              </div>

              {/* Copyable User ID */}
              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                  User ID
                </span>
                <div className="flex items-center justify-between bg-slate-50 border border-slate-200/70 rounded-xl px-3 py-2">
                  <code className="text-xs font-mono text-slate-700">
                    {profile.id}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                    title="Copy User ID"
                  >
                    {copiedId ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Member Since */}
              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-slate-400 mt-0.5" />
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                    Member Since
                  </span>
                  <span className="text-sm font-medium text-slate-800 mt-0.5 block">
                    {profile.joinedDate}
                  </span>
                </div>
              </div>

              {/* Security Status */}
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5" />
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                    Two-Factor Auth
                  </span>
                  <span className="text-sm font-medium text-emerald-700 mt-0.5 block">
                    Enabled (Authenticator App)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* Reusable Field Component */
function DetailField({
  icon,
  label,
  value,
  isEditing,
  inputValue,
  onChange,
  type = 'text',
}: {
  icon: ReactNode
  label: string
  value: string
  isEditing: boolean
  inputValue: string
  onChange: (value: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
        {icon}
        {label}
      </label>
      {isEditing ? (
        <input
          type={type}
          value={inputValue}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none transition-colors"
        />
      ) : (
        <p className="text-sm font-medium text-slate-900">{value}</p>
      )}
    </div>
  )
}
