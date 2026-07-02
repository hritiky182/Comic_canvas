import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { commentApi } from "@/api/commentApi";
import type { Comment } from "@/types";
import { MOCK_COMMENTS } from "@/utils/mockData";
import { timeAgo, compactNumber } from "@/utils/format";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { 
  Heart, 
  MessageSquare, 
  MoreVertical, 
  Flag, 
  Trash2, 
  Edit2, 
  CornerDownRight, 
  X,
  Send
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CommentSectionProps {
  chapterId: string;
}

export function CommentSection({ chapterId }: CommentSectionProps) {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [newCommentText, setNewCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  // Load comments
  useEffect(() => {
    async function loadComments() {
      setLoading(true);
      try {
        const res = await commentApi.listByChapter(chapterId);
        if (res && Array.isArray(res.data)) {
          setComments(res.data);
        } else {
          throw new Error("Response is not an array");
        }
      } catch (err) {
        console.warn("Failed to fetch comments from backend. Falling back to mock data.", err);
        // Fallback to MOCK_COMMENTS
        setComments(MOCK_COMMENTS);
      } finally {
        setLoading(false);
      }
    }
    loadComments();
  }, [chapterId]);

  // Handle post new comment
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !user) {
      toast.error("Please sign in to write a comment");
      return;
    }
    if (!newCommentText.trim()) return;

    setSubmitting(true);
    const content = newCommentText;
    try {
      const res = await commentApi.create({ chapterId, content });
      setComments((prev) => [res.data, ...prev]);
      setNewCommentText("");
      toast.success("Comment posted!");
    } catch (err) {
      console.warn("Failed to post comment to backend. Simulating locally.", err);
      // Simulate locally
      const mockNewComment: Comment = {
        id: `cm-mock-${Date.now()}`,
        authorId: user.id,
        authorName: user.username,
        authorAvatar: user.avatarUrl,
        content,
        likes: 0,
        liked: false,
        createdAt: new Date().toISOString(),
        replies: [],
      };
      setComments((prev) => [mockNewComment, ...prev]);
      setNewCommentText("");
      toast.success("Comment posted (Simulated offline)!");
    } finally {
      setSubmitting(false);
    }
  };

  // Handle post reply
  const handleSubmitReply = async (parentId: string) => {
    if (!isAuthenticated || !user) {
      toast.error("Please sign in to reply");
      return;
    }
    if (!replyText.trim()) return;

    try {
      const res = await commentApi.create({ chapterId, parentId, content: replyText });
      setComments((prev) =>
        prev.map((c) => {
          if (c.id === parentId) {
            return { ...c, replies: [...(c.replies || []), res.data] };
          }
          return c;
        })
      );
      setReplyToId(null);
      setReplyText("");
      toast.success("Reply posted!");
    } catch (err) {
      console.warn("Failed to reply to backend. Simulating locally.", err);
      const mockReply: Comment = {
        id: `cm-reply-mock-${Date.now()}`,
        authorId: user.id,
        authorName: user.username,
        authorAvatar: user.avatarUrl,
        content: replyText,
        likes: 0,
        liked: false,
        createdAt: new Date().toISOString(),
        parentId,
      };
      setComments((prev) =>
        prev.map((c) => {
          if (c.id === parentId) {
            return { ...c, replies: [...(c.replies || []), mockReply] };
          }
          return c;
        })
      );
      setReplyToId(null);
      setReplyText("");
      toast.success("Reply posted (Simulated offline)!");
    }
  };

  // Handle edit comment
  const handleUpdateComment = async (id: string, parentId?: string) => {
    if (!editText.trim()) return;

    try {
      await commentApi.update(id, editText);
      updateCommentTextState(id, editText, parentId);
      setEditingId(null);
      setEditText("");
      toast.success("Comment updated!");
    } catch (err) {
      console.warn("Failed to update comment on backend. Simulating locally.", err);
      updateCommentTextState(id, editText, parentId);
      setEditingId(null);
      setEditText("");
      toast.success("Comment updated (Simulated offline)!");
    }
  };

  const updateCommentTextState = (id: string, content: string, parentId?: string) => {
    setComments((prev) => {
      if (parentId) {
        return prev.map((c) => {
          if (c.id === parentId) {
            return {
              ...c,
              replies: (c.replies || []).map((r) => (r.id === id ? { ...r, content } : r)),
            };
          }
          return c;
        });
      } else {
        return prev.map((c) => (c.id === id ? { ...c, content } : c));
      }
    });
  };

  // Handle delete comment
  const handleDeleteComment = async (id: string, parentId?: string) => {
    try {
      await commentApi.remove(id);
      removeCommentFromState(id, parentId);
      toast.success("Comment deleted!");
    } catch (err) {
      console.warn("Failed to delete comment on backend. Simulating locally.", err);
      removeCommentFromState(id, parentId);
      toast.success("Comment deleted (Simulated offline)!");
    }
  };

  const removeCommentFromState = (id: string, parentId?: string) => {
    setComments((prev) => {
      if (parentId) {
        return prev.map((c) => {
          if (c.id === parentId) {
            return {
              ...c,
              replies: (c.replies || []).filter((r) => r.id !== id),
            };
          }
          return c;
        });
      } else {
        return prev.filter((c) => c.id !== id);
      }
    });
  };

  // Handle like comment
  const handleLikeComment = async (id: string, parentId?: string) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to like comments");
      return;
    }

    try {
      await commentApi.like(id);
      toggleLikeState(id, parentId);
    } catch (err) {
      console.warn("Failed to like comment on backend. Simulating locally.", err);
      toggleLikeState(id, parentId);
    }
  };

  const toggleLikeState = (id: string, parentId?: string) => {
    setComments((prev) => {
      const mapper = (c: Comment) => {
        if (c.id === id) {
          const liked = !c.liked;
          return {
            ...c,
            liked,
            likes: liked ? c.likes + 1 : Math.max(0, c.likes - 1),
          };
        }
        return c;
      };

      if (parentId) {
        return prev.map((c) => {
          if (c.id === parentId) {
            return {
              ...c,
              replies: (c.replies || []).map(mapper),
            };
          }
          return c;
        });
      } else {
        return prev.map(mapper);
      }
    });
  };

  // Handle report comment
  const handleReportComment = async (id: string) => {
    if (!isAuthenticated) {
      toast.error("Please sign in to report comments");
      return;
    }

    try {
      await commentApi.report(id);
      toast.success("Comment reported to moderation.");
    } catch (err) {
      console.warn("Failed to report comment on backend. Simulating locally.", err);
      toast.success("Comment reported (Simulated offline).");
    }
  };

  const totalComments = comments.reduce(
    (acc, c) => acc + 1 + (c.replies?.length || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h3 className="text-lg font-bold">Comments ({compactNumber(totalComments)})</h3>
      </div>

      {/* New Comment Input */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmitComment} className="flex gap-4">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.avatarUrl} alt={user?.username} />
            <AvatarFallback className="bg-primary/20 text-primary uppercase">
              {user?.username?.slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <Textarea
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Join the discussion... Be respectful."
              rows={3}
              className="resize-none border-border focus-visible:ring-primary"
            />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={submitting || !newCommentText.trim()}>
                <Send className="mr-1.5 h-3.5 w-3.5" />
                {submitting ? "Posting..." : "Post Comment"}
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-6 text-center">
          <p className="text-sm text-muted-foreground mb-3">You must be logged in to comment.</p>
          <Button size="sm" asChild>
            <a href="/auth/login">Log In / Sign Up</a>
          </Button>
        </div>
      )}

      {/* Comments List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4 animate-pulse">
              <div className="h-10 w-10 rounded-full bg-muted" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 w-1/4 rounded bg-muted" />
                <div className="h-4 w-3/4 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <div className="py-8 text-center text-muted-foreground text-sm">
          No comments yet. Start the conversation!
        </div>
      ) : (
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="space-y-3">
              {/* Main Comment */}
              <div className="group flex gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={comment.authorAvatar} />
                  <AvatarFallback className="bg-secondary text-secondary-foreground uppercase">
                    {comment.authorName?.slice(0, 2) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">@{comment.authorName}</span>
                      <span className="text-xs text-muted-foreground">
                        {timeAgo(comment.createdAt)}
                      </span>
                    </div>
                    {/* Actions Menu */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {user?.id === comment.authorId ? (
                          <>
                            <DropdownMenuItem onClick={() => {
                              setEditingId(comment.id);
                              setEditText(comment.content);
                            }}>
                              <Edit2 className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-destructive focus:text-destructive"
                              onClick={() => handleDeleteComment(comment.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <DropdownMenuItem onClick={() => handleReportComment(comment.id)}>
                            <Flag className="mr-2 h-4 w-4" /> Report
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  {/* Editing UI */}
                  {editingId === comment.id ? (
                    <div className="space-y-2 mt-1.5">
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        rows={2}
                        className="resize-none"
                      />
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                          Cancel
                        </Button>
                        <Button size="sm" onClick={() => handleUpdateComment(comment.id)}>
                          Save
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                      {comment.content}
                    </p>
                  )}

                  {/* Comment Toolbar */}
                  <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center gap-1 hover:text-primary transition-colors ${
                        comment.liked ? "text-primary font-medium" : ""
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${comment.liked ? "fill-current" : ""}`} />
                      <span>{comment.likes}</span>
                    </button>
                    <button
                      onClick={() => {
                        setReplyToId(replyToId === comment.id ? null : comment.id);
                        setReplyText("");
                      }}
                      className="flex items-center gap-1 hover:text-foreground transition-colors"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Reply</span>
                    </button>
                  </div>

                  {/* Reply Input Form */}
                  {replyToId === comment.id && (
                    <div className="flex gap-3 mt-3">
                      <CornerDownRight className="h-4 w-4 text-muted-foreground mt-2 flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <Textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`Reply to @${comment.authorName}...`}
                          rows={2}
                          className="resize-none"
                        />
                        <div className="flex gap-2 justify-end">
                          <Button variant="outline" size="sm" onClick={() => setReplyToId(null)}>
                            Cancel
                          </Button>
                          <Button size="sm" disabled={!replyText.trim()} onClick={() => handleSubmitReply(comment.id)}>
                            Submit
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Replies list */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="pl-10 space-y-4 border-l border-border mt-3 ml-5">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="group flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={reply.authorAvatar} />
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs uppercase">
                          {reply.authorName?.slice(0, 2) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold">@{reply.authorName}</span>
                            <span className="text-[10px] text-muted-foreground">
                              {timeAgo(reply.createdAt)}
                            </span>
                          </div>
                          {/* Actions for replies */}
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <MoreVertical className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {user?.id === reply.authorId ? (
                                <>
                                  <DropdownMenuItem onClick={() => {
                                    setEditingId(reply.id);
                                    setEditText(reply.content);
                                  }}>
                                    <Edit2 className="mr-2 h-4 w-4" /> Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    className="text-destructive focus:text-destructive"
                                    onClick={() => handleDeleteComment(reply.id, comment.id)}
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                  </DropdownMenuItem>
                                </>
                              ) : (
                                <DropdownMenuItem onClick={() => handleReportComment(reply.id)}>
                                  <Flag className="mr-2 h-4 w-4" /> Report
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        {/* Reply Editing UI */}
                        {editingId === reply.id ? (
                          <div className="space-y-2 mt-1.5">
                            <Textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              rows={2}
                              className="resize-none text-sm"
                            />
                            <div className="flex gap-2 justify-end">
                              <Button variant="outline" size="sm" onClick={() => setEditingId(null)}>
                                Cancel
                              </Button>
                              <Button size="sm" onClick={() => handleUpdateComment(reply.id, comment.id)}>
                                Save
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                            {reply.content}
                          </p>
                        )}

                        {/* Reply Toolbar */}
                        <div className="flex items-center gap-4 pt-1 text-[11px] text-muted-foreground">
                          <button
                            onClick={() => handleLikeComment(reply.id, comment.id)}
                            className={`flex items-center gap-1 hover:text-primary transition-colors ${
                              reply.liked ? "text-primary font-medium" : ""
                            }`}
                          >
                            <Heart className={`h-3 w-3 ${reply.liked ? "fill-current" : ""}`} />
                            <span>{reply.likes}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
