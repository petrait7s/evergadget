export default function PageSkeleton() {
  return (
    <main className="page container page-skeleton" role="status" aria-live="polite" aria-label="Loading page">
      <div className="page-skeleton__intro">
        <span className="skeleton skeleton--eyebrow" />
        <span className="skeleton skeleton--title" />
        <span className="skeleton skeleton--copy" />
      </div>
      <div className="page-skeleton__toolbar">
        <span className="skeleton skeleton--chip" />
        <span className="skeleton skeleton--chip" />
        <span className="skeleton skeleton--chip" />
        <span className="skeleton skeleton--select" />
      </div>
      <div className="page-skeleton__grid" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div className="page-skeleton__card" key={index}>
            <span className="skeleton skeleton--image" />
            <span className="skeleton skeleton--meta" />
            <span className="skeleton skeleton--product-title" />
            <span className="skeleton skeleton--price" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading content</span>
    </main>
  )
}
