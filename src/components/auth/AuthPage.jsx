import FormPanel from './FormPanel';
import HeroPanel from './HeroPanel';

export default function AuthPage(props) {
  return (
    <main className="auth-page">
      <HeroPanel />
      <FormPanel {...props} />
    </main>
  );
}
