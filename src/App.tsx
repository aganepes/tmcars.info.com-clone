import Router from '@/routes';
import { Theme } from '@radix-ui/themes';
import { ThemeProvider } from "next-themes";
import '@/i18n';

function App() {
  return (
    <ThemeProvider attribute="class">
      <Theme>
        <Router />
      </Theme>
    </ThemeProvider>
  )
}

export default App;