import { ArrowRight, Building2, Globe, Mail, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OverflowTooltip } from './OverflowTooltip';
import { User } from '../types';

type Props = {
  user: User;
};

export const UserCard = ({ user }: Props) => (
  <article className="user-card">
    <header className="user-card-header">
      <span className="avatar-icon" aria-hidden="true">
        <UserRound size={22} strokeWidth={1.5} />
      </span>
      <div className="user-card-header-text">
        <h3>
          <OverflowTooltip title={user.name} className="text-truncate">
            {user.name}
          </OverflowTooltip>
        </h3>
        <p className="user-email icon-text">
          <Mail size={16} aria-hidden="true" />
          <OverflowTooltip title={user.email} className="text-truncate">
            {user.email}
          </OverflowTooltip>
        </p>
      </div>
    </header>
    <ul className="user-meta-list">
      <li className="icon-text">
        <Building2 size={16} aria-hidden="true" />
        <OverflowTooltip title={user.company?.name ?? 'Independent'} className="text-truncate">
          {user.company?.name ?? 'Independent'}
        </OverflowTooltip>
      </li>
      <li className="icon-text">
        <Globe size={16} aria-hidden="true" />
        <OverflowTooltip title={user.website} className="text-truncate">
          {user.website}
        </OverflowTooltip>
      </li>
    </ul>
    <Link className="primary-link" to={`/user/${user.id}`}>
      <span>View posts</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  </article>
);

