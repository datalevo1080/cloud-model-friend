import { L } from "@/components/l";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Loader2, RotateCcw, X } from "lucide-react";
import { DropZone } from "./drop-zone";
import { formatBytes } from "@/lib/format";
import { cn } from "@/lib/utils";
import { hasGifMagicBytes } from "@/lib/gif-validate";
import { fetchGifFromUrl } from "@/lib/gif-url";
import { MAX_BYTES } from "@/lib/gif-types";
import { baseName } from "@/lib/gif-frames";
import {
  MAX_SPRITE_FRAMES,
  computeSpriteLayout,
  convertGifToSpriteSheet,
  inspectSpriteGif,
  spriteCss,
  spriteJson,
  type SpriteInfo,
  type SpriteResult,
} from "@/lib/gif-sprite-sheet";

const BACKGROUNDS = [
  { id: "transparent", label: "Transparent", value: null },
  { id: "white", label: "White", value: "#ffffff" },
  { id: "black", label: "Black", value: "#000000" },
] as const;

export function GifToSpriteSheet() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [info, setInfo] = useState<SpriteInfo | null>(null);
  const [columns, setColumns] = useState<number | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [bg, setBg] = useState<(typeof BACKGROUNDS)[number]["id"]>("transparent");
  const [status, setStatus] = useState<"idle" | "reading" | "ready" | "working">("idle");
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(SpriteResult & { url: string; fileName: string }) | null>(
    null,
  );
  const abortRef = useRef<AbortController | null>(null);
  const urlsRef = useRef<string[]>([]);
  useEffect(
    () => () => {
      urlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    },
    [],
  );
  const track = (u: string) => {
    urlsRef.current.push(u);
    return u;
  };
  const clearResult = useCallback(() => setResult(null), []);
  const reset = useCallback(() => {
    abortRef.current?.abort();
    setFile(null);
    setPreviewUrl(null);
    setInfo(null);
    setColumns(null);
    setStatus("idle");
    setProgress(null);
    setError(null);
    setMessage(null);
    clearResult();
  }, [clearResult]);
  const addFiles = useCallback(
    async (list: File[]) => {
      const picked = list[0];
      if (!picked) return;
      setMessage(null);
      setError(null);
      clearResult();
      if (picked.size === 0) {
        setMessage(`"${picked.name}" — that file is empty.`);
        return;
      }
      if (picked.size > MAX_BYTES) {
        setMessage(`"${picked.name}" — larger than 200 MB, which browsers can't hold safely.`);
        return;
      }
      if (!(await hasGifMagicBytes(picked))) {
        setMessage(`"${picked.name}" — not a real GIF, so there are no frames to lay out.`);
        return;
      }
      if (list.length > 1)
        setMessage("This tool handles one GIF at a time — we kept the first one.");
      setFile(picked);
      setPreviewUrl(track(URL.createObjectURL(picked)));
      setInfo(null);
      setStatus("reading");
      try {
        const meta = await inspectSpriteGif(picked);
        setInfo(meta);
        setStatus("ready");
        if (meta.frameCount > MAX_SPRITE_FRAMES)
          setError(
            `That GIF has ${meta.frameCount} frames — over the ${MAX_SPRITE_FRAMES}-frame limit for an in-browser sprite sheet. Trim it first, then convert.`,
          );
      } catch (err) {
        setStatus("idle");
        setError(
          err instanceof Error ? err.message : "That GIF couldn't be read. Try another file.",
        );
      }
    },
    [clearResult],
  );
  const addFromUrl = useCallback(
    async (url: string) => {
      await addFiles([await fetchGifFromUrl(url)]);
    },
    [addFiles],
  );
  const convert = async () => {
    if (!file || !info) return;
    setStatus("working");
    setError(null);
    clearResult();
    setProgress({ done: 0, total: info.frameCount });
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const out = await convertGifToSpriteSheet(file, {
        columns,
        spacing,
        background: BACKGROUNDS.find((b) => b.id === bg)?.value ?? null,
        signal: controller.signal,
        onProgress: (done, total) => setProgress({ done, total }),
      });
      setResult({
        ...out,
        url: track(URL.createObjectURL(out.blob)),
        fileName: `${baseName(file.name)}-sprite-sheet.png`,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "The sprite sheet conversion failed. Try a smaller GIF.",
      );
    } finally {
      setStatus("ready");
      setProgress(null);
      abortRef.current = null;
    }
  };
  const downloadBlob = (blob: Blob, name: string) => {
    const u = track(URL.createObjectURL(blob));
    const a = document.createElement("a");
    a.href = u;
    a.download = name;
    a.click();
  };
  const busy = status === "reading" || status === "working";
  let layoutPreview: string | null = null;
  if (info) {
    try {
      const l = computeSpriteLayout(info.frameCount, info.width, info.height, columns, spacing);
      layoutPreview = `${l.columns} columns × ${l.rows} rows · sheet ${l.sheetWidth}×${l.sheetHeight}px`;
    } catch (e) {
      layoutPreview = e instanceof Error ? e.message : null;
    }
  }
  const btn = (active: boolean) =>
    cn(
      "min-h-11 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      active ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent",
    );
  return (
    <div className="space-y-6">
      {!file && (
        <>
          <DropZone onFiles={addFiles} onUrl={addFromUrl} />
          <ol className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mr-2 font-semibold text-primary">1.</span>Drop one GIF.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mr-2 font-semibold text-primary">2.</span>Pick columns, spacing,
              background.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mr-2 font-semibold text-primary">3.</span>Download PNG + JSON/CSS.
            </li>
          </ol>
        </>
      )}
      {message && (
        <div
          role="status"
          className="rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground"
        >
          {message}
        </div>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      {file && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="break-words text-sm text-muted-foreground">
              {file.name} — {formatBytes(file.size)}
              {info
                ? ` · ${info.width}×${info.height} · ${info.frameCount} frames · ${(info.durationMs / 1000).toFixed(1)}s`
                : ""}
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
            >
              <RotateCcw className="size-4" />
              Start over
            </button>
          </div>
          {status === "reading" && (
            <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Reading frames…
            </p>
          )}
          {info && previewUrl && (
            <div className="grid gap-4 sm:grid-cols-[minmax(0,240px)_1fr]">
              <img
                src={previewUrl}
                alt="Preview of your original GIF"
                className="w-full rounded-xl border border-border bg-muted/40 object-contain"
              />
              <div className="rounded-2xl border border-border bg-card p-5">
                <h3 className="text-sm font-semibold">Columns</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Columns">
                  <button
                    type="button"
                    aria-pressed={columns === null}
                    disabled={busy}
                    onClick={() => {
                      setColumns(null);
                      clearResult();
                    }}
                    className={btn(columns === null)}
                  >
                    Auto
                  </button>
                  {[1, 2, 3, 4, 5, 6, 8, 10]
                    .filter((c) => c <= info.frameCount)
                    .map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={columns === c}
                        disabled={busy}
                        onClick={() => {
                          setColumns(c);
                          clearResult();
                        }}
                        className={btn(columns === c)}
                      >
                        {c}
                      </button>
                    ))}
                </div>
                <h3 className="mt-5 text-sm font-semibold">Spacing between frames</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Spacing">
                  {[0, 2, 4, 8, 16].map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={spacing === s}
                      disabled={busy}
                      onClick={() => {
                        setSpacing(s);
                        clearResult();
                      }}
                      className={btn(spacing === s)}
                    >
                      {s}px
                    </button>
                  ))}
                </div>
                <h3 className="mt-5 text-sm font-semibold">Background</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Background">
                  {BACKGROUNDS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      aria-pressed={bg === b.id}
                      disabled={busy}
                      onClick={() => {
                        setBg(b.id);
                        clearResult();
                      }}
                      className={btn(bg === b.id)}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                {layoutPreview && (
                  <p className="mt-4 text-sm text-muted-foreground">{layoutPreview}</p>
                )}
                {status === "working" && progress ? (
                  <div className="mt-5">
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={progress.total}
                      aria-valuenow={progress.done}
                      aria-label="Laying out frames"
                      className="h-2 overflow-hidden rounded-full bg-muted"
                    >
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p role="status" className="text-sm text-muted-foreground">
                        Frame {progress.done} of {progress.total}…
                      </p>
                      <button
                        type="button"
                        onClick={() => abortRef.current?.abort()}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
                      >
                        <X className="size-4" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void convert()}
                    disabled={busy || info.frameCount > MAX_SPRITE_FRAMES}
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
                  >
                    Make sprite sheet
                  </button>
                )}
              </div>
            </div>
          )}
          {result && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">Your sprite sheet is ready</h3>
              <img
                src={result.url}
                alt="Preview of the generated sprite sheet"
                className="mt-4 max-h-96 w-full rounded-xl border border-border bg-muted/40 object-contain"
              />
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <div>
                  <dt className="text-xs text-muted-foreground">Sheet size</dt>
                  <dd className="font-semibold">
                    {result.layout.sheetWidth}×{result.layout.sheetHeight}px
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Grid</dt>
                  <dd className="font-semibold">
                    {result.layout.columns} × {result.layout.rows}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Frames</dt>
                  <dd className="font-semibold">
                    {result.layout.frames.length} · {(result.durationMs / 1000).toFixed(1)}s
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">PNG size</dt>
                  <dd className="font-semibold">{formatBytes(result.blob.size)}</dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => downloadBlob(result.blob, result.fileName)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Download className="size-4" />
                  Download PNG
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      new Blob([spriteJson(result.fileName, result.layout)], {
                        type: "application/json",
                      }),
                      result.fileName.replace(/\.png$/, ".json"),
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
                >
                  <Download className="size-4" />
                  JSON coordinates
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(
                      new Blob([spriteCss(baseName(file.name), result.fileName, result.layout)], {
                        type: "text/css",
                      }),
                      result.fileName.replace(/\.png$/, ".css"),
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
                >
                  <Download className="size-4" />
                  CSS
                </button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Need separate frame files instead? Use the{" "}
                <L to="/gif-splitter" className="text-primary underline-offset-4 hover:underline">
                  GIF splitter
                </L>{" "}
                or{" "}
                <L to="/gif-to-png" className="text-primary underline-offset-4 hover:underline">
                  GIF to PNG
                </L>
                .
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
