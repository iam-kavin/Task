import { CheckCircle, PlusCircle, XCircle } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { PostDraft } from '../types';

type Props = {
  initialValues?: PostDraft;
  onSubmit: (values: PostDraft) => void;
  onCancel?: () => void;
  submitLabel?: string;
};

const defaultDraft: PostDraft = {
  title: '',
  body: '',
};

export const PostForm = ({ initialValues = defaultDraft, onSubmit, onCancel, submitLabel = 'Save post' }: Props) => {
  const [draft, setDraft] = useState<PostDraft>(() => ({ ...initialValues }));

  useEffect(() => {
    setDraft({ ...initialValues });
  }, [initialValues]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim() || !draft.body.trim()) {
      return;
    }
    onSubmit({
      title: draft.title.trim(),
      body: draft.body.trim(),
    });
    setDraft(defaultDraft);
  };

  const SubmitIcon = useMemo(() => {
    const isUpdate = submitLabel.toLowerCase().includes('update') || submitLabel.toLowerCase().includes('save');
    return isUpdate ? CheckCircle : PlusCircle;
  }, [submitLabel]);

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <label className="form-control">
        <span>Title</span>
        <input
          name="title"
          value={draft.title}
          onChange={(event) => setDraft((prev) => ({ ...prev, title: event.target.value }))}
          placeholder="Enter post title"
          required
        />
      </label>
      <label className="form-control">
        <span>Comments</span>
        <textarea
          name="body"
          value={draft.body}
          onChange={(event) => setDraft((prev) => ({ ...prev, body: event.target.value }))}
          placeholder="Write your post..."
          rows={3}
          required
        />
      </label>
      <div className="form-actions">
        {onCancel ? (
          <button type="button" className="ghost-button" onClick={onCancel}>
            <XCircle size={16} aria-hidden="true" />
            Cancel
          </button>
        ) : null}
        <button type="submit" className="primary-button">
          <SubmitIcon size={18} aria-hidden="true" />
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

