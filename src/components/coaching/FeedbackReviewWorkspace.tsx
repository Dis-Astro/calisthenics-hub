import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Textarea } from "@/components/ui/textarea";

interface FeedbackReviewWorkspaceProps {
  clientName: ReactNode;
  onBack: () => void;
  children: ReactNode;
}

export default function FeedbackReviewWorkspace({ clientName, onBack, children }: FeedbackReviewWorkspaceProps) {
  const [notesOpen, setNotesOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const notesSize = useRef(30);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const notesId = useId();

  useEffect(() => {
    if (notesOpen) textarea.current?.focus({ preventScroll: true });
  }, [notesOpen]);

  return (
    <div className="flex flex-col gap-3 sm:h-full sm:min-h-0">
      <div className="flex min-h-10 shrink-0 items-center justify-between gap-2 bg-background">
        <button
          type="button"
          onClick={onBack}
          className="flex min-h-10 items-center gap-2 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Torna all'elenco clienti
        </button>
        <Button
          type="button"
          size="sm"
          variant={notesOpen ? "default" : "outline"}
          aria-expanded={notesOpen}
          aria-controls={notesOpen ? notesId : undefined}
          onClick={() => setNotesOpen(open => !open)}
        >
          <NotebookPen className="mr-2 h-4 w-4" aria-hidden="true" />
          Note
        </Button>
      </div>

      <ResizablePanelGroup
        direction="horizontal"
        className="max-sm:!flex-col sm:min-h-0 sm:flex-1"
        style={{ height: "auto", overflow: "visible" }}
        onLayout={layout => {
          if (layout.length === 2) notesSize.current = layout[1];
        }}
      >
        <ResizablePanel
          id={`${notesId}-comments`}
          order={1}
          defaultSize={notesOpen ? 100 - notesSize.current : 100}
          minSize={42}
          style={{ overflow: "visible" }}
          className="min-w-0 max-sm:!flex-[0_0_auto]"
        >
          <div className={`space-y-4 sm:h-full sm:overflow-y-auto${notesOpen ? " sm:pr-3" : ""}`}>
            <h2 className="break-words font-display text-lg tracking-wider">{clientName}</h2>
            {children}
          </div>
        </ResizablePanel>

        {notesOpen && (
          <>
            <ResizableHandle
              withHandle
              aria-label="Larghezza commenti e appunti"
              className="bg-border hover:bg-primary/60 max-sm:hidden"
            />
            <ResizablePanel
              id={`${notesId}-panel`}
              order={2}
              defaultSize={notesSize.current}
              minSize={24}
              maxSize={58}
              style={{ overflow: "visible" }}
              className="min-w-0 max-sm:order-first max-sm:!flex-[0_0_auto] max-sm:pb-3 sm:pl-3"
            >
              <aside id={notesId} className="flex min-h-0 flex-col gap-2 rounded-lg border bg-card p-3 sm:h-full">
                <label htmlFor={`${notesId}-text`} className="shrink-0 text-sm font-medium text-card-foreground">Appunti</label>
                <Textarea
                  id={`${notesId}-text`}
                  ref={textarea}
                  value={draft}
                  onChange={event => setDraft(event.target.value)}
                  aria-describedby={`${notesId}-help`}
                  autoComplete="off"
                  placeholder="Scrivi un appunto…"
                  className="min-h-[max(9rem,35dvh)] resize-y text-base sm:min-h-0 sm:flex-1 sm:resize-none sm:text-sm"
                />
                <p id={`${notesId}-help`} className="shrink-0 text-xs text-muted-foreground">
                  Si svuotano quando esci dal feedback.
                </p>
              </aside>
            </ResizablePanel>
          </>
        )}
      </ResizablePanelGroup>
    </div>
  );
}
