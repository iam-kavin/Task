import { AlertCircle, Users as UsersIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { UserCard } from "../components/UserCard";
import { fetchWithDelay } from "../utils/fetchWithDelay";
import { User } from "../types";
import LoaderComponent from "../components/LoaderComponent";

export const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadUsers = async () => {
      try {
        const result = await fetchWithDelay<User[]>("/data/users.json");
        if (isActive) {
          setUsers(result);
          setError(null);
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      isActive = false;
    };
  }, []);

  if (loading) {
    return <LoaderComponent title="Loading Users..." />;
  }

  if (error) {
    return (
      <div className="state-card error">
        <AlertCircle size={28} aria-hidden="true" />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="panel">
      <header className="panel-header">
        <div>
          <p className="eyebrow icon-text">
            <UsersIcon size={16} aria-hidden="true" />
            All users
          </p>
          <h2>Pick a user to explore their posts</h2>
        </div>
      </header>

      <div className="users-grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
};
