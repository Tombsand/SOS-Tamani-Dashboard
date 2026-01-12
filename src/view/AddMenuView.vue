<template>
  <div class="flex h-screen flex-col bg-background">
    <Navbar />

    <main class="flex-1 overflow-hidden px-6 py-8">
      <div class="mx-auto flex h-full w-full max-w-5xl flex-col gap-6">
        <header>
          <h1 class="text-2xl font-semibold tracking-tight text-foreground">
            Tambah Menu
          </h1>
          <p class="text-sm text-muted-foreground">
            Lengkapi informasi menu dan unggah gambar untuk menambahkan menu
            baru.
          </p>
        </header>

        <Card class="flex-1 overflow-hidden">
          <form class="flex h-full flex-col" @submit.prevent="handleSubmit">
            <CardHeader>
              <CardTitle>Detail Menu</CardTitle>
              <CardDescription
                >Pastikan semua data terisi dengan benar sebelum
                menyimpan.</CardDescription
              >
            </CardHeader>

            <CardContent class="flex-1 overflow-y-auto space-y-8">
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
                    {{ section.description ?? "Lengkapi kolom berikut." }}
                  </p>
                </div>
                <div :class="['grid gap-4', section.columns]">
                  <div
                    v-for="field in section.fields"
                    :key="field.key"
                    class="space-y-2"
                  >
                    <Label :for="field.key">{{ field.label }}</Label>
                    <Input
                      :id="field.key"
                      v-model="menuForm[field.key]"
                      :type="field.type ?? 'text'"
                      :inputmode="
                        field.type === 'number' ? 'decimal' : undefined
                      "
                      :placeholder="field.placeholder"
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
                    Gunakan gambar berformat JPG atau PNG dengan ukuran maksimal
                    2MB.
                  </p>
                </div>
                <div class="grid gap-4 md:grid-cols-[2fr_1fr]">
                  <div class="space-y-2">
                    <Label for="menu-image">Pilih Gambar</Label>
                    <Input
                      id="menu-image"
                      type="file"
                      accept="image/*"
                      @change="handleImageChange"
                    />
                    <p class="text-xs text-muted-foreground">
                      Jika tidak ada gambar yang dipilih, gambar default akan
                      digunakan.
                    </p>
                  </div>
                  <div
                    class="flex flex-col items-center justify-center gap-3 rounded-lg border bg-muted/30 p-4"
                  >
                    <img
                      :src="imagePreview || PLACEHOLDER_IMAGE"
                      alt="Pratinjau gambar menu"
                      class="h-32 w-24 rounded-md object-cover"
                    />
                    <p class="text-xs text-muted-foreground">
                      Pratinjau gambar
                    </p>
                  </div>
                </div>
              </section>
            </CardContent>

            <CardFooter
              class="flex flex-col gap-3 border-t bg-muted/20 p-6 md:flex-row md:justify-end"
            >
              <Button
                type="button"
                variant="outline"
                class="w-full md:w-auto"
                @click="handleCancel"
              >
                Batal
              </Button>
              <Button
                type="submit"
                class="w-full md:w-auto"
                :disabled="isSubmitting"
              >
                <Loader2 v-if="isSubmitting" class="size-4 animate-spin" />
                <span v-else>Simpan Menu</span>
              </Button>
            </CardFooter>
          </form>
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
import { addNewMenuDetail, addNewMenuImage } from "@/fetch";
import {
  createEmptyMenu,
  menuFieldSections,
  numericMenuFields,
} from "@/lib/menuFields";
import router from "@/router";
import { reactive, ref } from "vue";
import { toast } from "vue-sonner";
import { Loader2 } from "lucide-vue-next";

const PLACEHOLDER_IMAGE = "/default-product.png";

const menuForm = reactive(createEmptyMenu());
const imageFile = ref(null);
const imagePreview = ref("");
const isSubmitting = ref(false);

const buildPayload = () => {
  const payload = {};
  Object.entries(menuForm).forEach(([key, value]) => {
    if (numericMenuFields.has(key)) {
      const numericValue = value === "" ? 0 : Number(value);
      payload[key] = Number.isNaN(numericValue) ? 0 : numericValue;
    } else {
      payload[key] = value ?? "";
    }
  });
  return payload;
};

const resetForm = () => {
  Object.assign(menuForm, createEmptyMenu());
  imageFile.value = null;
  imagePreview.value = "";
};

const handleCancel = () => {
  resetForm();
  router.push("/dashboard");
};

const handleImageChange = (event) => {
  const [file] = event.target.files ?? [];
  if (!file) {
    imageFile.value = null;
    imagePreview.value = "";
    return;
  }

  imageFile.value = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.value = e.target?.result ?? "";
  };
  reader.readAsDataURL(file);
};

const handleSubmit = async () => {
  if (!menuForm.kode || !menuForm.nama) {
    toast("Form tidak lengkap", {
      description: "Kode dan nama menu wajib diisi.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
    return;
  }

  isSubmitting.value = true;
  try {
    const payload = buildPayload();
    await addNewMenuDetail(payload);

    if (imageFile.value) {
      const formData = new FormData();
      formData.append("file", imageFile.value);
      await addNewMenuImage(payload.kode, formData);
    }

    toast("Menu berhasil ditambahkan", {
      description: `${payload.nama} telah tersimpan di katalog.`,
      class: "bg-chart-2 p-4 text-white rounded-xl",
    });
    resetForm();
    router.push("/dashboard");
  } catch (error) {
    toast("Gagal menyimpan menu", {
      description: error.message ?? "Terjadi kesalahan saat menyimpan data.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    isSubmitting.value = false;
  }
};
</script>
