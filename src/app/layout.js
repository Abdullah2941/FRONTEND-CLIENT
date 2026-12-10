import './globals.css';
import { AppProvider } from '../context/AppContext';
import Navbar from '../components/Navbar';

export const metadata = { title: 'Sawari Client — Book Verified Coasters, Hiace & Buses' };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
