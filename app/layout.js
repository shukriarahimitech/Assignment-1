import "./globals.css";
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';



export const metadata = {
  title: ' Remote Team Workspace',
  description: 'A modern web application where remote teams can manage projects, tasks, meetings, and collaboration in one place',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">
          {children}
        </main>
        <Footer />
        </body>
    </html>
  );
}

