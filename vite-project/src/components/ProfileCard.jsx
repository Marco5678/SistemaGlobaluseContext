import { useAppContext } from '../context/useAppContext'

export function ProfileCard() {
  const { canEdit, translations, user } = useAppContext()

  return (
    <article className="panel profile">
      <div className="panel__header">
        <span className="panel__icon">02</span>
        <h2>{translations.userProfile}</h2>
      </div>

      <div className="profile__avatar">{user.name.slice(0, 1)}</div>
      <div>
        <p className="profile__label">{translations.currentUser}</p>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>

      <div className="status status--info">
        {canEdit ? translations.canEdit : translations.readOnly}
      </div>
    </article>
  )
}
