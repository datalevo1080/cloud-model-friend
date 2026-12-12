import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, Film, Loader2, RotateCcw, UploadCloud, X } from "lucide-react";
import { L } from "@/components/l";
import { formatBytes } from "@/lib/format";
import { cn } from "@/lib/utils";
import { warmupEngine } from "@/lib/gif-engine";
import {
  FPS_CHOICES,
  MAX_CLIP_SECONDS,
  MAX_VIDEO_BYTES,
  WIDTH_CHOICES,
  clampTrim,
  convertVideoToGif,
  formatTime,
  frameTimes,
  inspectVideo,
  isAcceptedVideo,
  outputSize,
  videoBaseName,
  type VideoMeta,
  type VideoQuality,
} from "@/lib/video-to-gif";

type Result = { url: string; size: number; width: number; height: number; frames: number };

export function VideoToGif({ variant = "video" }: { variant?: "video" | "mp4" }) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [meta, setMeta] = useState<VideoMeta | null>(null);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(0);
  const [fps, setFps] = useState<number>(15);
  const [width, setWidth] = useState<number>(480);
  const [quality, setQuality] = useState<VideoQuality>("medium");
  const [status, setStatus] = useState<"idle" | "loading" | "working">("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const cancelledRef = useRef(false);
  const urlsRef = useRef<string[]>([]);
  urlsRef.current = [previewUrl, result?.url].filter(Boolean) as string[];

  useEffect(
    () => () => {
      for (const u of urlsRef.current) URL.revokeObjectURL(u);
    },
    [],
  );

  const clearResult = useCallback(() => {
    setResult((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return null;
    });
  }, []);

  const pick = useCallback(
    async (list: FileList | File[] | null) => {
      const f = list?.[0];
      if (!f) return;
      setError(null);
      clearResult();
      if (!isAcceptedVideo(f)) {
        setError(
          variant === "mp4"
            ? "That isn't an MP4, WebM or MOV file. Pick a video file to convert."
            : "That isn't a video file this tool reads. Use MP4, WebM or MOV.",
        );
        return;
      }
      if (f.size === 0) {
        setError("That file is empty.");
        return;
      }
      if (f.size > MAX_VIDEO_BYTES) {
        setError(
          `That video is ${formatBytes(f.size)} — over the 200 MB browser limit. Trim or compress the clip first; short clips convert best.`,
        );
        return;
      }
      setStatus("loading");
      void warmupEngine();
      try {
        const m = await inspectVideo(f);
        setFile(f);
        setMeta(m);
        const trim = clampTrim(0, Math.min(m.duration, MAX_CLIP_SECONDS), m.duration);
        setStart(trim.start);
        setEnd(trim.end);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(f);
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Couldn't read that video.");
      } finally {
        setStatus("idle");
      }
    },
    [clearResult, variant],
  );

  const frames = useMemo(
    () => (meta ? frameTimes(start, end, fps).length : 0),
    [meta, start, end, fps],
  );
  const out = meta ? outputSize(meta.width, meta.height, width) : null;

  const setTrim = (s: number, e: number) => {
    if (!meta) return;
    const t = clampTrim(s, e, meta.duration);
    setStart(t.start);
    setEnd(t.end);
    clearResult();
  };

  const convert = async () => {
    if (!file || !meta) return;
    setError(null);
    clearResult();
    cancelledRef.current = false;
    setStatus("working");
    setProgress(0);
    try {
      const r = await convertVideoToGif(
        file,
        { start, end, fps, targetWidth: width, quality },
        (done, total) => setProgress(Math.round((done / total) * 100)),
        () => cancelledRef.current,
      );
      setResult({
        url: URL.createObjectURL(r.blob),
        size: r.blob.size,
        width: r.width,
        height: r.height,
        frames: r.frameCount,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed. Try a shorter clip.");
    } finally {
      setStatus("idle");
    }
  };

  const reset = () => {
    clearResult();
    setFile(null);
    setMeta(null);
    setError(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <input
        ref={inputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v"
        className="sr-only"
        aria-label="Choose a video file"
        onChange={(e) => void pick(e.target.files)}
      />
      {!file ? (
        <div
          role="button"
          tabIndex={0}
          aria-label="Add a video: drop it here or press Enter to browse"
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void pick(e.dataTransfer.files);
          }}
          className={cn(
            "flex min-h-52 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/30 px-6 py-10 text-center transition-colors hover:border-primary/60 hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            dragging && "border-primary bg-primary/10",
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {status === "loading" ? (
              <Loader2 className="size-6 animate-spin" aria-hidden="true" />
            ) : (
              <UploadCloud className="size-6" aria-hidden="true" />
            )}
          </span>
          <p className="mt-4 text-base font-semibold">
            <span className="hidden sm:inline">Drop your video here, or </span>
            <span className="text-primary underline-offset-4 hover:underline">
              <span className="sm:hidden">Tap to select a video</span>
              <span className="hidden sm:inline">click to browse</span>
            </span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            MP4, WebM or MOV · up to 200 MB · converts in your browser, never uploaded
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            {previewUrl && (
              <video
                src={previewUrl}
                controls
                muted
                playsInline
                className="max-h-80 w-full rounded-xl bg-black"
              />
            )}
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Film className="size-4" aria-hidden="true" />
              {file.name} · {formatBytes(file.size)}
              {meta && ` · ${meta.width}×${meta.height} · ${formatTime(meta.duration)}`}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
            >
              <RotateCcw className="size-4" aria-hidden="true" /> Choose another video
            </button>
          </div>

          <div className="space-y-5">
            {meta && (
              <>
                <fieldset>
                  <legend className="text-sm font-semibold">
                    Trim — {formatTime(start)} to {formatTime(end)} ({(end - start).toFixed(1)}s,
                    max {MAX_CLIP_SECONDS}s)
                  </legend>
                  <label className="mt-3 block text-sm text-muted-foreground">
                    Start ({formatTime(start)})
                    <input
                      type="range"
                      min={0}
                      max={meta.duration}
                      step={0.1}
                      value={start}
                      onChange={(e) => setTrim(Number(e.target.value), end)}
                      className="mt-1 w-full"
                    />
                  </label>
                  <label className="mt-2 block text-sm text-muted-foreground">
                    End ({formatTime(end)})
                    <input
                      type="range"
                      min={0}
                      max={meta.duration}
                      step={0.1}
                      value={end}
                      onChange={(e) => setTrim(start, Number(e.target.value))}
                      className="mt-1 w-full"
                    />
                  </label>
                  <div className="mt-2 flex gap-3">
                    <label className="text-sm text-muted-foreground">
                      Start (s)
                      <input
                        type="number"
                        min={0}
                        max={meta.duration}
                        step={0.1}
                        value={start}
                        onChange={(e) => setTrim(Number(e.target.value), end)}
                        className="ml-2 w-20 rounded-md border border-border bg-background px-2 py-1 text-foreground"
                      />
                    </label>
                    <label className="text-sm text-muted-foreground">
                      End (s)
                      <input
                        type="number"
                        min={0}
                        max={meta.duration}
                        step={0.1}
                        value={end}
                        onChange={(e) => setTrim(start, Number(e.target.value))}
                        className="ml-2 w-20 rounded-md border border-border bg-background px-2 py-1 text-foreground"
                      />
                    </label>
                  </div>
                </fieldset>

                <div className="grid grid-cols-3 gap-3">
                  <label className="text-sm font-semibold">
                    FPS
                    <select
                      value={fps}
                      onChange={(e) => {
                        setFps(Number(e.target.value));
                        clearResult();
                      }}
                      className="mt-1 w-full rounded-md border border-border bg-background px-2 py-2 font-normal"
                    >
                      {FPS_CHOICES.map((f) => (
                        <option key={f} value={f}>
                          {f} fps
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm font-semibold">
                    Width
                    <select
                      value={width}
                      onChange={(e) => {
                        setWidth(Number(e.target.value));
                        clearResult();
                      }}
                      className="mt-1 w-full rounded-md border border-border bg-background px-2 py-2 font-normal"
                    >
                      {WIDTH_CHOICES.map((w) => (
                        <option key={w} value={w}>
                          {w}px
                        </option>
                      ))}
                      <option value={0}>Original</option>
                    </select>
                  </label>
                  <label className="text-sm font-semibold">
                    Quality
                    <select
                      value={quality}
                      onChange={(e) => {
                        setQuality(e.target.value as VideoQuality);
                        clearResult();
                      }}
                      className="mt-1 w-full rounded-md border border-border bg-background px-2 py-2 font-normal"
                    >
                      <option value="high">High (256 colours)</option>
                      <option value="medium">Medium (192)</option>
                      <option value="low">Low (128, smaller)</option>
                    </select>
                  </label>
                </div>

                <p className="text-sm text-muted-foreground">
                  Output: {out?.width}×{out?.height}, {frames} frames at {fps} fps. Video GIFs are
                  big — shorter, narrower and fewer fps keeps the file small.
                </p>
              </>
            )}

            {status === "working" ? (
              <div>
                <div
                  className="h-3 w-full overflow-hidden rounded-full bg-muted"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Converting… {progress}% — keep this tab open.
                </p>
                <button
                  type="button"
                  onClick={() => (cancelledRef.current = true)}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-accent"
                >
                  <X className="size-4" aria-hidden="true" /> Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void convert()}
                disabled={!meta}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-50"
              >
                Convert to GIF
              </button>
            )}

            {result && (
              <div className="rounded-xl border border-border bg-muted/30 p-4">
                <img
                  src={result.url}
                  alt="Your converted GIF preview"
                  className="max-h-64 w-full rounded-lg object-contain"
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  GIF ready: {result.width}×{result.height}, {result.frames} frames,{" "}
                  {formatBytes(result.size)}.
                </p>
                <a
                  href={result.url}
                  download={`${videoBaseName(file.name)}.gif`}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Download className="size-4" aria-hidden="true" /> Download GIF
                </a>
                {result.size > 1024 * 1024 && (
                  <p className="mt-3 text-sm text-muted-foreground">
                    Over 1 MB? Shrink it with the{" "}
                    <L
                      to="/compress-gif-to-1mb"
                      className="text-primary underline underline-offset-4"
                    >
                      compress to 1MB
                    </L>{" "}
                    or{" "}
                    <L
                      to="/compress-gif-to-256kb"
                      className="text-primary underline underline-offset-4"
                    >
                      256KB
                    </L>{" "}
                    tool, or fit{" "}
                    <L
                      to="/compress-gif-for-discord"
                      className="text-primary underline underline-offset-4"
                    >
                      Discord limits
                    </L>
                    .
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm"
        >
          {error}
        </p>
      )}
    </div>
  );
}
