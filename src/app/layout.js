import './globals.css';
import { AppProvider } from '../context/AppContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'SAWARI — Group Travel, Made Personal',
  description: 'Discover verified coasters, Hiace vans and buses for your next journey across Pakistan.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          <main className="page-content">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
