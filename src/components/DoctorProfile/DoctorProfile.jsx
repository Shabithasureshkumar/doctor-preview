import React from 'react'
import {
  Star,
  Globe2,
  Sparkles,
  IndianRupee,
  Video,
  Building2,
  Calendar,
  Bookmark,
  Share2,
  BadgeCheck,
} from 'lucide-react'

import { doctor } from '../../data/doctor.js'
import doctorImg from '../../assets/images/doctor.png'
import './DoctorProfile.css'

function DoctorProfile() {
  return (
    <section className="doctor-profile">
      <div className="profile-card glass-card">
        <div className="profile-glow" />

        <div className="profile-content">
          <div className="profile-info">
            <div className="profile-heading">
              <h1 className="doctor-name">{doctor.name}</h1>
              <p className="doctor-title">{doctor.title}</p>
              <p className="doctor-credentials">{doctor.credentials}</p>
            </div>

            <div className="badge-row">
              <span className="badge badge-amber">
                <Star size={14} fill="#BB4D00" color="#BB4D00" />
                {doctor.rating} · {doctor.reviewCount.toLocaleString()} Reviews
              </span>

              <span className="badge badge-blue">
                <Globe2 size={14} color="#10BEDC" />
                {doctor.languages}
              </span>

              <span className="badge badge-cyan">
                <Sparkles size={14} color="#10BEDC" />
                {doctor.experience}
              </span>
            </div>

            <div className="info-tiles">
              <div className="info-tile">
                <span className="tile-label">Consultation Fee</span>

                <span className="tile-value">
                  <IndianRupee size={16} />
                  {doctor.fee}
                </span>
              </div>

              <div className="info-tile">
                <span className="tile-label">Video Consult</span>

                <span className="tile-value tile-value--teal">
                  <Video size={16} />
                  Available
                </span>
              </div>

              <div className="info-tile">
                <span className="tile-label">In-Person</span>

                <span className="tile-value tile-value--teal">
                  <Building2 size={16} />
                  Available
                </span>
              </div>
            </div>

            <div className="action-row">
              <button className="btn-primary">
                <Calendar size={16} />
                Book Appointment
              </button>

              <button className="btn-secondary">
                <Bookmark size={16} />
                Save
              </button>

              <button className="btn-secondary">
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>

          <div className="profile-image-wrap">
            <img
              src={doctorImg}
              alt={doctor.name}
              className="profile-image"
            />

            <div className="image-badge image-badge--verified">
              <BadgeCheck size={16} color="#10BEDC" />
              Verified Doctor
            </div>

            <div className="image-badge image-badge--available">
              Available Today
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DoctorProfile