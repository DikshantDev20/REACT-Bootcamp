# ImageUploader Component — In-Depth Guide

> **File:** `src/components/ImageUploader.tsx`  
> **Purpose:** A reusable, accessible drag-and-drop image upload zone with browse support.  
> **Design:** Matches the “Drag & Drop your files here / OR / Browse Files” UI pattern.

---

## Table of Contents

1. [Overview](#overview)
2. [What This Component Does (and Does Not Do)](#what-this-component-does-and-does-not-do)
3. [Dependencies](#dependencies)
4. [Props API](#props-api)
5. [Internal State & Refs](#internal-state--refs)
6. [Functions Explained Line by Line](#functions-explained-line-by-line)
7. [UI Structure & Tailwind Classes](#ui-structure--tailwind-classes)
8. [User Interaction Flows](#user-interaction-flows)
9. [How It Connects to `app/page.tsx`](#how-it-connects-to-apppagetsx)
10. [Step-by-Step: How This File Was Built](#step-by-step-how-this-file-was-built)
11. [Making It Reusable in Other Projects](#making-it-reusable-in-other-projects)
12. [Architecture Diagram](#architecture-diagram)
13. [Extension Ideas](#extension-ideas)

---

## Overview

`ImageUploader` is a **presentational + interaction** component. It handles:

- Opening the native file picker (click or keyboard)
- Drag-and-drop file selection
- Basic MIME check (`image/*`)
- Visual feedback (hover, drag-over, disabled)
- Passing the selected `File` to the parent via `onUpload`

It intentionally **does not** handle preview, compression, size limits, or API submission. Those belong in the parent page or dedicated hooks/libs.

---

## What This Component Does (and Does Not Do)

| Responsibility | Handled by `ImageUploader`? | Where it lives instead |
|----------------|----------------------------|-------------------------|
| Upload UI (drag zone) | ✅ Yes | `ImageUploader.tsx` |
| Click / drag / keyboard upload | ✅ Yes | `ImageUploader.tsx` |
| Basic “is it an image?” check | ✅ Yes | `ImageUploader.tsx` |
| File size validation (50 MB) | ❌ No | `validateImageFile()` in `src/lib/imageProcessor.ts` |
| WEBP rejection | ❌ No (partially in `accept`) | Parent + `validateImageFile()` |
| Image preview | ❌ No | Parent (`app/page.tsx`) |
| Compression on Submit | ❌ No | `useImageProcessor` hook |
| API payload (`auction_image: []`) | ❌ No | Parent form logic |

This separation keeps the uploader **reusable** across any project that needs “pick an image file” UI only.

---

## Dependencies

```tsx
"use client";

import { CloudUpload } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { cn } from "@/src/lib/utils";
```

| Import | Role |
|--------|------|
| `"use client"` | Required in Next.js App Router — uses browser APIs (`File`, drag events, `input[type=file]`) |
| `CloudUpload` | Cloud-with-arrow icon in the upload zone |
| `useRef` | Reference to hidden `<input type="file">` |
| `useState` | Tracks `isDragging` for drag-over styling |
| `useCallback` | Memoizes `handleFile` to avoid unnecessary re-renders |
| `cn` | Merges Tailwind class strings (from `clsx` + `tailwind-merge`) |

---

## Props API

```tsx
type ImageUploaderProps = {
  onUpload: (file: File) => void;   // Required — called when a valid image is selected
  onError?: (message: string) => void; // Optional — basic validation errors
  disabled?: boolean;               // Optional — blocks interaction (default: false)
  hasImage?: boolean;               // Optional — changes label when replacing (default: false)
};
```

### `onUpload(file: File)`

- **When:** User selects a file via browse, drag-drop, or keyboard-triggered file picker
- **Condition:** File exists, component not disabled, `file.type.startsWith("image/")`
- **Parent responsibility:** Run full validation, show preview, register file for compression

### `onError?(message: string)`

- **When:** User picks a non-image file
- **Example message:** `"Please upload a valid image file"`

### `disabled?: boolean`

- **When true:**
  - No drag-over state
  - `pointer-events-none opacity-60` applied
  - File input disabled
- **Use case in project:** `disabled={processing}` while compression runs

### `hasImage?: boolean`

- **When false:** Shows `"Drag & Drop your files here"`
- **When true:** Shows `"Drag & Drop a new file here"` (replace flow)

---

## Internal State & Refs

```tsx
const inputRef = useRef<HTMLInputElement>(null);
const [isDragging, setIsDragging] = useState(false);
```

| Name | Type | Purpose |
|------|------|---------|
| `inputRef` | `Ref<HTMLInputElement>` | Programmatically opens native file dialog |
| `isDragging` | `boolean` | Toggles drag-active visual styles |

**Why a hidden input?**  
Native `<input type="file">` is the most reliable way to pick files. The visible UI is custom; clicking the zone triggers `inputRef.current?.click()`.

**Why reset `event.target.value = ""`?**  
After `handleInputChange`, clearing the input allows the user to select the **same file again** and still fire `onChange`.

---

## Functions Explained Line by Line

### 1. `handleFile` — central file handler

```tsx
const handleFile = useCallback(
  (file: File | undefined) => {
    if (!file || disabled) return;

    if (!file.type.startsWith("image/")) {
      onError?.("Please upload a valid image file");
      return;
    }

    onUpload(file);
  },
  [disabled, onError, onUpload]
);
```

**Flow:**

1. Guard: no file or disabled → stop
2. Guard: not an image MIME type → call `onError`, stop
3. Success → call `onUpload(file)` — parent takes over

Used by both **file input change** and **drag-and-drop**.

---

### 2. `handleInputChange` — browse button / file picker

```tsx
const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  handleFile(event.target.files?.[0]);
  event.target.value = "";
};
```

- Reads first file from `event.target.files`
- Delegates to `handleFile`
- Resets input value for re-selection

---

### 3. `handleDragOver` — allow drop

```tsx
const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
  event.preventDefault();
  if (!disabled) setIsDragging(true);
};
```

- `preventDefault()` is **required** — without it, browser won't allow drop
- Sets `isDragging` for active border/background styles

---

### 4. `handleDragLeave` — leave drag zone

```tsx
const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
  event.preventDefault();
  setIsDragging(false);
};
```

Removes drag-active styling when pointer leaves the zone.

---

### 5. `handleDrop` — file dropped

```tsx
const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
  event.preventDefault();
  setIsDragging(false);
  handleFile(event.dataTransfer.files?.[0]);
};
```

- Prevents browser from opening the file as a new page
- Takes first dropped file
- Same validation path as browse upload

---

### 6. Click & keyboard on the zone

```tsx
onClick={() => inputRef.current?.click()}

onKeyDown={(event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    inputRef.current?.click();
  }
}}
```

- Whole zone is clickable → opens file picker
- `role="button"` + `tabIndex={0}` → keyboard accessible
- Enter / Space triggers file picker

---

## UI Structure & Tailwind Classes

### DOM tree

```
div.upload-zone (clickable, drag handlers)
├── input[type=file].hidden
├── div.icon-circle
│   └── CloudUpload icon
├── p — "Drag & Drop your files here"
├── p — "OR"
└── span — "Browse Files" (visual only, pointer-events-none)
```

### Outer zone (default)

```
group relative flex min-h-[240px] cursor-pointer flex-col items-center justify-center
gap-3 rounded-2xl border-2 border-dashed p-8 transition-all duration-300
border-indigo-300/80 bg-indigo-50/50
hover:border-indigo-400 hover:bg-indigo-50
```

| Class | Effect |
|-------|--------|
| `group` | Enables `group-hover:` on children |
| `min-h-[240px]` | Minimum drop zone height |
| `border-2 border-dashed` | Dashed upload border |
| `border-indigo-300/80` | Light purple border |
| `bg-indigo-50/50` | Soft lavender background |
| `rounded-2xl` | Rounded corners |
| `transition-all duration-300` | Smooth hover/drag transitions |

### Drag-active state

```
scale-[1.01] border-indigo-500 bg-indigo-100/60
```

Slight scale + stronger border when dragging over.

### Icon circle

```
flex size-16 items-center justify-center rounded-full bg-white shadow-sm
text-indigo-300 group-hover:text-indigo-500
```

White circular badge with cloud icon; darkens on hover.

### Browse button (decorative)

```
pointer-events-none inline-flex ... bg-indigo-500 ... group-hover:bg-indigo-600
```

`pointer-events-none` — clicks pass through to parent zone (which opens file picker). Avoids nested click targets.

### Dark mode

Uses `dark:` variants for border, background, and text — works with `ThemeProvider` in `app/layout.tsx`.

### File input `accept`

```
accept="image/png,image/jpeg,image/jpg,image/gif,.png,.jpg,.jpeg,.gif"
```

Filters file picker dialog. **Note:** WEBP is excluded from picker; full WEBP block is in parent `validateImageFile()`.

---

## User Interaction Flows

### Flow A — Click / Browse

```
User clicks zone
    → inputRef.click()
    → Native file picker opens
    → User selects file
    → handleInputChange
    → handleFile
    → onUpload(file) OR onError(message)
```

### Flow B — Drag and Drop

```
User drags file over zone
    → handleDragOver → isDragging = true (visual feedback)
User drops file
    → handleDrop
    → handleFile
    → onUpload(file) OR onError(message)
    → isDragging = false
```

### Flow C — Keyboard

```
User tabs to zone (tabIndex={0})
    → Press Enter or Space
    → inputRef.click()
    → Same as Flow A
```

---

## How It Connects to `app/page.tsx`

```tsx
<ImageUploader
  onUpload={handleUpload}
  onError={setUploadError}
  disabled={processing}
  hasImage={hasImage}
/>
```

### Parent `handleUpload` (full validation + preview)

```tsx
const handleUpload = (file: File) => {
  const validation = validateImageFile(file);

  if (!validation.valid) {
    setUploadError(validation.error);
    return;
  }

  if (preview) URL.revokeObjectURL(preview);

  setUploadError(null);
  setPreview(URL.createObjectURL(file));
  setFileName(file.name);
  setImageFormat(validation.format.toUpperCase());
  registerFile(file, validation.format, validation.mimeType);
};
```

**Division of labor:**

| Layer | Job |
|-------|-----|
| `ImageUploader` | Get `File` from user, basic image MIME check |
| `validateImageFile()` | Size, extension, WEBP rules |
| `page.tsx` | Preview URL, UI state, error display |
| `useImageProcessor` | Compression on Submit, payload |

---

## Step-by-Step: How This File Was Built

### Step 1 — Define the contract (props)

Start with what the parent needs:

- `onUpload(file)` — success path
- `onError(message)` — failure path
- `disabled` — loading state
- `hasImage` — copy for replace vs first upload

### Step 2 — Hidden file input + ref

```tsx
const inputRef = useRef<HTMLInputElement>(null);
<input ref={inputRef} type="file" className="hidden" ... />
```

### Step 3 — Single `handleFile` function

One function for browse and drop avoids duplicated validation logic.

### Step 4 — Wire drag events

`onDragOver` (preventDefault + visual state) → `onDrop` (read `dataTransfer.files`).

### Step 5 — Make entire zone clickable

`onClick` on wrapper → `inputRef.current?.click()`.

### Step 6 — Build visual UI

Icon + primary text + "OR" + browse label, styled with Tailwind to match design reference.

### Step 7 — Accessibility

`role="button"`, `tabIndex={0}`, keyboard handler for Enter/Space.

### Step 8 — Integrate in parent

Parent passes handlers; uploader stays dumb about business rules.

---

## Making It Reusable in Other Projects

### 1. Copy these files

```
src/components/ImageUploader.tsx
src/lib/utils.ts          (only if you use cn())
```

Or replace `cn(...)` with template strings if you don't use `tailwind-merge`.

### 2. Install peer dependencies

```bash
pnpm add lucide-react clsx tailwind-merge
```

### 3. Minimal usage

```tsx
import { ImageUploader } from "@/components/ImageUploader";

function MyForm() {
  const handleUpload = (file: File) => {
    console.log("Selected:", file.name, file.size);
  };

  return (
    <ImageUploader
      onUpload={handleUpload}
      onError={(msg) => alert(msg)}
    />
  );
}
```

### 4. With validation + preview (recommended pattern)

```tsx
const [preview, setPreview] = useState<string | null>(null);

const handleUpload = (file: File) => {
  const result = validateImageFile(file);
  if (!result.valid) {
    setError(result.error);
    return;
  }
  setPreview(URL.createObjectURL(file));
};

return (
  <>
    <ImageUploader onUpload={handleUpload} hasImage={!!preview} />
    {preview && <img src={preview} alt="Preview" />}
  </>
);
```

### 5. With compression + API payload

```tsx
const { registerFile, submit } = useImageProcessor();

const handleUpload = (file: File) => {
  const v = validateImageFile(file);
  if (!v.valid) return setError(v.error);
  setPreview(URL.createObjectURL(file));
  registerFile(file, v.format, v.mimeType);
};

const handleSubmit = async () => {
  const payload = await submit();
  if (!payload) return;

  const formData = new FormData();
  formData.append("auction_image", payload.file);
  // await fetch("/api/auction", { method: "POST", body: formData });
};
```

### Reusability principles used

1. **Single responsibility** — UI + file picking only  
2. **Callback props** — parent owns business logic  
3. **No global state** — self-contained `isDragging` only  
4. **Composable** — works with any validation/hook/API layer  
5. **Accessible** — keyboard and ARIA-friendly patterns  

---

## Architecture Diagram

```mermaid
flowchart TB
    subgraph ImageUploader["ImageUploader.tsx"]
        A[User clicks / drags / keyboard]
        B[handleFile]
        C{image/* MIME?}
        D[onError]
        E[onUpload file]
    end

    subgraph Parent["app/page.tsx"]
        F[validateImageFile]
        G{valid?}
        H[Show error]
        I[Preview + registerFile]
    end

    subgraph Hook["useImageProcessor"]
        J[submit on button click]
        K[compressImage + buildImagePayload]
        L[console.log / API payload]
    end

    A --> B --> C
    C -->|No| D --> H
    C -->|Yes| E --> F --> G
    G -->|No| H
    G -->|Yes| I
    I --> J --> K --> L
```

---

## Extension Ideas

| Feature | How to add |
|---------|------------|
| Multiple files | Change `handleFile` to loop `files`, add `multiple` on input |
| Custom `accept` | Add `accept?: string` prop, pass to `<input>` |
| Custom labels | Add `title`, `subtitle`, `buttonText` props |
| `className` override | Add optional `className` prop merged with `cn()` |
| Upload progress | Keep in parent/hook — not in uploader |
| Image preview inside zone | Optional `previewUrl` prop — or keep preview in parent |

---

## Quick Reference

```tsx
<ImageUploader
  onUpload={(file) => { /* validate, preview, register */ }}
  onError={(msg) => { /* show error */ }}
  disabled={false}
  hasImage={false}
/>
```

**Remember:** `ImageUploader` answers *"which file did the user pick?"*  
The parent answers *"is it allowed, what does it look like, and what do we do with it?"*
