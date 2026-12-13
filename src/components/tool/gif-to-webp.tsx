import { L } from "@/components/l";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Loader2, RotateCcw, X } from "lucide-react";

import { DropZone } from "./drop-zone";
import { formatBytes, savingsPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import { hasGifMagicBytes } from "@/lib/gif-validate";
import { fetchGifFromUrl } from "@/lib/gif-url";
import { MAX_BYTES } from "@/lib/gif-types";
import { baseName } from "@/lib/gif-frames";
import {
  MAX_WEBP_FRAMES,
  convertGifToWebp,
  inspectGif,
  type ConvertResult,
  type GifWebpInfo,
} from "@/lib/gif-to-webp";

type LoopChoice = "keep" | "forever" | "once";

const WIDTH_CHOICES = [
  { id: "original", label: "Original width", width: null as number | null },
  { id: "720", label: "720px", width: 720 },
  { id: "480", label: "480px", width: 480 },
  { id: "320", label: "320px", width: 320 },
] as const;

export function GifToWebp() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [info, setInfo] = useState<GifWebpInfo | null>(null);
  const [quality, setQuality] = useState(80);
  const [widthId, setWidthId] = useState<(typeof WIDTH_CHOICES)[number]["id"]>("original");
  const [loop, setLoop] = useState<LoopChoice>("keep");
  const [status, setStatus] = useState<"idle" | "reading" | "ready" | "working">("idle");
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(ConvertResult & { url: string; fileName: string }) | null>(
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

  const track = (url: string) => {
    urlsRef.current.push(url);
    return url;
  };

  const clearResult = useCallback(() => setResult(null), []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setFile(null);
    setPreviewUrl(null);
    setInfo(null);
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
        setMessage(`"${picked.name}" — not a real GIF, so there is nothing to convert.`);
        return;
      }
      if (list.length > 1) {
        setMessage("This converter handles one GIF at a time — we kept the first one.");
      }
      setFile(picked);
      setPreviewUrl(track(URL.createObjectURL(picked)));
      setInfo(null);
      setStatus("reading");
      try {
        const meta = await inspectGif(picked);
        setInfo(meta);
        setStatus("ready");
        if (meta.frameCount > MAX_WEBP_FRAMES) {
          setError(
            `That GIF has ${meta.frameCount} frames — over the ${MAX_WEBP_FRAMES}-frame limit for in-browser WebP conversion. Trim it first, then convert.`,
          );
        }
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
      const fetched = await fetchGifFromUrl(url);
      await addFiles([fetched]);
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
      const width = WIDTH_CHOICES.find((c) => c.id === widthId)?.width ?? null;
      const out = await convertGifToWebp(file, {
        quality: quality / 100,
        targetWidth: width && width < info.width ? width : null,
        loopCount: loop === "keep" ? null : loop === "forever" ? 0 : 1,
        signal: controller.signal,
        onProgress: (done, total) => setProgress({ done, total }),
      });
      setResult({
        ...out,
        url: track(URL.createObjectURL(out.blob)),
        fileName: `${baseName(file.name)}.webp`,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "The WebP conversion failed. Try a smaller GIF.",
      );
    } finally {
      setStatus("ready");
      setProgress(null);
      abortRef.current = null;
    }
  };

  const download = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = result.fileName;
    a.click();
  };

  const busy = status === "reading" || status === "working";
  const saving = result && file ? savingsPercent(file.size, result.blob.size) : null;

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
              <span className="mr-2 font-semibold text-primary">2.</span>Pick quality, width and
              looping.
            </li>
            <li className="rounded-xl border border-border bg-card p-4">
              <span className="mr-2 font-semibold text-primary">3.</span>Download the animated WebP.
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
                ? ` · ${info.width}×${info.height} · ${info.frameCount} frames · ${(info.durationMs / 1000).toFixed(1)}s · ${
                    info.loopCount === null
                      ? "plays once"
                      : info.loopCount === 0
                        ? "loops forever"
                        : `loops ${info.loopCount}×`
                  }`
                : ""}
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RotateCcw className="size-4" aria-hidden="true" /> Start over
            </button>
          </div>

          {status === "reading" && (
            <p
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Reading frames…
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
                <div>
                  <label htmlFor="webp-quality" className="text-sm font-semibold">
                    Quality: {quality}
                  </label>
                  <input
                    id="webp-quality"
                    type="range"
                    min={10}
                    max={100}
                    step={5}
                    value={quality}
                    disabled={busy}
                    onChange={(e) => {
                      setQuality(Number(e.target.value));
                      clearResult();
                    }}
                    className="mt-2 w-full accent-primary"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    80 is a good default. Lower = smaller file, softer frames.
                  </p>
                </div>

                <h3 className="mt-5 text-sm font-semibold">Output width</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Output width">
                  {WIDTH_CHOICES.filter((c) => !c.width || c.width < info.width).map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      aria-pressed={widthId === choice.id}
                      disabled={busy}
                      onClick={() => {
                        setWidthId(choice.id);
                        clearResult();
                      }}
                      className={cn(
                        "min-h-11 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        widthId === choice.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-accent",
                      )}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>

                <h3 className="mt-5 text-sm font-semibold">Looping</h3>
                <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Looping">
                  {[
                    { id: "keep" as const, label: "Keep GIF setting" },
                    { id: "forever" as const, label: "Loop forever" },
                    { id: "once" as const, label: "Play once" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={loop === option.id}
                      disabled={busy}
                      onClick={() => {
                        setLoop(option.id);
                        clearResult();
                      }}
                      className={cn(
                        "min-h-11 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        loop === option.id
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-accent",
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                {status === "working" && progress ? (
                  <div className="mt-5">
                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={progress.total}
                      aria-valuenow={progress.done}
                      aria-label="Converting frames"
                      className="h-2 overflow-hidden rounded-full bg-muted"
                    >
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
                        Converting frame {progress.done} of {progress.total}…
                      </p>
                      <button
                        type="button"
                        onClick={() => abortRef.current?.abort()}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <X className="size-4" aria-hidden="true" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void convert()}
                    disabled={busy || info.frameCount > MAX_WEBP_FRAMES}
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                  >
                    Convert to WebP
                  </button>
                )}
              </div>
            </div>
          )}

          {result && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">
                Your {result.animated ? "animated " : ""}WebP is ready
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,240px)_1fr]">
                <img
                  src={result.url}
                  alt="Preview of the converted WebP animation"
                  className="w-full rounded-xl border border-border bg-muted/40 object-contain"
                />
                <div>
                  <dl className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">Original GIF</dt>
                      <dd className="font-semibold">{formatBytes(file.size)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">WebP size</dt>
                      <dd className="font-semibold">
                        {formatBytes(result.blob.size)}
                        {saving !== null && saving > 0 ? ` (${saving}% smaller)` : ""}
                        {saving !== null && saving < 0
                          ? ` (${Math.abs(saving)}% larger — try lower quality or width)`
                          : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Dimensions</dt>
                      <dd className="font-semibold">
                        {result.width}×{result.height}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Frames</dt>
                      <dd className="font-semibold">
                        {result.frameCount} · {(result.durationMs / 1000).toFixed(1)}s
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={download}
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <Download className="size-4" aria-hidden="true" /> Download WebP
                  </button>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Need the GIF itself smaller instead? Use the{" "}
                <L to="/gif-compressor" className="text-primary underline-offset-4 hover:underline">
                  GIF compressor
                </L>{" "}
                or fit an exact limit like{" "}
                <L
                  to="/compress-gif-to-256kb"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  256KB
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
