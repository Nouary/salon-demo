import '@fontsource-variable/cormorant';
import '@fontsource-variable/cormorant/wght-italic.css';
import '@fontsource-variable/jost';
import './globals.css';
import Shell from '../components/Shell';

export const metadata = { title: 'Éclat de Rose | Démo', robots: { index: false } };

export default function Layout({ children }) {
  return (<html lang="fr"><body><Shell>{children}</Shell></body></html>);
}
