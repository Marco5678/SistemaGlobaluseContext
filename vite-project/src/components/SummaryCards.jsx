import { useAppContext } from '../context/useAppContext'

export function SummaryCards() {
  const { language, permissions, theme, translations, user } = useAppContext()

  const summaries = [
    { label: translations.theme, value: translations[theme] },
    { label: translations.language, value: language.toUpperCase() },
    { label: translations.permissions, value: permissions.length },
    { label: translations.accessLevel, value: translations[`role${capitalize(user.role)}`] },
  ]

  return (
    <section className="summary-grid" aria-label="Resumo do contexto global">
      {summaries.map((item) => (
        <article className="summary-card" key={item.label}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </article>
      ))}
    </section>
  )
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}
