import {
  AlertCircle,
  ArrowLeft,
  Globe,
  LibraryBig,
  Mail,
  Phone,
  Search,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PostCard } from "../components/PostCard";
import { PostForm } from "../components/PostForm";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { Post, PostDraft, User } from "../types";
import { fetchWithDelay } from "../utils/fetchWithDelay";
import LoaderComponent from "../components/LoaderComponent";
import DeleteConfirmation from "../components/DeleteConfirmation";

const PAGE_SIZE = 4;

export const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [postToDelete, setPostToDelete] = useState<Post | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadData = async () => {
      if (!id) return;

      setLoading(true);
      setError(null);

      try {
        const [users, allPosts] = await Promise.all([
          fetchWithDelay<User[]>("/data/users.json"),
          fetchWithDelay<Post[]>("/data/posts.json"),
        ]);

        const selectedUser = users.find((entry) => entry.id === Number(id));
        if (!selectedUser) {
          throw new Error("User not found");
        }

        if (isActive) {
          setUser(selectedUser);
          setPosts(allPosts.filter((post) => post.userId === selectedUser.id));
          setVisibleCount(PAGE_SIZE);
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : "Failed to load user");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isActive = false;
    };
  }, [id]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm]);

  const filteredPosts = useMemo(
    () =>
      posts.filter((post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [posts, searchTerm]
  );

  useEffect(() => {
    setVisibleCount((previous) =>
      Math.min(previous, filteredPosts.length || PAGE_SIZE)
    );
  }, [filteredPosts.length]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredPosts.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredPosts.length));
  }, [filteredPosts.length]);

  const sentinelRef = useInfiniteScroll({
    onIntersect: loadMore,
    canLoadMore,
  });

  const handleAddPost = useCallback(
    (draft: PostDraft) => {
      if (!user) return;

      setPosts((prev) => [
        {
          userId: user.id,
          id: Date.now(),
          title: draft.title,
          body: draft.body,
        },
        ...prev,
      ]);
    },
    [user]
  );

  const handleEditPost = useCallback((post: Post) => {
    setEditingPost(post);
  }, []);

  const handleUpdatePost = useCallback(
    (draft: PostDraft) => {
      if (!editingPost) return;

      setPosts((prev) =>
        prev.map((post) =>
          post.id === editingPost.id
            ? {
                ...post,
                title: draft.title,
                body: draft.body,
              }
            : post
        )
      );
      setEditingPost(null);
    },
    [editingPost]
  );

  const handleDeletePost = useCallback((postId: number) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
    setPostToDelete(null);
  }, []);

  const handleDeleteClick = useCallback((post: Post) => {
    setPostToDelete(post);
  }, []);

  const handleCancelDelete = useCallback(() => {
    setPostToDelete(null);
  }, []);

  if (loading) {
    return <LoaderComponent title="Loading posts..." />;
  }

  if (error || !user) {
    return (
      <div className="state-card error">
        <AlertCircle size={32} aria-hidden="true" />
        <p>{error ?? "User not found"}</p>
        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to users
        </button>
      </div>
    );
  }

  return (
    <section className="panel">
      {postToDelete && (
        <DeleteConfirmation
          post={postToDelete}
          onConfirm={() => handleDeletePost(postToDelete.id)}
          onCancel={handleCancelDelete}
        />
      )}

      <header className="panel-header user-header">
        <div>
          <button
            type="button"
            className="ghost-button"
            onClick={() => navigate("/")}
            style={{ marginBottom: "10px" }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to users
          </button>
          <div className="icon-heading">
            <span className="avatar-icon avatar-icon--dark" aria-hidden="true">
              <UserRound size={22} strokeWidth={1.5} />
            </span>
            <div>
              <h2>{user.name}</h2>
              <p className="eyebrow">{user.company?.name ?? "Independent"}</p>
            </div>
          </div>
        </div>
        <ul className="user-contact">
          <li className="icon-text">
            <Mail size={16} aria-hidden="true" />
            <span>{user.email}</span>
          </li>
          <li className="icon-text">
            <Phone size={16} aria-hidden="true" />
            <span>{user.phone}</span>
          </li>
          <li className="icon-text">
            <Globe size={16} aria-hidden="true" />
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noreferrer"
            >
              {user.website}
            </a>
          </li>
        </ul>
      </header>

      <section className="panel-section">
        <div className="panel-split">
          <div>
            <h3>Add a new post</h3>
            <PostForm onSubmit={handleAddPost} submitLabel="Add post" />
          </div>
          <div>
            <h3>Search posts</h3>
            <label
              className="input-with-icon"
              aria-label="Search posts by title"
            >
              <Search size={16} aria-hidden="true" />
              <input
                placeholder="Search by title"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </label>
          </div>
        </div>
      </section>

      <section className="panel-section">
        <div className="icon-heading">
          <LibraryBig size={20} aria-hidden="true" />
          <h3>Posts ({filteredPosts.length})</h3>
        </div>

        {visiblePosts.length === 0 ? (
          <div className="state-card">No posts match your search.</div>
        ) : (
          <div className="posts-stack">
            {visiblePosts.map((post) =>
              editingPost?.id === post.id ? (
                <PostForm
                  key={post.id}
                  initialValues={{ title: post.title, body: post.body }}
                  onSubmit={handleUpdatePost}
                  onCancel={() => setEditingPost(null)}
                  submitLabel="Update post"
                />
              ) : (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={() => handleDeleteClick(post)}
                />
              )
            )}
            <div ref={sentinelRef} className="scroll-sentinel" />
            {canLoadMore ? (
              <p className="eyebrow muted">Scroll to load more…</p>
            ) : null}
          </div>
        )}
      </section>
    </section>
  );
};
