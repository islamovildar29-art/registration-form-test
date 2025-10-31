import { useEffect, useState } from 'react';
import { getUsers } from '../utils/storage';
import { User } from '../types';
import UserList from '../components/UserList';
import Form from '../components/ui/Form';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleDelete = (id: string) => {
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Form title="Зарегистрированные пользователи"className="[&_h1]:text-[32px] [&_h1]:leading-[36px] [&_h1]:max-xs:text-[24px]">
        <UserList users={users} onDelete={handleDelete} />
      </Form>
    </div>
  );
}