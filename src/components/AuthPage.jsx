import HeroPanel from './HeroPanel';
import FormPanel from './FormPanel';

export default function AuthPage(props) {
  return (
    <main className="auth-page">
      <HeroPanel />
      <FormPanel {...props} />
    </main>
  );
}
