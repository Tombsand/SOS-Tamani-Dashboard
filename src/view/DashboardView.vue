<template>
  <div
    class="relative flex min-h-screen flex-col overflow-hidden bg-background"
  >
    <div
      class="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(66,133,244,0.14),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(76,29,149,0.22),_transparent_60%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 -z-30 bg-grid-pattern opacity-50 dark:opacity-30"
      aria-hidden="true"
    />

    <Navbar class="fixed top-0 right-0 left-0  z-1000000"/>

    <main class="relative flex-1 overflow-hidden px-4 py-8 sm:px-6 lg:px-8 pt-24.25">
      <div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-8">
        <section
          class="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-background to-secondary/20 p-6 text-foreground shadow-xl shadow-primary/5 transition-all duration-300"
        >
          <div
            class="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full bg-primary/30 blur-3xl sm:-right-20 sm:-top-24"
            aria-hidden="true"
          />
          <div
            class="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-secondary/30 blur-3xl"
            aria-hidden="true"
          />

          <div
            class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <div class="max-w-xl space-y-3">
              <span
                class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-primary"
              >
                <Sparkles class="size-3 animate-float" />
                <span>New</span>
              </span>
              <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">
                <DecryptedText
                  text="Kelola menu restoran dengan lebih mudah"
                  :duration="1000"
                  :delay="150"
                />
              </h1>
              <p class="text-sm text-muted-foreground sm:text-base">
                {{ highlightSummary }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                class="hidden rounded-full border-primary/40 text-primary shadow-sm shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-lg sm:flex"
                :disabled="loading"
                @click="loadMenus"
              >
                <RefreshCw
                  class="size-4"
                  :class="{ 'animate-spin': loading }"
                />
                <span class="sr-only">Muat ulang data menu</span>
              </Button>
              <!-- <Button
                class="w-full rounded-full bg-gradient-to-r from-primary to-primary/80 px-6 py-2 text-base font-medium text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                @click="handleAddMenu"
              >
                <Plus class="size-4" />
                Tambah Menu
              </Button> -->
            </div>
          </div>
        </section>

        <TransitionGroup
          v-if="!loading && menus.length > 0"
          name="fade"
          tag="div"
          class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <article
            v-for="stat in statsCards"
            :key="stat.label"
            class="relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm shadow-primary/5 backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <span
              class="absolute inset-x-0 -top-24 h-24 bg-gradient-to-b from-primary/10 to-transparent"
              aria-hidden="true"
            />
            <div class="flex items-center justify-between gap-4">
              <div class="space-y-1">
                <p
                  class="text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  {{ stat.label }}
                </p>
                <p class="text-2xl font-semibold text-foreground">
                  {{ stat.value }}
                </p>
                <p class="text-xs text-muted-foreground">
                  {{ stat.description }}
                </p>
              </div>
              <component
                :is="stat.icon"
                class="size-9 shrink-0 rounded-2xl bg-primary/10 p-2 text-primary"
              />
            </div>
          </article>
        </TransitionGroup>

        <Card
          class="relative flex h-full flex-col overflow-hidden border-border/60 bg-background/80 shadow-lg shadow-primary/5 backdrop-blur"
        >
          <CardHeader
            class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div class="space-y-1">
              <CardTitle class="text-2xl">Menu</CardTitle>
              <CardDescription>{{
                loading ? "Memuat data menu…" : resultSummary
              }}</CardDescription>
            </div>
            <div
              class="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-end"
            >
              <div class="relative w-full sm:w-72">
                <Search
                  class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  v-model="searchTerm"
                  type="search"
                  placeholder="Cari nama atau kode menu…"
                  class="w-full rounded-full border border-border/80 bg-background/70 pl-10 pr-12 shadow-inner"
                />
                <Button
                  v-if="searchTerm"
                  type="button"
                  variant="ghost"
                  size="icon"
                  class="absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-full text-muted-foreground transition hover:text-foreground"
                  @click="resetSearch"
                >
                  ×
                </Button>
              </div>
              <Button
                variant="outline"
                size="sm"
                class="flex w-full items-center justify-center gap-2 rounded-full border-dashed border-border/70 sm:w-auto"
                :disabled="loading"
                @click="loadMenus"
              >
                <RefreshCw
                  class="size-4"
                  :class="{ 'animate-spin': loading }"
                />
                Segarkan Data
              </Button>
            </div>
          </CardHeader>

          <CardContent class="flex-1 overflow-hidden p-0">
            <div v-if="loading" class="space-y-4 p-6">
              <div
                v-for="skeletonIndex in 4"
                :key="`skeleton-${skeletonIndex}`"
                class="grid gap-4 md:grid-cols-7"
              >
                <Skeleton class="h-6" v-for="column in 7" :key="column" />
              </div>
            </div>

            <div
              v-else-if="showEmptyState"
              class="flex h-full flex-col items-center justify-center gap-4 p-6 text-center"
            >
              <div class="rounded-full bg-muted p-5 shadow-inner">
                <UtensilsCrossed class="size-10 text-muted-foreground" />
              </div>
              <div class="space-y-2">
                <h2 class="text-lg font-semibold text-foreground">
                  Belum ada menu yang tersimpan
                </h2>
                <p class="text-sm text-muted-foreground">
                  Tambahkan menu pertama Anda dan mulai susun katalog hidangan.
                </p>
              </div>
              <Button class="rounded-full" @click="handleAddMenu">
                <Plus class="size-4" />
                Tambah Menu Pertama
              </Button>
            </div>

            <div
              v-else-if="showNoResults"
              class="flex h-full flex-col items-center justify-center gap-4 p-6 text-center"
            >
              <div class="rounded-full bg-primary/10 p-5 text-primary">
                <Search class="size-10" />
              </div>
              <div class="space-y-2">
                <h2 class="text-lg font-semibold text-foreground">
                  Tidak ditemukan menu
                </h2>
                <p class="text-sm text-muted-foreground">
                  Tidak ada menu yang cocok dengan kata kunci "{{
                    searchTerm
                  }}". Coba gunakan kata kunci lain.
                </p>
              </div>
              <Button
                variant="outline"
                class="rounded-full"
                @click="resetSearch"
              >
                Bersihkan Pencarian
              </Button>
            </div>

            <div v-else class="flex h-full flex-col">
              <div class="hidden overflow-auto md:block">
                <Table class="min-w-[64rem] text-center">
                  <thead class="bg-muted/50">
                    <TableRow>
                      <TableHead class="w-16 text-center">No.</TableHead>
                      <TableHead class="text-center">Gambar</TableHead>
                      <TableHead class="text-center">Nama</TableHead>
                      <TableHead class="text-center">Harga 1</TableHead>
                      <TableHead class="text-center">Harga 2</TableHead>
                      <TableHead class="text-center">Harga 3</TableHead>
                      <TableHead class="text-center">Aksi</TableHead>
                    </TableRow>
                  </thead>
                  <TransitionGroup name="fade" tag="tbody">
                    <TableRow
                      v-for="(item, index) in paginatedMenus"
                      :key="item.kode"
                      class="transition-all duration-300 hover:bg-primary/5"
                    >
                      <TableCell>{{ displayIndex(index) }}</TableCell>
                      <TableCell>
                        <img
                          :src="`${API_BACKEND}/image/${item.kode}`"
                          :alt="`Gambar ${item.nama}`"
                          class="mx-auto aspect-[4/5] h-24 w-20 rounded-xl object-cover shadow-sm"
                          loading="lazy"
                          @error="handleImageError"
                        />
                      </TableCell>
                      <TableCell class="font-medium text-left text-foreground">
                        <div class="flex flex-col">
                          <span>{{ item.nama }}</span>
                          <span class="text-xs text-muted-foreground">{{
                            item.kode
                          }}</span>
                        </div>
                      </TableCell>
                      <TableCell>{{ formatCurrency(item.hjual1) }}</TableCell>
                      <TableCell>{{ formatCurrency(item.hjual2) }}</TableCell>
                      <TableCell>{{ formatCurrency(item.hjual3) }}</TableCell>
                      <TableCell>
                        <div
                          class="flex flex-wrap items-center justify-center gap-2"
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            class="rounded-full"
                            @click="handleViewMenu(item)"
                          >
                            <Eye class="size-4" />
                            <span>Lihat</span>
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            class="rounded-full"
                            @click="handleEditMenu(item)"
                          >
                            <Pencil class="size-4" />
                            <span>Edit</span>
                          </Button>
                          <Dialog>
                            <DialogTrigger as-child>
                              <Button
                                variant="destructive"
                                size="sm"
                                class="rounded-full"
                              >
                                <Trash2 class="size-4" />
                                <span>Hapus</span>
                              </Button>
                            </DialogTrigger>
                            <DialogContent class="sm:max-w-[420px]">
                              <DialogHeader>
                                <DialogTitle>Hapus menu</DialogTitle>
                                <DialogDescription>
                                  Menu <strong>{{ item.nama }}</strong> akan
                                  dihapus secara permanen. Tindakan ini tidak
                                  dapat dibatalkan.
                                </DialogDescription>
                              </DialogHeader>
                              <DialogFooter class="gap-2 sm:flex-row">
                                <DialogClose as-child>
                                  <Button variant="outline" class="rounded-full"
                                    >Batalkan</Button
                                  >
                                </DialogClose>
                                <Button
                                  variant="destructive"
                                  class="rounded-full"
                                  :disabled="deletingKode === item.kode"
                                  @click="handleDeleteMenu(item)"
                                >
                                  <Loader2
                                    v-if="deletingKode === item.kode"
                                    class="size-4 animate-spin"
                                  />
                                  <span v-else>Hapus</span>
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TransitionGroup>
                </Table>
              </div>

              <TransitionGroup
                name="fade"
                tag="div"
                class="grid gap-4 p-4 md:hidden"
              >
                <article
                  v-for="(item, index) in paginatedMenus"
                  :key="`card-${item.kode}`"
                  class="flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm shadow-primary/10"
                >
                  <div class="flex items-center gap-4">
                    <img
                      :src="`${API_BACKEND}/image/${item.kode}`"
                      :alt="`Gambar ${item.nama}`"
                      class="h-24 w-20 shrink-0 rounded-xl object-cover shadow-sm"
                      loading="lazy"
                      @error="handleImageError"
                    />
                    <div class="flex flex-1 flex-col gap-1">
                      <div class="flex items-center justify-between">
                        <h3 class="text-lg font-semibold text-foreground">
                          {{ item.nama }}
                        </h3>
                        <span class="text-sm font-medium text-muted-foreground"
                          >#{{ displayIndex(index) }}</span
                        >
                      </div>
                      <p
                        class="text-xs uppercase tracking-wide text-muted-foreground"
                      >
                        {{ item.kode }}
                      </p>
                      <div class="grid grid-cols-3 gap-2 text-sm">
                        <span
                          class="rounded-lg bg-primary/10 px-2 py-1 text-center text-primary"
                        >
                          {{ formatCurrency(item.hjual1) }}
                        </span>
                        <span
                          class="rounded-lg bg-primary/10 px-2 py-1 text-center text-primary"
                        >
                          {{ formatCurrency(item.hjual2) }}
                        </span>
                        <span
                          class="rounded-lg bg-primary/10 px-2 py-1 text-center text-primary"
                        >
                          {{ formatCurrency(item.hjual3) }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div
                    class="flex flex-wrap items-center justify-between gap-2"
                  >
                    <div class="text-xs text-muted-foreground">
                      Terakhir diperbarui:
                      <span class="font-medium text-foreground">
                        {{ formatUpdatedAt(item.updated_at) }}
                      </span>
                    </div>
                    <div
                      class="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto"
                    >
                      <Button
                        variant="outline"
                        size="sm"
                        class="flex-1 rounded-full sm:flex-none"
                        @click="handleViewMenu(item)"
                      >
                        <Eye class="size-4" />
                        Lihat
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        class="flex-1 rounded-full sm:flex-none"
                        @click="handleEditMenu(item)"
                      >
                        <Pencil class="size-4" />
                        Edit
                      </Button>
                      <Dialog>
                        <DialogTrigger as-child>
                          <Button
                            variant="destructive"
                            size="sm"
                            class="flex-1 rounded-full sm:flex-none"
                          >
                            <Trash2 class="size-4" />
                            Hapus
                          </Button>
                        </DialogTrigger>
                        <DialogContent class="sm:max-w-[420px]">
                          <DialogHeader>
                            <DialogTitle>Hapus menu</DialogTitle>
                            <DialogDescription>
                              Menu <strong>{{ item.nama }}</strong> akan dihapus
                              secara permanen. Tindakan ini tidak dapat
                              dibatalkan.
                            </DialogDescription>
                          </DialogHeader>
                          <DialogFooter class="gap-2 sm:flex-row">
                            <DialogClose as-child>
                              <Button variant="outline" class="rounded-full"
                                >Batalkan</Button
                              >
                            </DialogClose>
                            <Button
                              variant="destructive"
                              class="rounded-full"
                              :disabled="deletingKode === item.kode"
                              @click="handleDeleteMenu(item)"
                            >
                              <Loader2
                                v-if="deletingKode === item.kode"
                                class="size-4 animate-spin"
                              />
                              <span v-else>Hapus</span>
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </article>
              </TransitionGroup>

              <div
                class="flex items-center justify-center border-t border-border/60 bg-muted/10 p-4"
              >
                <Pagination
                  v-model:page="page"
                  :items-per-page="itemsPerPage"
                  :total="filteredMenus.length"
                  :disabled="filteredMenus.length <= itemsPerPage"
                >
                  <PaginationContent v-slot="{ items }">
                    <PaginationPrevious
                      :disabled="page === 1"
                      class="rounded-full"
                      @click="goToPrevious"
                    />
                    <template
                      v-for="(item, itemIndex) in items"
                      :key="`${item.type}-${itemIndex}`"
                    >
                      <PaginationItem
                        v-if="item.type === 'page'"
                        :value="item.value"
                        :is-active="item.value === page"
                        class="rounded-full"
                        @click="page = item.value"
                      >
                        {{ item.value }}
                      </PaginationItem>
                      <PaginationEllipsis v-else />
                    </template>
                    <PaginationNext
                      :disabled="page === totalPages"
                      class="rounded-full"
                      @click="goToNext"
                    />
                  </PaginationContent>
                </Pagination>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  </div>
</template>

<script setup>
import Navbar from "@/components/Navbar.vue";
import Button from "@/components/ui/button/Button.vue";
import Card from "@/components/ui/card/Card.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import CardDescription from "@/components/ui/card/CardDescription.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import Dialog from "@/components/ui/dialog/Dialog.vue";
import DialogClose from "@/components/ui/dialog/DialogClose.vue";
import DialogContent from "@/components/ui/dialog/DialogContent.vue";
import DialogDescription from "@/components/ui/dialog/DialogDescription.vue";
import DialogFooter from "@/components/ui/dialog/DialogFooter.vue";
import DialogHeader from "@/components/ui/dialog/DialogHeader.vue";
import DialogTitle from "@/components/ui/dialog/DialogTitle.vue";
import DialogTrigger from "@/components/ui/dialog/DialogTrigger.vue";
import Input from "@/components/ui/input/Input.vue";
import Pagination from "@/components/ui/pagination/Pagination.vue";
import PaginationContent from "@/components/ui/pagination/PaginationContent.vue";
import PaginationEllipsis from "@/components/ui/pagination/PaginationEllipsis.vue";
import PaginationItem from "@/components/ui/pagination/PaginationItem.vue";
import PaginationNext from "@/components/ui/pagination/PaginationNext.vue";
import PaginationPrevious from "@/components/ui/pagination/PaginationPrevious.vue";
import Skeleton from "@/components/ui/skeleton/Skeleton.vue";
import Table from "@/components/ui/table/Table.vue";
import TableCell from "@/components/ui/table/TableCell.vue";
import TableHead from "@/components/ui/table/TableHead.vue";
import TableRow from "@/components/ui/table/TableRow.vue";
import DecryptedText from "@/components/ui/DecryptedText.vue";
import { deleteMenu, getAllMenu } from "@/fetch";
import router from "@/router";
import { computed, onMounted, ref, watch } from "vue";
import { toast } from "vue-sonner";
import {
  Eye,
  ListChecks,
  Loader2,
  Pencil,
  PiggyBank,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  Trash2,
  UtensilsCrossed,
} from "lucide-vue-next";
import { API } from "@/lib/menuFields";

const API_BACKEND = API();
const PLACEHOLDER_IMAGE = "/default-product.png";
const itemsPerPage = 20;
const priceKeys = ["hjual1", "hjual2", "hjual3"];

const loading = ref(false);
const menus = ref([]);
const searchTerm = ref("");
const page = ref(1);
const deletingKode = ref(null);

const filteredMenus = computed(() => {
  const query = searchTerm.value.trim().toLowerCase();
  if (!query) return menus.value;
  return menus.value.filter((menu) => {
    const name = String(menu.nama ?? "").toLowerCase();
    const code = String(menu.kode ?? "").toLowerCase();
    return name.includes(query) || code.includes(query);
  });
});

const totalPages = computed(() => {
  const total = filteredMenus.value.length;
  return total === 0 ? 1 : Math.ceil(total / itemsPerPage);
});

const paginatedMenus = computed(() => {
  const start = (page.value - 1) * itemsPerPage;
  return filteredMenus.value.slice(start, start + itemsPerPage);
});

const resultSummary = computed(() => {
  if (loading.value) return "Memuat data menu…";
  if (menus.value.length === 0) return "Belum ada menu yang tersimpan.";
  if (!searchTerm.value.trim()) {
    return `Total menu: ${menus.value.length}`;
  }
  return `${filteredMenus.value.length} menu ditemukan dari ${menus.value.length} total menu.`;
});

const highlightSummary = computed(() => {
  if (loading.value) return "Memuat data menu terbaru…";
  if (menus.value.length === 0) {
    return "Belum ada menu yang tersimpan. Mulai dengan menambahkan menu pertama Anda.";
  }
  if (searchTerm.value.trim()) {
    if (filteredMenus.value.length === 0) {
      return `Tidak ada menu yang cocok dengan "${searchTerm.value}".`;
    }
    return `${filteredMenus.value.length} menu sesuai pencarian Anda siap dikelola.`;
  }
  return `Anda memiliki ${menus.value.length} menu aktif yang siap menarik pelanggan.`;
});

const priceInsights = computed(() => {
  const insight = {
    average: 0,
    highest: { value: 0, menu: "-" },
    lowest: { value: 0, menu: "-" },
  };

  const prices = [];

  menus.value.forEach((menu) => {
    priceKeys.forEach((key) => {
      const price = Number(menu[key]);
      if (Number.isFinite(price) && price > 0) {
        prices.push(price);
        if (price > insight.highest.value) {
          insight.highest = {
            value: price,
            menu: menu.nama ?? menu.kode ?? "-",
          };
        }
        if (insight.lowest.value === 0 || price < insight.lowest.value) {
          insight.lowest = {
            value: price,
            menu: menu.nama ?? menu.kode ?? "-",
          };
        }
      }
    });
  });

  if (prices.length === 0) {
    insight.lowest = { value: 0, menu: "-" };
    return insight;
  }

  const total = prices.reduce((sum, value) => sum + value, 0);
  insight.average = total / prices.length;

  if (insight.lowest.value === 0 && prices.length) {
    const min = Math.min(...prices);
    const target = menus.value.find((menu) =>
      priceKeys.some((key) => Number(menu[key]) === min)
    );
    insight.lowest = {
      value: min,
      menu: target?.nama ?? target?.kode ?? "-",
    };
  }

  return insight;
});

const statsCards = computed(() => {
  if (menus.value.length === 0) return [];

  const formatValue = (value) =>
    value > 0 ? formatCurrency(value) : "Belum ada harga";

  return [
    {
      label: "Total Menu",
      value: menus.value.length,
      description:
        filteredMenus.value.length === menus.value.length
          ? "Semua menu ditampilkan"
          : `${filteredMenus.value.length} menu sesuai filter`,
      icon: ListChecks,
    },
    {
      label: "Menu Termahal",
      value: formatValue(priceInsights.value.highest.value),
      description: priceInsights.value.highest.menu,
      icon: TrendingUp,
    },
    {
      label: "Menu Termurah",
      value: formatValue(priceInsights.value.lowest.value),
      description: priceInsights.value.lowest.menu,
      icon: PiggyBank,
    },
    {
      label: "Harga Rata-rata",
      value: formatValue(priceInsights.value.average),
      description: "Dihitung dari semua variasi harga",
      icon: Sparkles,
    },
  ];
});

const showEmptyState = computed(() => menus.value.length === 0);
const showNoResults = computed(
  () => !showEmptyState.value && filteredMenus.value.length === 0
);

watch([page, totalPages], ([currentPage, total]) => {
  if (currentPage > total) {
    page.value = total;
  }
  if (currentPage < 1) {
    page.value = 1;
  }
});

watch(
  () => filteredMenus.value.length,
  () => {
    if (filteredMenus.value.length === 0) {
      page.value = 1;
    } else if (page.value > totalPages.value) {
      page.value = totalPages.value;
    }
  }
);

watch(searchTerm, () => {
  page.value = 1;
});

const formatCurrency = (value) => {
  const number = Number(value ?? 0);
  if (!Number.isFinite(number) || number <= 0) return "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(number);
};

const displayIndex = (index) => (page.value - 1) * itemsPerPage + index + 1;

const handleImageError = (event) => {
  event.target.src = PLACEHOLDER_IMAGE;
};

const handleAddMenu = () => {
  router.push("/add-menu");
};

const handleViewMenu = (menu) => {
  router.push({
    path: "/view-menu",
    query: { id: menu.kode },
  });
};

const handleEditMenu = (menu) => {
  router.push({
    path: "/edit-menu",
    query: { id: menu.kode },
  });
};

const formatUpdatedAt = (value) => {
  if (!value) return "Tidak tersedia";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Tidak tersedia";
  }
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const resetSearch = () => {
  searchTerm.value = "";
};

const goToPrevious = () => {
  if (page.value > 1) {
    page.value -= 1;
  }
};

const goToNext = () => {
  if (page.value < totalPages.value) {
    page.value += 1;
  }
};

const loadMenus = async () => {
  loading.value = true;
  try {
    const data = await getAllMenu();
    menus.value = data?.menus ?? [];
  } catch (error) {
    menus.value = [];
    toast("Gagal memuat menu", {
      description: error.message ?? "Terjadi kesalahan saat memuat data.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    loading.value = false;
  }
};

const handleDeleteMenu = async (menu) => {
  deletingKode.value = menu.kode;
  try {
    await deleteMenu(menu.kode);
    menus.value = menus.value.filter((item) => item.kode !== menu.kode);
    toast("Menu dihapus", {
      description: `${menu.nama} telah berhasil dihapus.`,
      class: "bg-chart-2 p-4 text-white rounded-xl",
    });
  } catch (error) {
    toast("Gagal menghapus", {
      description: error.message ?? "Terjadi kesalahan saat menghapus menu.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    deletingKode.value = null;
  }
};

onMounted(loadMenus);
</script>