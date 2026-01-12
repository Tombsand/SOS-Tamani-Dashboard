<template>
  <div class="flex h-screen flex-col bg-background">
    <Navbar />

    <main class="flex-1 overflow-hidden px-6 py-8">
      <div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-6">
        <header>
          <h1 class="text-2xl font-semibold tracking-tight text-foreground">
            Detail Menu
          </h1>
          <p class="text-sm text-muted-foreground">
            Tinjau informasi lengkap menu berikut untuk memastikan data selalu
            akurat.
          </p>
        </header>

        <Card class="flex-1 overflow-hidden">
          <CardHeader class="space-y-1">
            <CardTitle>{{ menu.nama || "Memuat menu…" }}</CardTitle>
            <CardDescription>
              {{
                menu.kode
                  ? `Kode menu: ${menu.kode}`
                  : "Kode menu akan tampil setelah data berhasil dimuat."
              }}
            </CardDescription>
          </CardHeader>

          <CardContent class="flex-1 overflow-y-auto space-y-8">
            <div v-if="loading" class="space-y-6">
              <div v-for="index in 3" :key="index" class="space-y-4">
                <Skeleton class="h-6 w-48" />
                <div class="grid gap-4 md:grid-cols-3">
                  <Skeleton
                    v-for="skeletonIndex in 6"
                    :key="skeletonIndex"
                    class="h-10"
                  />
                </div>
              </div>
            </div>

            <template v-else>
              <section
                v-for="section in menuFieldSections"
                :key="section.title"
                class="space-y-4"
              >
                <div class="space-y-1">
                  <h2 class="text-lg font-semibold text-foreground">
                    {{ section.title }}
                  </h2>
                  <p class="text-sm text-muted-foreground">
                    {{
                      section.description ??
                      "Informasi berikut hanya dapat dibaca."
                    }}
                  </p>
                </div>
                <div :class="['grid gap-4', section.columns]">
                  <div
                    v-for="field in section.fields"
                    :key="field.key"
                    class="space-y-2"
                  >
                    <Label :for="field.key" class="pointer-events-none">{{ field.label }}</Label>
                    <Input
                      :id="field.key"
                      :model-value="formatCurrency(menu[field.key], section.title)"
                      readonly
                      class="bg-muted/40 pointer-events-none"
                    />
                  </div>
                </div>
              </section>

              <section class="space-y-4">
                <div class="space-y-1">
                  <h2 class="text-lg font-semibold text-foreground">
                    Gambar Menu
                  </h2>
                  <p class="text-sm text-muted-foreground">
                    Berikut adalah gambar yang saat ini digunakan untuk menu
                    ini.
                  </p>
                </div>
                <div
                  class="flex items-center justify-center rounded-lg border bg-muted/30 p-6"
                >
                  <img
                    :src="imageSource"
                    alt="Gambar menu"
                    class="h-56 w-44 rounded-lg object-cover"
                    @error="handleImageError"
                  />
                </div>
              </section>
            </template>
          </CardContent>

          <CardFooter class="flex justify-end gap-3 border-t bg-muted/20 p-6">
            <Button variant="outline" @click="handleBack">Kembali</Button>
            <Button variant="secondary" @click="handleEdit">Ubah Gambar</Button>
          </CardFooter>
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
import CardFooter from "@/components/ui/card/CardFooter.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import Input from "@/components/ui/input/Input.vue";
import Label from "@/components/ui/label/Label.vue";
import Skeleton from "@/components/ui/skeleton/Skeleton.vue";
import { getDetailedMenu } from "@/fetch";
import { createEmptyMenu, menuFieldSections } from "@/lib/menuFields";
import router from "@/router";
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute } from "vue-router";
import { toast } from "vue-sonner";

const API_BACKEND = import.meta.env.VITE_API_BASE_URL_BACKEND;
const PLACEHOLDER_IMAGE = "/default-product.png";

const route = useRoute();
const menu = reactive(createEmptyMenu());
const loading = ref(true);

const imageSource = computed(
  () => `${API_BACKEND}/image/${route.query.id ?? ""}`
);

const handleImageError = (event) => {
  event.target.src = PLACEHOLDER_IMAGE;
};


const formatCurrency = (value, label) => {
  const number = Number(value ?? 0);
  if (number == 0) return 'false';
  if (number == 1) return 'true';
  if(label.includes("Discount")) return `${value}%`
  if(!label.includes("Price")) return value;
  if (!Number.isFinite(number)) return value;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(number);
};

const hydrateMenu = (data) => {
  const hydrated = { ...createEmptyMenu(), ...data };
  Object.entries(hydrated).forEach(([key, value]) => {
    menu[key] = value ?? "";
  });
};

const loadMenu = async () => {
  loading.value = true;
  try {
    const kode = route.query.id;
    if (!kode) {
      throw new Error("Kode menu tidak ditemukan.");
    }
    const data = await getDetailedMenu(kode);
    hydrateMenu(data?.menu ?? {});
  } catch (error) {
    toast("Gagal memuat menu", {
      description:
        error.message ?? "Terjadi kesalahan saat mengambil detail menu.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    loading.value = false;
  }
};

const handleBack = () => {
  router.push("/dashboard");
};

const handleEdit = () => {
  router.push({
    path: "/edit-menu",
    query: { id: route.query.id },
  });
};

onMounted(loadMenu);
</script>
