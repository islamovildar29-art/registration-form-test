import { User } from '../types';
import { deleteUser } from '../utils/storage';
import Button from './ui/Button';
import { Link } from 'react-router-dom';

interface UserListProps {
  users: User[];
  onDelete: (id: string) => void;
}

export default function UserList({ users, onDelete }: UserListProps) {
  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <Link
          to="/"
          className="text-primary hover:underline font-medium transition"
        >
          + Добавить
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <p className="text-custom-gray text-center py-12">
            Нет зарегистрированных пользователей
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center p-4 border border-secondary rounded-xl"
            >
              <div className="space-y-1">
                <p className="font-semibold text-secondary-dark text-lg">{user.name}</p>
                <p className="text-sm text-custom-gray truncate">{user.email}</p>
              </div>
              <Button
                variant="danger"
                onClick={() => {
                  onDelete(user.id);
                  deleteUser(user.id);
                }}
                className="max-w-[100px]"
              >
                Удалить
              </Button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}