import React from 'react';
import { UserTabs } from './tabs/UserTabs';
import { VeterinarianTabs } from './tabs/VeterinarianTabs';

// Para usuários comuns (clientes)
export const UserMainApp = () => <UserTabs />;

// Para veterinários (profissionais)
export const VeterinarianMainApp = ({ route }) => <VeterinarianTabs route={route} />;

// Export padrão para compatibilidade
export default UserTabs;