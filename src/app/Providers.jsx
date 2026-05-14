import { QueryClientProvider } from '@tanstack/react-query';
import { QueryClient } from '../lib/query-client';

export function Providers({ children }) {
	return (
		<QueryClientProvider client={QueryClient}>{children}</QueryClientProvider>
	);
}
