import type { ReactNode } from "react";

type HookNotesPanelProps = {
  returns: ReactNode;
  notes: ReactNode;
};

export const HookNotesPanel = ({ returns, notes }: HookNotesPanelProps) => {
  return (
    <div className="rounded-lg bg-[#1e293b] p-5 text-white">
      <h4 className="mb-2 text-base font-semibold">Returns</h4>
      <div className="space-y-2 text-sm leading-relaxed">{returns}</div>

      <h4 className="mb-2 mt-5 text-base font-semibold">Notes</h4>
      <div className="space-y-2 text-sm leading-relaxed">{notes}</div>
    </div>
  );
};
