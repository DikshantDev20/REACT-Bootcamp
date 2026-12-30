"use client";

export default function FolderPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-6">
      <div className="flex flex-col items-center gap-8">
        <FolderIcon />
        <p className="text-sm text-neutral-400">Hover the folder to open</p>
      </div>
    </main>
  );
}

function FolderIcon() {
  return (
    <div className="group relative h-44 w-56 cursor-pointer">
      {/* z-index 1 — small tab, top-left, light yellow */}
      <div className="absolute top-0 left-0 z-[1] h-8 w-[40%] rounded-t-xl rounded-br-md bg-yellow-200" />

      {/* z-index 5 — background square, dark yellow, overlaps part of the tab */}
      <div className="absolute top-4 right-0 bottom-0 left-0 z-[5] rounded-2xl bg-yellow-600 shadow-lg shadow-yellow-950/30" />

      {/* z-index 10 — front flap, 70% height, stable; hover shrinks to 20% height only */}
      <div className="absolute right-0 bottom-0 left-0 z-10 h-[70%] rounded-2xl bg-yellow-300 shadow-md transition-[height] duration-500 ease-in-out group-hover:h-[20%]" />
    </div>
  );
}
