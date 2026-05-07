'use client'

const img = "url('https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"

const PageNotFound1 = () => {
  return (
    <>
      <section className="page-not-found-1">
  <div className="page-not-found-content">
    
    <span
      className="pnf1-clip page-not-found-404"
      style={{ backgroundImage: img }}
    >
      404
    </span>

    <span
      className="pnf1-clip page-not-found-title"
      style={{ backgroundImage: img }}
    >
      Page Not Found
    </span>

    <div className="page-not-found-divider" />
    
    <a href="/" className="page-not-found-a">
      Return Home
    </a>

  </div>
</section>
    </>
  )
}

export default PageNotFound1
