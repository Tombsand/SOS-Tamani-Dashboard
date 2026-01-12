<script setup>
import { onMounted, ref, watch, defineExpose } from "vue";

const props = defineProps({
  text: { type: String, required: true },
  duration: { type: Number, default: 1200 }, // ms
  delay: { type: Number, default: 0 },
  charset: {
    type: String,
    default: "!@#$%^&*()_+-=[]{}|;:,.<>/?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  },
  autoplay: { type: Boolean, default: true },
});

const output = ref("");
let rafId = 0;

function decrypt() {
  cancelAnimationFrame(rafId);
  const target = props.text;
  const start = performance.now() + props.delay;
  const steps = Math.max(12, Math.ceil(props.duration / 16)); // frame count
  const revealOrder = [...target].map((_, i) => i);
  // optional: acak urutan pengungkapan
  for (let i = revealOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [revealOrder[i], revealOrder[j]] = [revealOrder[j], revealOrder[i]];
  }

  const revealed = new Set();

  const loop = (t) => {
    if (t < start) {
      // tampilkan random awal
      output.value = target
        .split("")
        .map((ch) => (ch === " " ? " " : randomChar()))
        .join("");
      rafId = requestAnimationFrame(loop);
      return;
    }

    const progress = Math.min(1, (t - start) / props.duration);
    const revealCount = Math.floor(progress * revealOrder.length);
    revealed.clear();
    for (let i = 0; i < revealCount; i++) revealed.add(revealOrder[i]);

    output.value = target
      .split("")
      .map((ch, i) => {
        if (ch === " ") return " ";
        return revealed.has(i) ? ch : randomChar();
      })
      .join("");

    if (progress < 1) {
      rafId = requestAnimationFrame(loop);
    } else {
      output.value = target; // pastikan final fix
    }
  };

  // respect prefers-reduced-motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    output.value = props.text;
    return;
  }

  rafId = requestAnimationFrame(loop);
}

function randomChar() {
  const set = props.charset;
  return set[Math.floor(Math.random() * set.length)];
}

function play() {
  decrypt();
}

defineExpose({ play });

onMounted(() => {
  output.value = props.autoplay ? "" : props.text;
  if (props.autoplay) decrypt();
});

watch(
  () => props.text,
  () => decrypt()
);
</script>

<template>
  <span
    class="inline-block will-change-[text-shadow,transform] [text-wrap:balance] tracking-tight"
    @mouseenter="play"
  >
    <!-- sedikit glow halus -->
    <span class="drop-shadow-[0_0_6px_rgba(59,130,246,0.25)]">
      {{ output }}
    </span>
  </span>
</template>

<style scoped>
/* opsional: micro-jitter halus saat decrypt */
:host span {
  transition: text-shadow 200ms ease;
}
</style>
