import { Pencil, Trash2 } from "lucide-react";
import { Post } from "../types";

type Props = {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (postId: number) => void;
};

export const PostCard = ({ post, onEdit, onDelete }: Props) => (
  <article className="post-card">
    <header>
      <h4>{post.title}</h4>
      <div className="post-actions">
        <button
          type="button"
          className="ghost-button"
          onClick={() => onEdit(post)}
        >
          <Pencil size={16} aria-hidden="true" />
          Edit
        </button>
        <button
          type="button"
          className="ghost-button danger"
          onClick={() => onDelete(post.id)}
        >
          <Trash2 size={16} aria-hidden="true" />
          Delete
        </button>
      </div>
    </header>
    <p>{post.body}</p>
  </article>
);
