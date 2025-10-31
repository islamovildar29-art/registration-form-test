import { useState } from 'react';
import Step1Email from '../components/Step1Email';
import Step2NamePassword from '../components/Step2NamePassword';
import { saveUser } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';
import { useNavigate } from 'react-router-dom';
import Form from '../components/ui/Form';

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ email: '', name: '', password: '' });
  const navigate = useNavigate();

  const nextStep = (email: string) => {
    setFormData(prev => ({ ...prev, email }));
    setStep(2);
  };

  const submit = (name: string, password: string) => {
    const user = {
      id: uuidv4(),
      email: formData.email,
      name,
      password 
    };
    saveUser(user);
    navigate('/users');
  };

  const prevStep = () => setStep(1);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Form title="Регистрация">
        {step === 1 ? (
          <Step1Email onNext={nextStep} initialEmail={formData.email} />
        ) : (
          <Step2NamePassword
            onSubmit={submit}
            onBack={prevStep}
            initialName={formData.name}
            initialPassword={formData.password}
          />
        )}
      </Form>
    </div>
  );
}