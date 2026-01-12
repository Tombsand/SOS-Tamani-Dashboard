<template>
  <main class="px-6 pt-8 pb-12">
    <div class="mx-auto w-full max-w-6xl space-y-6">
      <!-- Header + Inline Search -->
      <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-2xl font-semibold tracking-tight font-">Pilih Lokasi</h1>
        <div class="relative w-full max-w-md">
          <input
            ref="inlineSearchRef"
            @click="openSearch()"
            readonly
            v-model="q"
            type="text"
            placeholder="Cari lokasi… (Ctrl/Cmd+K)"
            class="w-full rounded-xl border border-border/60 bg-background px-4 py-2 text-sm outline-none ring-0 transition focus:border-primary/50 focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="button"
            @click="openSearch()"
            class="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg border border-border/60 px-2 py-0.5 text-xs text-muted-foreground hover:bg-muted/40"
            aria-label="Buka pencarian (Ctrl/Cmd+K)"
            title="Buka pencarian (Ctrl/Cmd+K)"
          >
            ⌘K
          </button>
        </div>
      </header>

      <!-- Grid -->
      <TransitionGroup
        name="list"
        tag="section"
        class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Daftar lokasi"
      >
        <Card
          v-for="(location, idx) in filtered"
          :key="location.id ?? idx"
          class="group relative cursor-pointer overflow-hidden rounded-2xl border border-border/60 bg-card/70 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-primary/30"
          @click="go(location)"
          @keydown.enter.prevent="go(location)"
          role="button"
          tabindex="0"
        >
          <CardContent class="flex items-center gap-4 p-4">
            <!-- Image -->
            <div class="relative">
              <div
                v-if="!imgLoaded[location.id ?? idx]"
                class="h-20 w-20 animate-pulse rounded-xl bg-muted/60"
              />
              <img
                :src="location.locationImage"
                :alt="location.locationName"
                loading="lazy"
                @load="markLoaded(location.id ?? idx)"
                @error="setFallback(location, idx)"
                class="h-20 w-20 rounded-xl object-cover ring-1 ring-border/60 transition-transform duration-300 group-hover:scale-[1.03]"
                :class="{'hidden': !imgLoaded[location.id ?? idx]}"
              />
            </div>

            <!-- Text -->
            <div class="min-w-0">
              <CardTitle class="mb-1">
                <Label class="line-clamp-1 text-lg font-semibold tracking-tight">
                  {{ location.locationName }}
                </Label>
              </CardTitle>
              <Label class="line-clamp-2 text-sm text-muted-foreground">
                {{ location.locationDescription }}
              </Label>

              <!-- Subtle chip -->
              <div class="mt-3 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary/90 ring-1 ring-primary/20">
                <span class="i-lucide-map-pin h-3 w-3"></span>
                <span>Lokasi</span>
              </div>
            </div>
          </CardContent>

          <!-- Hover sheen -->
          <div class="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div class="absolute -inset-px rounded-2xl bg-gradient-to-tr from-primary/10 via-transparent to-primary/10" />
          </div>
        </Card>

        <!-- Empty state -->
        <div
          v-if="filtered.length === 0"
          key="empty"
          class="col-span-full rounded-2xl border border-dashed border-border/60 p-10 text-center text-sm text-muted-foreground"
        >
          Tidak ada lokasi yang cocok dengan “{{ q }}”.
        </div>
      </TransitionGroup>
    </div>

    <!-- Command Palette (Ctrl/Cmd+K) -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="isSearchOpen"
          class="fixed inset-0 z-[100] grid place-items-start bg-black/40 p-4 pt-24"
          @keydown.esc="closeSearch()"
        >
          <Transition name="scale">
            <div
              class="mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-border/60 bg-background shadow-2xl"
              @click.stop
            >
              <!-- Input -->
              <div class="border-b border-border/60 p-3">
                <input
                  ref="paletteInputRef"
                  v-model="paletteQuery"
                  type="text"
                  placeholder="Cari lokasi… ketik untuk memfilter"
                  class="w-full rounded-xl bg-muted/30 px-3 py-2 text-sm outline-none ring-0 transition focus:bg-background focus:ring-2 focus:ring-primary/30"
                  @keydown.down.prevent="moveActive(1)"
                  @keydown.up.prevent="moveActive(-1)"
                  @keydown.enter.prevent="pickActive()"
                />
              </div>

              <!-- Results -->
              <ul class="max-h-80 overflow-y-auto p-2">
                <li
                  v-for="(loc, i) in paletteResults"
                  :key="loc.id ?? i"
                  :class="[
                    'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition',
                    i === activeIdx ? 'bg-primary/10 ring-1 ring-primary/20' : 'hover:bg-muted/40'
                  ]"
                  @mouseenter="activeIdx = i"
                  @click="selectFromPalette(loc)"
                >
                  <img
                    :src="loc.locationImage"
                    alt=""
                    class="h-10 w-10 rounded-lg object-cover ring-1 ring-border/60"
                  />
                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium">{{ loc.locationName }}</p>
                    <p class="truncate text-xs text-muted-foreground">{{ loc.locationDescription }}</p>
                  </div>
                </li>

                <li v-if="paletteResults.length === 0" class="px-3 py-6 text-center text-sm text-muted-foreground">
                  Nggak ketemu apa-apa untuk “{{ paletteQuery }}”.
                </li>
              </ul>

              <!-- Footer -->
              <div class="flex items-center justify-between border-t border-border/60 px-3 py-2 text-[11px] text-muted-foreground">
                <span>↑/↓ pindah • Enter pilih • Esc keluar</span>
                <button @click="closeSearch()" class="rounded-md px-2 py-1 hover:bg-muted/40">Tutup</button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup>
