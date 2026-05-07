'use client'

const img = "url('https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Zm9yZXN0fGVufDB8fDB8fHwwhttps://images.pexels.com/photos/257897/pexels-photo-257897.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound4 = () => {
  return (
    <section className="page-not-found-4">
      <div className="page-not-found-4-mist" />
      {/* <div className="page-not-found-4-blobs" /> */}

      <div className="page-not-found-4-content page-not-found-4-float">
        <span
          className="page-not-found-4-clip page-not-found-4-404"
          style={{ backgroundImage: img }}
        >
          404
        </span>

        <span
          className="page-not-found-4-clip page-not-found-4-title"
          style={{ backgroundImage: img }}
        >
          Page Not Found
        </span>

        <div className="page-not-found-4-divider">
          {/* <span className="page-not-found-4-icon">🌿</span>
          <div className="page-not-found-4-line" />
          <span className="page-not-found-4-divider-text">
            forest spirit
          </span>
          <div className="page-not-found-4-line" />
          <span className="page-not-found-4-icon">🌿</span> */}
        </div>

        {/* <p className="page-not-found-4-subtext">
          lost among the ancient trees
        </p> */}

        <a href="/" className="page-not-found-4-btn">
          Return Home
        </a>
      </div>
    </section>
  )
}

export default PageNotFound4