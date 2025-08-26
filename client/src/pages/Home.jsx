export default function Home() {
  const hero = {
    title: '🎬 Movie Reco',
    subtitle: 'Login, cari film favorit dari TMDb, simpan koleksi kamu, dan dapatkan rekomendasi cerdas dari AI.',
    btnText: '🚀 Get Started',
    btnLink: '/login'
  }

  const features = [
    {
      icon: '🔑',
      title: 'Login & Register',
      text: 'Buat akun untuk menyimpan daftar film dan mendapatkan akses penuh.',
      color: 'text-primary'
    },
    {
      icon: '🎥',
      title: 'Cari Film',
      text: 'Telusuri ribuan film langsung dari TMDb dan tambahkan ke koleksi kamu.',
      color: 'text-success'
    },
    {
      icon: '🤖',
      title: 'Rekomendasi AI',
      text: 'Dapatkan rekomendasi personal berdasarkan film yang kamu sukai.',
      color: 'text-danger'
    }
  ]

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className={`display-4 fw-bold ${hero.color || 'text-primary'}`}>
          {hero.title}
        </h1>
        <p className="lead text-muted">
          {hero.subtitle.split('TMDb').map((part, i) => 
            i === 1 ? <span key={i} className="fw-semibold">TMDb</span> : part
          )}
        </p>
        <a href={hero.btnLink} className="btn btn-dark btn-lg px-4 mt-3 shadow-sm">
          {hero.btnText}
        </a>
      </div>

      {/* Features Section */}
      <div className="row text-center g-4">
        {features.map((f, i) => (
          <div className="col-md-4" key={i}>
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className={`card-title ${f.color} fw-bold`}>
                  {f.icon} {f.title}
                </h5>
                <p className="card-text text-muted">{f.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
