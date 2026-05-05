* {
  box-sizing: border-box;
}

:root {
  --bg: #08111f;
  --bg-soft: #101b2d;
  --card: #132238;
  --card-light: #172a45;
  --text: #f8fafc;
  --muted: #a9b8cf;
  --primary: #70e000;
  --primary-dark: #58b800;
  --secondary: #00b4d8;
  --danger: #ff4d6d;
  --border: rgba(255, 255, 255, 0.12);
  --shadow: 0 20px 40px rgba(0, 0, 0, 0.35);
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: radial-gradient(circle at top, #17324f 0%, var(--bg) 45%, #050914 100%);
  color: var(--text);
  min-height: 100vh;
}

.main-header {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  width: min(1180px, 92%);
  margin: 0 auto;
  padding: 26px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  color: var(--text);
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 800;
}

.nav-links {
  display: flex;
  gap: 22px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  font-weight: 700;
}

.nav-links a:hover {
  color: var(--primary);
}

.hero {
  flex: 1;
  display: grid;
  place-items: center;
  padding: 40px 0 80px;
}

.hero-content {
  width: min(960px, 92%);
  background: linear-gradient(135deg, rgba(19, 34, 56, 0.95), rgba(16, 27, 45, 0.85));
  border: 1px solid var(--border);
  border-radius: 32px;
  box-shadow: var(--shadow);
  padding: clamp(30px, 6vw, 70px);
  text-align: center;
}

.tag {
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-weight: 800;
  font-size: 0.8rem;
  margin: 0 0 12px;
}

.hero h1 {
  font-size: clamp(2.5rem, 7vw, 5.5rem);
  line-height: 1;
  margin: 0 0 22px;
}

.hero p {
  color: var(--muted);
  max-width: 720px;
  margin: 0 auto 28px;
  font-size: 1.12rem;
  line-height: 1.7;
}

main {
  width: min(1180px, 92%);
  margin: 0 auto;
}

.controls-section,
.favorites-section {
  padding: 70px 0;
}

.section-title {
  margin-bottom: 28px;
}

.section-title h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  margin: 0 0 10px;
}

.section-title p {
  color: var(--muted);
  line-height: 1.6;
}

.filters {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 16px;
  align-items: end;
  background: rgba(19, 34, 56, 0.78);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 22px;
  box-shadow: var(--shadow);
  margin-bottom: 28px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  color: var(--muted);
  font-weight: 700;
  font-size: 0.92rem;
}

input,
select {
  width: 100%;
  border: 1px solid var(--border);
  background: #0d1728;
  color: var(--text);
  border-radius: 14px;
  padding: 13px 14px;
  font-size: 1rem;
  outline: none;
}

input:focus,
select:focus {
  border-color: var(--primary);
}

.buttons-group {
  display: flex;
  gap: 10px;
}

.btn {
  border: none;
  border-radius: 14px;
  padding: 13px 18px;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.16s ease, background 0.16s ease, opacity 0.16s ease;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  color: #06101f;
  background: var(--primary);
}

.btn-primary:hover {
  background: var(--primary-dark);
}

.btn-secondary {
  background: var(--card-light);
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-danger {
  background: var(--danger);
  color: white;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

.state-message {
  color: var(--muted);
  margin: 20px 0;
  font-weight: 700;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 22px;
}

.character-card {
  background: linear-gradient(180deg, var(--card), var(--card-light));
  border: 1px solid var(--border);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--shadow);
}

.character-card img {
  width: 100%;
  height: 230px;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 18px;
}

.card-body h3 {
  margin: 0 0 12px;
  font-size: 1.25rem;
}

.info-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid var(--border);
  padding: 9px 0;
  color: var(--muted);
  font-size: 0.95rem;
}

.info-row strong {
  color: var(--text);
  text-align: right;
}

.card-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.status::before {
  content: "";
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--muted);
}

.status.alive::before {
  background: var(--primary);
}

.status.dead::before {
  background: var(--danger);
}

.status.unknown::before {
  background: #fbbf24;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
  margin-top: 34px;
}

#pageInfo {
  color: var(--muted);
  font-weight: 800;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 50;
}

.modal.show {
  display: flex;
}

.modal-content {
  width: min(850px, 96%);
  max-height: 90vh;
  overflow: auto;
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: 28px;
  box-shadow: var(--shadow);
  padding: 26px;
  position: relative;
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--danger);
  color: white;
  border: none;
  font-size: 1.8rem;
  cursor: pointer;
}

.modal-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

.modal-layout img {
  width: 100%;
  border-radius: 22px;
}

.episodes-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.episode-pill {
  background: #0d1728;
  border: 1px solid var(--border);
  color: var(--muted);
  border-radius: 999px;
  padding: 7px 11px;
  font-size: 0.86rem;
}

.empty {
  background: rgba(19, 34, 56, 0.7);
  border: 1px dashed var(--border);
  border-radius: 20px;
  padding: 22px;
  color: var(--muted);
}

.footer {
  text-align: center;
  padding: 34px 20px;
  color: var(--muted);
  border-top: 1px solid var(--border);
  margin-top: 40px;
}

@media (max-width: 900px) {
  .filters {
    grid-template-columns: 1fr 1fr;
  }

  .buttons-group {
    grid-column: 1 / -1;
  }

  .modal-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 620px) {
  .navbar {
    flex-direction: column;
    gap: 16px;
  }

  .filters {
    grid-template-columns: 1fr;
  }

  .buttons-group,
  .card-actions {
    grid-template-columns: 1fr;
  }

  .btn {
    width: 100%;
  }

  .character-card img {
    height: 260px;
  }
}
