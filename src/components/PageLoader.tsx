export default function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <img src="/assets/logo.svg" alt="" width={56} height={60} />
      <span className="page-loader__bar"><span /></span>
    </div>
  )
}
