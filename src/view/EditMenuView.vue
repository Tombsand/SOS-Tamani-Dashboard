<template>
  <div class="flex h-screen flex-col bg-background">
    <Navbar />

    <main class="flex-1 overflow-hidden px-6 py-8">
      <div class="mx-auto flex h-full w-full max-w-4xl flex-col gap-6">
        <header>
          <h1 class="text-2xl font-semibold tracking-tight text-foreground">
            Ubah Gambar Menu
          </h1>
          <p class="text-sm text-muted-foreground">
            Perbarui gambar menu untuk memastikan pelanggan melihat tampilan
            terbaru.
          </p>
        </header>

        <Card class="flex-1 overflow-hidden">
          <form class="flex h-full flex-col" @submit.prevent="handleSubmit">
            <CardHeader>
              <CardTitle>Detail Menu</CardTitle>
              <CardDescription
                >Kode menu tidak dapat diubah, namun gambar dapat diperbarui
                kapan saja.</CardDescription
              >
            </CardHeader>

            <CardContent class="flex-1 space-y-6">
              <div class="space-y-2">
                <Label for="kode" class="pointer-events-none">Kode Menu</Label>
                <Input id="kode" v-model="kode" readonly class="bg-muted/40 pointer-events-none" />
              </div>

              <div class="grid gap-4 md:grid-cols-[2fr_1fr]">
                <div class="space-y-2">
                  <Label for="image">Pilih Gambar Baru</Label>
                  <div @click="handleImageChange" class="border-dashed border-3 rounded-xl h-33 relative flex items-center justify-center">
                    <ArchiveRestore @click="handleImageChange" class="absolute top-26px size-20 opacity-70"/>
                    <Input
                      ref="image"
                      id="image"
                      type="file"
                      accept="image/*"
                      @change="handleImageChange"
                      class="h-30 opacity-0"
                    />
                  </div>
                  <p class="text-xs text-muted-foreground">
                    Pilih gambar baru untuk menggantikan gambar lama. Jika tidak
                    memilih gambar, gambar saat ini akan tetap digunakan.
                  </p>
                </div>
                <div
                  class="flex flex-col items-center justify-center gap-3 rounded-lg border bg-muted/30 p-4"
                >
                  <img
                    :src="currentPreview"
                    alt="Pratinjau gambar menu"
                    class="h-32 w-24 rounded-md object-cover"
                    @error="handleImageError"
                  />
                  <p class="text-xs text-muted-foreground">Pratinjau gambar</p>
                </div>
              </div>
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
                <span v-else>Simpan Perubahan</span>
              </Button>
              <Dialog v-model:open="dialogIsOpen">
                <DialogTrigger>
                  <Button
                    type="button"
                    class="w-full md:w-auto"
                    :disabled="isSubmitting"
                  >
                    <Loader2 v-if="isSubmitting" class="size-4 animate-spin" />
                    <span v-else>Simpan ke Berbagai Cabang</span>
                  </Button>
                </DialogTrigger>
                <DialogContent class="h-3/5 overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Silahkan Pilih Outlet</DialogTitle>
                    <DialogDescription>Pilih outlet yang akan diubah gambarnya</DialogDescription>
                  </DialogHeader>
                  <Progress v-if="isSubmitting" v-model="progressOutlet" />
                  <div class="overflow-y-auto grid gap-2">
                    <div class="flex gap-3 items-center">
                      <Checkbox
                        v-model="checkAllOutlet"
                        id="outlet"
                      />
                      <Label for="outlet" class="text-xl">Pilih Semua Outlet</Label>
                    </div>
                    <div
                      v-for="items in lokasi" :key="items.id"
                      class="flex gap-2"
                    >
                      <Checkbox v-model="selectedOutlets[items.id]" :id="`outlet-${items.id}`"></Checkbox>
                      <Label v-model="selectedOutlets[items.id]" :for="`outlet-${items.id}`">{{ items.locationName }}</Label>
                    </div>
                  </div>

                  <DialogFooter>
                    <DialogClose>
                      <Button
                        type="button"
                        variant="outline"
                        class="w-full md:w-auto"
                      >
                        Batal
                      </Button>
                    </DialogClose>
                    <Button
                      type="button"
                      class="w-full md:w-auto"
                      :disabled="isSubmitting"
                      @click="handleBulkSubmit"
                    >
                      <Loader2 v-if="isSubmitting" class="size-4 animate-spin" />
                      <span v-else>Simpan Perubahan</span>
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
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
import { addBulkMenuImage, addNewMenuImage } from "@/fetch";
import router from "@/router";
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { toast } from "vue-sonner";
import { Loader2, ArchiveRestore  } from "lucide-vue-next";
import { API, lokasi } from "@/lib/menuFields";
import Dialog from "@/components/ui/dialog/Dialog.vue";
import DialogTrigger from "@/components/ui/dialog/DialogTrigger.vue";
import DialogContent from "@/components/ui/dialog/DialogContent.vue";
import DialogTitle from "@/components/ui/dialog/DialogTitle.vue";
import Checkbox from "@/components/ui/checkbox/Checkbox.vue";
import DialogFooter from "@/components/ui/dialog/DialogFooter.vue";
import DialogClose from "@/components/ui/dialog/DialogClose.vue";
import DialogHeader from "@/components/ui/dialog/DialogHeader.vue";
import DialogDescription from "@/components/ui/dialog/DialogDescription.vue";
import Progress from "@/components/ui/progress/Progress.vue";

