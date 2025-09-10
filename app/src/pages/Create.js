import React, { useState } from "react";
import { H2 } from "@leafygreen-ui/typography";
import TextInput from "@leafygreen-ui/text-input";
import TextArea from "@leafygreen-ui/text-area";
import FormFooter from "@leafygreen-ui/form-footer";
import Toast from "@leafygreen-ui/toast";
import { css } from "@leafygreen-ui/emotion";
import { baseUrl } from "../config";

const formStyle = css`
  height: 100vh;
  min-width: 767px;
  margin: 10px;

  input {
    margin-bottom: 20px;
  }
`;

export default function Create() {
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [body, setBody] = useState("");
  const [toastOpen, setToastOpen] = useState(false);
  const [toastErr, setToastErr] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault?.();
    setToastErr(null);
    setSaving(true);
    try {
      const payload = {
        author: author.trim(),
        title: title.trim(),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        body,
      };

      const resp = await fetch(`${baseUrl}/posts`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!resp.ok) throw new Error(`Save failed (${resp.status})`);
      // Reset form & show success
      setAuthor("");
      setTitle("");
      setTags("");
      setBody("");
      setToastOpen(true);
      setTimeout(() => setToastOpen(false), 3000);
    } catch (err) {
      console.error(err);
      setToastErr(err.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <H2>Write New Post</H2>
      <form className={formStyle} onSubmit={handleSubmit}>
        <TextInput
          label="Author"
          description="Enter your name"
          onChange={(e) => setAuthor(e.target.value)}
          value={author}
        />
        <TextInput
          label="Title"
          description="Enter the title for this blog post"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <TextInput
          label="Tags"
          description="Enter tags, comma-separated"
          onChange={(e) => setTags(e.target.value)}
          value={tags}
        />
        <TextArea
          label="Post body"
          description="Write your article. Be creative and have fun!"
          onChange={(e) => setBody(e.target.value)}
          rows="10"
          value={body}
        />
        <FormFooter
          primaryButton={{
            text: saving ? "Saving…" : "Save Blog Post",
            type: "submit",
            disabled: saving,
            onClick: handleSubmit,
          }}
        />
      </form>

      <Toast
        variant="success"
        title="Post Created"
        body="Your blog post was successfully created."
        open={toastOpen}
        close={() => setToastOpen(false)}
      />
      {toastErr && (
        <Toast
          variant="warning"
          title="Error"
          body={toastErr}
          open={true}
          close={() => setToastErr(null)}
        />
      )}
    </>
  );
}
