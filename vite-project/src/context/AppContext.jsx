import { useMemo, useState } from 'react'
import { AppContext } from './AppContextValue'

const dictionary = {
  'pt-BR': {
    title: 'Painel Global',
    subtitle:
      'Controla tema, idioma, perfil e permissões a partir de um único Provider.',
    theme: 'Tema',
    language: 'Idioma',
    permissions: 'Permissões',
    userProfile: 'Perfil do usuário',
    adminArea: 'Área administrativa',
    settings: 'Configurações',
    light: 'Claro',
    dark: 'Escuro',
    portuguese: 'Português',
    english: 'Inglês',
    currentUser: 'Usuário atual',
    accessLevel: 'Nível de acesso',
    roleAdmin: 'Administrador',
    roleEditor: 'Editor',
    roleViewer: 'Visitante',
    adminEnabled: 'Acesso administrativo liberado',
    adminBlocked: 'Acesso administrativo bloqueado',
    canEdit: 'Pode editar conteúdos',
    readOnly: 'Somente leitura',
    permissionDashboard: 'Painel',
    permissionEdit: 'Editar',
    permissionDelete: 'Excluir',
    permissionUsers: 'Usuários',
  },
  en: {
    title: 'Global Dashboard',
    subtitle:
      'Control theme, language, profile, and permissions from a single Provider.',
    theme: 'Theme',
    language: 'Language',
    permissions: 'Permissions',
    userProfile: 'User profile',
    adminArea: 'Admin area',
    settings: 'Settings',
    light: 'Light',
    dark: 'Dark',
    portuguese: 'Portuguese',
    english: 'English',
    currentUser: 'Current user',
    accessLevel: 'Access level',
    roleAdmin: 'Administrator',
    roleEditor: 'Editor',
    roleViewer: 'Viewer',
    adminEnabled: 'Administrative access enabled',
    adminBlocked: 'Administrative access blocked',
    canEdit: 'Can edit content',
    readOnly: 'Read only',
    permissionDashboard: 'Dashboard',
    permissionEdit: 'Edit',
    permissionDelete: 'Delete',
    permissionUsers: 'Users',
  },
}

const rolePermissions = {
  admin: ['dashboard', 'edit', 'delete', 'users'],
  editor: ['dashboard', 'edit'],
  viewer: ['dashboard'],
}

const permissionTranslationKeys = {
  dashboard: 'permissionDashboard',
  edit: 'permissionEdit',
  delete: 'permissionDelete',
  users: 'permissionUsers',
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [language, setLanguage] = useState('pt-BR')
  const [user, setUser] = useState({
    name: 'Marco Júnior',
    email: 'marcojunior@gmail.com',
    role: 'admin',
  })

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage)
  }

  const changeRole = (role) => {
    setUser((currentUser) => ({ ...currentUser, role }))
  }

  const value = useMemo(() => {
    const permissions = rolePermissions[user.role]
    const translations = dictionary[language]
    const translatedPermissions = permissions.map((permission) => ({
      code: permission,
      label: translations[permissionTranslationKeys[permission]],
    }))

    return {
      theme,
      language,
      user,
      permissions,
      translatedPermissions,
      translations,
      toggleTheme,
      changeLanguage,
      changeRole,
      canEdit: permissions.includes('edit'),
      canManageUsers: permissions.includes('users'),
    }
  }, [language, theme, user])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
