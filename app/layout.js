import '../styles/globals.scss';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Wei Xu - Software Engineering Manager',
  description: 'Wei Xu, Software Engineering Manager and recreational writer based in NYC. Full stack web development, machine learning, and CI/CD.',
  icons: {
    icon: '/images/favicon-black.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
