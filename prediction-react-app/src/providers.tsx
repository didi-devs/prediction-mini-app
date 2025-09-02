import { ReactNode } from 'react';

// Placeholder provider for UI development
interface ProvidersProps {
  children: ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return <>{children}</>;
};
