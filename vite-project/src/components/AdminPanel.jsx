import { useAppContext } from '../context/useAppContext'

export function AdminPanel() {
  const { canManageUsers, translatedPermissions, translations } = useAppContext()

  return (
    <article className="panel">
      <div className="panel__header">
        <span className="panel__icon">03</span>
        <h2>{translations.adminArea}</h2>
      </div>

      <div className={canManageUsers ? 'status status--success' : 'status status--blocked'}>
        {canManageUsers ? translations.adminEnabled : translations.adminBlocked}
      </div>

      <ul className="permission-list">
        {translatedPermissions.map((permission) => (
          <li key={permission.code}>{permission.label}</li>
        ))}
      </ul>
    </article>
  )
}
