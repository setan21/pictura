import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Inter } from '@next/font/google';
import { cn } from 'clsx';
import { ToastContainer } from 'sonner';
import { ThemeProvider } from 'next-themes';
import { darkTheme, lightTheme } from '../theme';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Pictura</title>
      </Head>
      <ThemeProvider value={{ darkTheme, lightTheme }}>
        <Component {...pageProps} />
      </ThemeProvider>
      <ToastContainer />
    </>
  );
}

export default MyApp;