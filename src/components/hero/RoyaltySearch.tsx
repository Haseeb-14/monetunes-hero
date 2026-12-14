import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SearchIcon, SpinnerIcon } from "@/components/ui/Icons";
import { SEARCH_COPY } from "@/constants/content";
import { EASE_OUT, SHAKE } from "@/constants/motion";
import { cn } from "@/lib/cn";
import type { SearchHandler } from "@/types";

type Status =
  | { kind: "idle" }
  | { kind: "searching" }
  | { kind: "invalid"; message: string }
  | { kind: "result"; message: string };

const IDLE: Status = { kind: "idle" };

type Props = {
  onSearch: SearchHandler;
};

export function RoyaltySearch({ onSearch }: Props) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>(IDLE);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageId = useId();
  const shake = useAnimationControls();

  const searching = status.kind === "searching";
  const invalid = status.kind === "invalid";
  const message = status.kind === "invalid" || status.kind === "result" ? status.message : null;

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
    // Editing the query dismisses the last error or result.
    if (message) setStatus(IDLE);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();

    if (!trimmed) {
      setStatus({ kind: "invalid", message: SEARCH_COPY.emptyError });
      inputRef.current?.focus();
      void shake.start(SHAKE);
      return;
    }

    setStatus({ kind: "searching" });
    try {
      const result = await onSearch(trimmed);
      setStatus(result ? { kind: "result", message: result } : IDLE);
    } catch {
      setStatus({ kind: "invalid", message: SEARCH_COPY.failedError });
    }
  }

  return (
    <div className="max-w-xl" aria-busy={searching}>
      <motion.form
        role="search"
        noValidate
        onSubmit={handleSubmit}
        animate={shake}
        className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row"
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-secondary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            placeholder={SEARCH_COPY.placeholder}
            aria-label={SEARCH_COPY.placeholder}
            aria-invalid={invalid}
            aria-describedby={message ? messageId : undefined}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            className={cn(
              "h-12 w-full rounded-sm border border-fg/14 bg-surface-1 pr-4 pl-11 text-fg transition-colors placeholder:text-fg-secondary focus:border-brand focus:outline-none",
              invalid && "border-brand",
            )}
          />
        </div>

        <Button type="submit" size="lg" disabled={searching} className="px-7">
          {searching ? (
            <>
              <SpinnerIcon className="mr-2 size-4 animate-spin" />
              {SEARCH_COPY.searching}
            </>
          ) : (
            SEARCH_COPY.submit
          )}
        </Button>
      </motion.form>

      <AnimatePresence initial={false}>
        {message && (
          <motion.p
            key={message}
            id={messageId}
            role={invalid ? "alert" : "status"}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className={cn(
              "overflow-hidden text-sm leading-relaxed",
              invalid ? "text-brand" : "text-fg-secondary",
            )}
          >
            <span className="block pt-3">{message}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
