import './App.css';
import { Button } from './components/ui/button';
import { LoginForm } from './features/auth/LoginForm';

function App() {
  return (
    <>
      <LoginForm />
      <Button>Start</Button>
    </>
  );
}

export default App;
