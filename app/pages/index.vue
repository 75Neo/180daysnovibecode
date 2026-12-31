<script setup lang="ts">
useSeoDefaults({
  title: "180 ngày cai nghiện vibe code",
  description:
    "180 ngày tự code thuật toán, cấu trúc dữ liệu và design patterns bằng C, C++, Java và JS/TS. Không copy-paste, không để AI viết thay.",
  path: "/",
});

type Rule = {
  title: string;
  description: string;
  to?: string;
  pixelIcon: string;
};

const rules: Rule[] = [
  {
    title: "Tự dựng repo riêng",
    description: "Trang này không lưu gì. Code và note của bạn nằm trên GitHub.",
    to: "/bat-dau",
    pixelIcon: "folder",
  },
  {
    title: "Tự gõ từng dòng",
    description: "Mỗi bài code tay, chạy test, đọc lỗi biên dịch. Không dán từ AI.",
    pixelIcon: "keyboard",
  },
  {
    title: "Viết note ngắn",
    description: "Ghi chỗ bị kẹt và cách thoát. Vài tuần sau đọc lại sẽ thấy khác.",
    pixelIcon: "notebook",
  },
  {
    title: "Đóng tab AI khi làm bài",
    description: "Hỏi hướng đi khi bí là được. Xin code dán thẳng vào thì thôi.",
    pixelIcon: "botoff",
  },
];
</script>

<template>
  <div>
    <!-- ===== HERO ===== -->
    <UPageHero
      orientation="horizontal"
      :links="[
        { label: 'Bắt đầu ngày 1', to: '/challenges/1.mang-va-danh-sach', size: 'xl' },
        { label: 'Xem cách học', to: '/bat-dau', color: 'neutral', variant: 'outline', size: 'xl' },
      ]"
    >
      <template #title>
        <span
          class="font-editorial block text-5xl font-normal leading-[1.06] tracking-tight md:text-6xl"
        >
          180 ngày
          <em class="text-primary italic">cai nghiện</em>
          vibe code.
        </span>
      </template>

      <template #description>
        <p class="text-muted mt-2 max-w-[46ch] text-lg leading-relaxed">
          180 ngày tự tay code thuật toán, cấu trúc dữ liệu và design patterns bằng C, C++, Java và
          JS/TS. Không copy-paste, không để AI viết thay. Code chạy được thì mới sang ngày tiếp.
        </p>
      </template>

      <template #default>
        <div class="flex w-full items-center justify-center md:justify-end">
          <PixelCoder />
        </div>
      </template>
    </UPageHero>

    <UPageSection>
      <img src="/traicainghien.jpg" />
    </UPageSection>

    <!-- ===== 4 QUY ƯỚC — dùng pixel art icons thay lucide ===== -->
    <UPageSection
      orientation="horizontal"
      title="4 quy ước"
      description="Không ai chấm điểm. Đủ 180 commit là xong."
    >
      <!-- Pixel scene bên phải thay cho screenshot placeholder -->
      <template #default>
        <div class="flex justify-center lg:justify-end">
          <pixel-scene />
        </div>
      </template>

      <template #features>
        <div class="grid gap-6 sm:grid-cols-2">
          <div v-for="r in rules" :key="r.title" class="flex flex-col gap-3">
            <!-- Pixel art icon -->
            <div class="leading-none [image-rendering:pixelated]">
              <pixel-icon-folder v-if="r.pixelIcon === 'folder'" />
              <pixel-icon-keyboard v-else-if="r.pixelIcon === 'keyboard'" />
              <pixel-icon-notebook v-else-if="r.pixelIcon === 'notebook'" />
              <pixel-icon-bot-off v-else-if="r.pixelIcon === 'botoff'" />
            </div>
            <div>
              <NuxtLink
                v-if="r.to"
                :to="r.to"
                class="font-editorial text-base font-semibold text-highlighted hover:text-primary transition-colors"
              >
                {{ r.title }}
              </NuxtLink>
              <p v-else class="font-editorial text-base font-semibold text-highlighted">
                {{ r.title }}
              </p>
              <p class="text-muted mt-1 text-sm leading-relaxed">{{ r.description }}</p>
            </div>
          </div>
        </div>
      </template>
    </UPageSection>

    <!-- ===== NĂM CHẶNG ===== -->
    <UPageSection title="Năm chặng">
      <div class="relative mx-auto max-w-6xl">
        <div
          aria-hidden="true"
          class="pointer-events-none absolute bottom-8 left-4 top-8 border-l-2 border-dashed border-default lg:hidden"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute left-[10%] right-[10%] top-4 hidden border-t-2 border-dashed border-default lg:block"
        />
        <ol class="relative grid gap-6 lg:grid-cols-5 lg:gap-2">
          <li v-for="(p, i) in phases" :key="p.title">
            <NuxtLink
              :to="`/challenges?phase=${i}`"
              class="group flex items-center gap-4 rounded-sm py-2 outline-offset-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:translate-y-px lg:flex-col lg:gap-2 lg:py-0 lg:text-center"
            >
              <span
                class="relative z-10 inline-flex size-8 shrink-0 items-center justify-center border-2 border-default font-mono text-xs font-bold text-zinc-950"
                :style="{ background: p.accent }"
                aria-hidden="true"
              >
                {{ String(i + 1).padStart(2, "0") }}
              </span>
              <PixelPhaseArt
                :phase="i"
                class="size-20 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1"
              />
              <div class="min-w-0 flex-1 lg:flex-none">
                <h3
                  class="font-editorial text-base font-semibold leading-snug text-highlighted transition-colors group-hover:text-primary"
                >
                  {{ p.title }}
                </h3>
                <p class="mt-1 font-mono text-xs tabular-nums text-muted">
                  Ngày {{ p.from }}&ndash;{{ p.to }}
                </p>
              </div>
            </NuxtLink>
          </li>
        </ol>
      </div>
    </UPageSection>

    <!-- ===== CTA ===== -->
    <UContainer class="py-12 sm:py-16">
      <section class="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12">
        <div class="max-w-xl">
          <h2 class="font-editorial text-3xl font-bold tracking-tight text-highlighted sm:text-4xl">
            Đọc nền tảng trước khi code
          </h2>
          <p class="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            11 bài ngắn về Big-O, đệ quy, P/NP và nguyên lý thiết kế.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <UButton to="/fundamentals" size="xl">Mở phần nền tảng</UButton>
            <UButton to="/challenges" color="neutral" variant="outline" size="xl">
              180 ngày
            </UButton>
          </div>
        </div>
        <PixelStudyArt class="mx-auto h-auto w-56 sm:w-64 lg:w-72" />
      </section>
    </UContainer>
  </div>
</template>
