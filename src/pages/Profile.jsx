import { useState } from 'react'
import './Profile.css'

function Profile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    bio: 'Passionate note-taker and organizer of thoughts.',
    avatar: '👤'
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsEditing(false)
    alert('Profile updated successfully!')
  }

  return (
    <div className="profile">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account settings and preferences</p>
        </div>

        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="avatar-section">
              <div className="avatar">{user.avatar}</div>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          </div>

          <div className="profile-main">
            <div className="profile-card">
              <div className="card-header">
                <h3>Personal Information</h3>
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="edit-btn"
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={user.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={user.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      id="bio"
                      name="bio"
                      value={user.bio}
                      onChange={handleChange}
                      disabled={!isEditing}
                      rows="4"
                      placeholder="Tell us a little about yourself..."
                    ></textarea>
                  </div>
                </div>

                {isEditing && (
                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </div>
                )}
              </form>
            </div>

            <div className="stats-grid">
              <div className="stat-item">
                <h4>Total Notes</h4>
                <p className="stat-number">24</p>
              </div>
              <div className="stat-item">
                <h4>Categories</h4>
                <p className="stat-number">5</p>
              </div>
              <div className="stat-item">
                <h4>Member Since</h4>
                <p className="stat-text">Jan 2024</p>
              </div>
              <div className="stat-item">
                <h4>Last Active</h4>
                <p className="stat-text">Today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile