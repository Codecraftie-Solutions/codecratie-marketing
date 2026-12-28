"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";

export type SelectGroup = { label: string; options: string[] };
export type SelectItem = string | SelectGroup;

type Props = {
  id: string;
  name: string;
  items: SelectItem[];
  defaultValue?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

/**
 * A dropdown in the site's own style, built on the ARIA "select-only
 * combobox" pattern: a button that opens a listbox. Keyboard works as on a
 * native select (arrows, Home/End, Enter/Space, Escape, Tab, and typing a
 * letter to jump), focus stays on the button, and the chosen value is sent
 * with the form through a hidden input of the same name.
 */
export function Select({ id, name, items, defaultValue, ...ariaProps }: Props) {
  const uid = useId();
  const listId = `${id}-list`;
  const flat = useMemo(() => items.flatMap((it) => (typeof it === "string" ? [it] : it.options)), [items]);
  const [value, setValue] = useState(defaultValue ?? flat[0] ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(Math.max(0, flat.indexOf(value)));
  const [up, setUp] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: "", at: 0 });

  const optId = (i: number) => `${uid}-opt-${i}`;

  const show = (index = flat.indexOf(value)) => {
    const r = button.current?.getBoundingClientRect();
    if (r) setUp(window.innerHeight - r.bottom < 320 && r.top > window.innerHeight - r.bottom);
    setActive(Math.max(0, index));
    setOpen(true);
  };
  const choose = (i: number) => {
    const v = flat[i];
    if (v !== undefined) setValue(v);
    setOpen(false);
  };

  // Close when clicking anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (open) document.getElementById(optId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  // Typing jumps to the next option starting with what was typed.
  const typeAhead = (key: string) => {
    const now = Date.now();
    typed.current.text = now - typed.current.at > 700 ? key : typed.current.text + key;
    typed.current.at = now;
    const q = typed.current.text.toLowerCase();
    const from = open ? active : flat.indexOf(value);
    const order = [...flat.keys()].map((k) => (from + 1 + k) % flat.length);
    const hit = order.find((k) => flat[k]!.toLowerCase().startsWith(q)) ?? order.find((k) => flat[k]!.toLowerCase().startsWith(q[0]!));
    if (hit === undefined) return;
    if (open) setActive(hit);
    else setValue(flat[hit]!);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = flat.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show(e.key === "ArrowUp" ? Math.max(0, flat.indexOf(value)) : undefined);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        show(e.key === "Home" ? 0 : last);
      } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
        typeAhead(e.key);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => Math.min(last, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (e.altKey) choose(active);
        else setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(last);
        break;
      case "PageDown":
        e.preventDefault();
        setActive((a) => Math.min(last, a + 5));
        break;
      case "PageUp":
        e.preventDefault();
        setActive((a) => Math.max(0, a - 5));
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        choose(active);
        break;
      default:
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) typeAhead(e.key);
    }
  };

  let n = -1;
  const option = (label: string) => {
    n += 1;
    const i = n;
    return (
      <li
        key={label}
        id={optId(i)}
        role="option"
        aria-selected={label === value}
        className={["dd-opt", i === active && "is-active", label === value && "is-selected"].filter(Boolean).join(" ")}
        onPointerMove={() => setActive(i)}
        onClick={() => {
          choose(i);
          button.current?.focus();
        }}
      >
        <span>{label}</span>
        <svg className="dd-check" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8.5 6.5 12 13 4.5" />
        </svg>
      </li>
    );
  };

  return (
    <div ref={wrap} className={["dd", open && "is-open", up && "is-up"].filter(Boolean).join(" ")}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={button}
        id={id}
        type="button"
        role="combobox"
        className="dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optId(active) : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        {...ariaProps}
      >
        <span className="dd-value">{value}</span>
        <svg className="dd-chev" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3.5 6 8 10.5 12.5 6" />
        </svg>
      </button>
      <ul
        id={listId}
        role="listbox"
        className="dd-list"
        hidden={!open}
        tabIndex={-1}
        // Keep focus on the button while picking with the mouse.
        onPointerDown={(e) => e.preventDefault()}
      >
        {items.map((it) =>
          typeof it === "string" ? (
            option(it)
          ) : (
            <li key={it.label} role="group" aria-labelledby={`${uid}-g-${it.label}`} className="dd-group">
              <span id={`${uid}-g-${it.label}`} className="dd-group-label" role="presentation">
                {it.label}
              </span>
              <ul role="presentation">{it.options.map((o) => option(o))}</ul>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
