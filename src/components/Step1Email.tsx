import { useState } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';
import Checkbox from './ui/Checkbox';

interface Props {
  onNext: (email: string, privacyAccepted: boolean) => void;
  initialEmail: string;
}

export default function Step1Email({ onNext, initialEmail }: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState('');
  const [privacy, setPrivacy] = useState(false);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return setError('Email обязателен');
    if (!validateEmail(email)) return setError('Некорректный email');
    if (!privacy) return alert('Подтвердите политику конфиденциальности');

    setError('');
    onNext(email, privacy);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-2" noValidate>

        <Input
          label="Корпоративный email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Введи почту "
          error={error}
        />

        <Checkbox
          checked={privacy}
          onChange={setPrivacy}
          label={
            <>
              Я подтверждаю согласие с{' '}
              <span className="text-primary font-medium">
                политикой конфиденциальности
              </span>
            </>
          }
        />

      <Button type="submit" className="w-full">
        ПРОДОЛЖИТЬ
      </Button>
      <Button type="submit" variant="secondary" className="mt-1">
          ВОЙТИ
      </Button>

      <div className="text-center">
        <p className="font-montserrat font-medium text-xs leading-4 tracking-normal text-custom-gray">
          Возник вопрос или что-то сломалось?
          <br />
           <span className="text-primary">Вступай в чат и задавай вопрос</span>
        </p>
      </div>
    </form>
  );
}