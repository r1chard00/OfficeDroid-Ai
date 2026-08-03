export default function PageStub({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50 mb-1">{title}</h1>
      <p className="text-neutral-500 mb-6">{description}</p>
      <div className="rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 p-8 text-center text-neutral-400">
        Coming soon
      </div>
    </div>
  )
}