import { computed, reactive, ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import Card from '@/components/ui/card/Card.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import Label from '@/components/ui/label/Label.vue'
import { lokasi } from '@/lib/menuFields'
import router from '@/router'

const q = ref('')
const inlineSearchRef = ref(null)

const imgLoaded = reactive({})
const filtered = computed(() => {
  if (!q.value.trim()) return lokasi
  const s = q.value.toLowerCase()
  return lokasi.filter(l =>
    (l.locationName?.toLowerCase()?.includes(s)) ||
    (l.locationDescription?.toLowerCase()?.includes(s))
  )
})

const go = (data) => {
  localStorage.setItem('location', data.locationName)
  localStorage.setItem('locationId', data.id)
  router.push('/dashboard')
}

const markLoaded = (key) => { imgLoaded[key] = true }

const setFallback = (loc, idx) => {
  const fallback =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
         <rect width="100%" height="100%" rx="12" fill="#e5e7eb"/>
         <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="12" fill="#6b7280">No Image</text>
       </svg>`
    )
  loc.locationImage = fallback
  imgLoaded[loc.id ?? idx] = true
}

/* ---------- Command Palette (Ctrl/Cmd+K) ---------- */
const isSearchOpen = ref(false)
const paletteInputRef = ref(null)
const paletteQuery = ref('')
const activeIdx = ref(0)

const openSearch = async () => {
  isSearchOpen.value = true
  paletteQuery.value = ''
  activeIdx.value = 0
  await nextTick()
  paletteInputRef.value?.focus()
}

const closeSearch = () => {
  isSearchOpen.value = false
  // return focus to inline input for good UX
  nextTick(() => inlineSearchRef.value?.focus())
}

const paletteResults = computed(() => {
  const s = paletteQuery.value.trim().toLowerCase()
  if (!s) return lokasi
  return lokasi.filter(l =>
    (l.locationName?.toLowerCase()?.includes(s)) ||
    (l.locationDescription?.toLowerCase()?.includes(s))
  )
})

const moveActive = (delta) => {
  if (!paletteResults.value.length) return
  const n = paletteResults.value.length
  activeIdx.value = (activeIdx.value + delta + n) % n
}

const pickActive = () => {
  const item = paletteResults.value[activeIdx.value]
  if (item) selectFromPalette(item)
}

const selectFromPalette = (item) => {
  closeSearch()
  // sync inline filter for consistency
  q.value = item.locationName ?? ''
  // small delay so modal closes smoothly before navigation
  setTimeout(() => go(item), 50)
}

const onKey = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    openSearch()
  }
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
/* Modal animations */
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.scale-enter-active, .scale-leave-active { transition: transform .2s ease, opacity .2s ease; }
.scale-enter-from, .scale-leave-to { transform: scale(.96); opacity: 0; }

/* List item appear/reorder animations */
.list-enter-active, .list-leave-active { transition: all .22s ease; }
.list-enter-from { opacity: 0; transform: translateY(6px); }
.list-leave-to { opacity: 0; transform: translateY(-6px); }

/* Icon placeholder if no icon lib */
.i-lucide-map-pin::before { content: "📍"; display: inline-block; }
@media (prefers-reduced-motion: reduce) {
  .group:hover img { transform: none !important; }
}
</style>