const API_BACKEND = API();
const PLACEHOLDER_IMAGE = "/default-product.png";

const dialogIsOpen = ref(false)
const progressOutlet = ref(0)
const route = useRoute();
const kode = ref(route.query.id ?? "");
const preview = ref("");
const imageFile = ref(null);
const isSubmitting = ref(false);
const selectedOutlets = reactive({})

const currentPreview = computed(
  () => preview.value || `${API_BACKEND}/image/${kode.value}`
);

const handleImageError = (event) => {
  event.target.src = PLACEHOLDER_IMAGE;
};

const handleCancel = () => {
  router.push("/dashboard");
};

const handleImageChange = (event) => {
  const [file] = event.target.files ?? [];
  if (!file) {
    imageFile.value = null;
    preview.value = "";
    return;
  }

  imageFile.value = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    preview.value = e.target?.result ?? "";
  };
  reader.readAsDataURL(file);
};

const handleSubmit = async () => {
  if (!imageFile.value) {
    toast("Tidak ada perubahan", {
      description: "Silakan pilih gambar baru sebelum menyimpan.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
    return;
  }

  isSubmitting.value = true;
  const formData = new FormData();
  formData.append("file", imageFile.value);

  try {
    await addNewMenuImage(kode.value, formData);
    toast("Gambar berhasil diperbarui", {
      description: "Gambar menu telah diperbarui dengan sukses.",
      class: "bg-chart-2 p-4 text-white rounded-xl",
    });
    router.push("/dashboard");
  } catch (error) {
    toast("Gagal memperbarui gambar", {
      description:
        error.message ?? "Terjadi kesalahan saat memperbarui gambar.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    isSubmitting.value = false;
  }
};

const handleBulkSubmit = async () => {
  const totalSelected = Object.values(selectedOutlets).filter(v => v).length
  if (!imageFile.value) {
    toast("Tidak ada perubahan", {
      description: "Silakan pilih gambar baru sebelum menyimpan.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
    return;
  }

  if (!totalSelected) {
    toast("Gagal memperbarui gambar", {
      description: "Silahkan pilih setidaknya satu outlet.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
    return
  }
  isSubmitting.value = true;
  const formData = new FormData();
  formData.append("file", imageFile.value);

  try {
    for (let index = 1; index < lokasi.length + 1; index++) {
      if(selectedOutlets[index]){
        try{
          await addBulkMenuImage(kode.value, formData, index);
          progressOutlet.value += (1 / totalSelected) *100
        } catch (error) {
          toast("Gagal memperbarui gambar", {
            description: `Gagal memperbarui gambar untuk outlet ${lokasi[index-1].locationName}`,
            variant: "destructive",
            duration: 10000,
            class: "bg-destructive-foreground p-4 text-white rounded-xl",
          });
        }
      }
    }
    toast("Gambar berhasil diperbarui", {
      description: "Gambar menu telah diperbarui dengan sukses.",
      class: "bg-chart-2 p-4 text-white rounded-xl",
    });
  } catch (error) {
    toast("Gagal memperbarui gambar", {
      description: error.message ?? "Terjadi kesalahan saat memperbarui gambar.",
      variant: "destructive",
      class: "bg-destructive-foreground p-4 text-white rounded-xl",
    });
  } finally {
    setTimeout(() => {
      clearOutlet()
      progressOutlet.value = 0
      isSubmitting.value = false;
      router.push('/dashboard')
    }, 1000);
  }
};

const checkAllOutlet = computed({
  get() {
    return Object.values(selectedOutlets).every(val => val === true)
  },
  set(value) {
    for (let key in selectedOutlets) {
      selectedOutlets[key] = value
    }
  }
})

watch(dialogIsOpen, (newVal) => {
  if (newVal) {
    clearOutlet()
  }
})

const clearOutlet = () => {
  lokasi.forEach(loc => selectedOutlets[loc.id] = false)
}

onMounted(() => {
  clearOutlet()
})

</script>
