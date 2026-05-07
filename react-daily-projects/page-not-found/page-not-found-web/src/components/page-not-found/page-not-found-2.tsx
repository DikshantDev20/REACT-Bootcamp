'use client'

const img =
  "url('https://images.pexels.com/photos/1295138/pexels-photo-1295138.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound2 = () => {
  return (
    <section className="page-not-found-2">
      <div className="page-not-found-2-wave" />
      <div className="page-not-found-2-lines" />

      <div className="page-not-found-2-content">
        <span
          className="page-not-found-2-clip page-not-found-2-404"
          style={{ backgroundImage: img }}
        >
          404
        </span>

        <span
          className="page-not-found-2-clip page-not-found-2-title"
          style={{ backgroundImage: img }}
        >
          Page Not Found
        </span>

        <div className="page-not-found-2-divider">
          <div className="page-not-found-2-line" />
          {/* <span className="page-not-found-2-divider-text">
            ocean current
          </span>
          <div className="page-not-found-2-line reverse" /> */}
        </div>

        {/* <p className="page-not-found-2-subtext">
          the page drifted out to sea
        </p> */}

        <a href="/" className="page-not-found-2-btn">
          Return Home
        </a>
      </div>
    </section>
  )
}

export default PageNotFound2