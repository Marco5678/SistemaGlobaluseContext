import { useAppContext } from '../context/useAppContext'

export function SettingsPanel() {
  const {
    changeLanguage,
    changeRole,
    language,
    theme,
    toggleTheme,
    translations,
    user,
  } = useAppContext()

  return (
    <article className="panel">
      <div className="panel__header">
        <span className="panel__icon">01</span>
        <h2>{translations.settings}</h2>
      </div>

      <div className="field">
        <label>{translations.theme}</label>
        <button className="toggle" type="button" onClick={toggleTheme}>
          <span className={theme === 'light' ? 'toggle__item active' : 'toggle__item'}>
            {translations.light}
          </span>
          <span className={theme === 'dark' ? 'toggle__item active' : 'toggle__item'}>
            {translations.dark}
          </span>
        </button>
      </div>

      <div className="field">
        <label htmlFor="language">{translations.language}</label>
        <select
          id="language"
          value={language}
          onChange={(event) => changeLanguage(event.target.value)}
        >
          <option value="pt-BR">{translations.portuguese}</option>
          <option value="en">{translations.english}</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="role">{translations.accessLevel}</label>
        <select
          id="role"
          value={user.role}
          onChange={(event) => changeRole(event.target.value)}
        >
          <option value="admin">{translations.roleAdmin}</option>
          <option value="editor">{translations.roleEditor}</option>
          <option value="viewer">{translations.roleViewer}</option>
        </select>
      </div>
    </article>
  )
}
