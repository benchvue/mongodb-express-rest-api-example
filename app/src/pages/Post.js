import React, { useEffect, useState } from "react";
import ExpandableCard from "@leafygreen-ui/expandable-card";
import { H2, H3, Body } from "@leafygreen-ui/typography";
import ConfirmationModal from "@leafygreen-ui/confirmation-modal";
import TextInput from "@leafygreen-ui/text-input";
import TextArea from "@leafygreen-ui/text-area";
import Icon from "@leafygreen-ui/icon";
import Button from "@leafygreen-ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { baseUrl } from "../config";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState(null);

  const loadPost = async () => {
    setErrMsg(null);
    setLoading(true);
    try {
      const res = await fetch(`${baseUrl}/posts/${id}`);
      if (!res.ok) throw new Error(`Failed to load post (${res.status})`);
      const data = await res.json();
      setPost(data);
    } catch (err) {
      console.error(err);
      setErrMsg(err.message || "Failed to load post");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const deletePost = async () => {
    try {
      const res = await fetch(`${baseUrl}/posts/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      navigate("/");
    } catch (err) {
      console.error(err);
      setErrMsg(err.message || "Failed to delete post");
    }
  };

  const handleNewComment = async () => {
    try {
      const res = await fetch(`${baseUrl}/posts/comment/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          author: author.trim(),
          body,
        }),
      });
      if (!res.ok) throw new Error(`Comment failed (${res.status})`);

      await loadPost();
      setAuthor("");
      setBody("");
      setShowModal(false);
    } catch (err) {
      console.error(err);
      setErrMsg(err.message || "Failed to add comment");
    }
  };

  if (loading) return <Body>Loading…</Body>;
  if (errMsg) return <Body style={{ color: "tomato" }}>{errMsg}</Body>;
  if (!post) return <Body>Post not found.</Body>;

  return (
    <>
      <H2>{post.title}</H2>
      <H3>by {post.author}</H3>
      {post.date && (
        <p>Published on {new Date(post.date).toLocaleDateString()}</p>
      )}
      {post.body && <p dangerouslySetInnerHTML={{ __html: post.body }} />}

      <Button
        variant="primary"
        leftGlyph={<Icon glyph="Megaphone" />}
        onClick={() => setShowModal(true)}
      >
        Add Comment
      </Button>
      &nbsp;&nbsp;
      <Button variant="danger" leftGlyph={<Icon glyph="Trash" />} onClick={deletePost}>
        Delete Post
      </Button>

      <br />
      <br />

      {post?.comments?.length ? (
        <ExpandableCard title="Comments">
          {post.comments.map((comment, idx) => (
            <p key={idx}>
              <Body weight="medium">{comment.author} said: </Body>
              <Body>{comment.body}</Body>
            </p>
          ))}
        </ExpandableCard>
      ) : (
        <Body>No comments yet.</Body>
      )}

      <ConfirmationModal
        open={showModal}
        buttonText="Save Comment"
        onConfirm={handleNewComment}
        onCancel={() => setShowModal(false)}
      >
        <H2>Add Comment</H2>
        <TextInput
          label="Name"
          description="Enter your name"
          onChange={(e) => setAuthor(e.target.value)}
          value={author}
        />
        <TextArea
          label="Comment"
          onChange={(e) => setBody(e.target.value)}
          rows="5"
          value={body}
        />
      </ConfirmationModal>
    </>
  );
}
