<template>
  <header
    class="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
  >
    <div
      class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6"
    >
      <RouterLink to="/dashboard" class="flex items-center gap-3 text-foreground">
        <img
          src="/logo.png"
          alt="SOS"
          class="h-10 w-10 rounded-md object-contain"
        />
        <span class="text-lg font-semibold tracking-tight max-[500px]:hidden">SOS Admin</span>
      </RouterLink>

      <div class="flex gap-3">
        <div class="flex gap-1 items-center">
          <Label>{{ location }}</Label>
          <span class="border-1 border-foreground rounded-full h-2/3"></span>
          <Label @click="handleLogOut" class="hover:text-destructive-foreground">Log Out</Label>
        </div>
        <Button variant="outline" size="sm" class="gap-2" @click="toggleTheme">
          <Transition name="theme-toggle">
            <component :is="isDark ? Sun : Moon" class="size-4" />
          </Transition>
        </Button>
      </div>
    </div>
  </header>
</template>

<script setup>
import Button from "@/components/ui/button/Button.vue";
import { Moon, Sun } from "lucide-vue-next";
import { computed, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import Label from "./ui/label/Label.vue";
import router from "@/router";

const theme = ref("light");

const location = localStorage.getItem("location")

const applyTheme = (value) => {
  document.documentElement.classList.toggle("dark", value === "dark");
  localStorage.setItem("theme", value);
};

const handleLogOut = () => {
  localStorage.removeItem("location")
  localStorage.removeItem("locationId")
  router.push('/')
}

onMounted(() => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    theme.value = savedTheme;
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    theme.value = "dark";
  }
  applyTheme(theme.value);
});

const isDark = computed(() => theme.value === "dark");

const toggleTheme = () => {
  theme.value = isDark.value ? "light" : "dark";
  applyTheme(theme.value);
};
</script>
