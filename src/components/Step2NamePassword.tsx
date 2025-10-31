import { useState } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';

interface Props {
  onSubmit: (name: string, password: string) => void;
  onBack: () => void;
  initialName: string;
  initialPassword: string;
}

export default function Step2NamePassword({ onSubmit, onBack, initialName, initialPassword }: Props) {
  const [name, setName] = useState(initialName);
  const [password, setPassword] = useState(initialPassword);
  const [errors, setErrors] = useState({ name: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: '', password: '' };

    if (!name) newErrors.name = 'Имя обязательно';
    if (!password) newErrors.password = 'Пароль обязателен';
    else if (password.length < 6) newErrors.password = 'Минимум 6 символов';

    setErrors(newErrors);

    if (!newErrors.name && !newErrors.password) {
      onSubmit(name, password);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between gap-2">
        <Input
          label="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Иван Иванов"
          error={errors.name}
        />
        <Input
          label="Пароль"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••"
          error={errors.password}
        />

        <Button type="button" onClick={onBack} variant="secondary" className="mt-1">
          НАЗАД
        </Button>
        <Button type="submit" className="mt-1">
          ЗАРЕГИСТРИРОВАТЬСЯ
        </Button>
    </form>
  );
}