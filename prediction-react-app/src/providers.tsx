import { MiniKitProvider } from '@coinbase/onchainkit/minikit';
import { WagmiConfig } from 'wagmi';
import { baseSepolia } from 'viem/chains';
import { ReactNode } from 'react';
import { config } from './config/wagmi';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiConfig config={config}>
      <MiniKitProvider
        apiKey={process.env.REACT_APP_ONCHAINKIT_API_KEY || ''}
        chain={baseSepolia}
        config={{
          appearance: {
            mode: 'auto',
            theme: 'snake',
            name: process.env.REACT_APP_ONCHAINKIT_PROJECT_NAME || 'Prediction Market',
            logo: process.env.REACT_APP_ICON_URL || '',
          },
        }}
      >
        {children}
      </MiniKitProvider>
    </WagmiConfig>
  );
}
