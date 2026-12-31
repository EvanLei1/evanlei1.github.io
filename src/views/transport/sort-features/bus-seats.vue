<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <!-- Main Page Title -->
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4">
        Bus Seats
      </h1>

      <h2 class="text-3xl font-bold text-white pt-2">American Seating</h2>
      <p class="text-gray-300 leading-relaxed">American Seating is a company that produces seating for agricultural and
        transportation vehicles. It makes seats suited for local or commuter rides. Some of the seats were available in
        trains as well.</p>
      <h3 class="text-2xl font-semibold text-indigo-400">20xx Recliner</h3>
      <p class="text-gray-300 leading-relaxed">American Seating 2000 series Recliner was mostly used for coach buses
        like the MCI D or J series, but it can also be used on suburban transit buses. It reclines, and the armrest can
        be stowed. Some of the seats do not allow reclining.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">6000 series</h3>
      <p class="text-gray-300 leading-relaxed">There were multiple variants of the American Seating 6400 series,
        primarily the 6466 and the 6468. The 6466 was used on suburban configuration buses, while the 6468 was used on
        urban configuration. The 6468 seats were discontinued in 2017. The 6484 was also used on suburban
        configurations. The 6500 series and the 6600 series were similar to the 6400 series, but it was discontinued
        much earlier.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">BC55</h3>
      <p class="text-gray-300 leading-relaxed">American Seating BC55 is a flip-down seat which folds up when not in use.
      </p>

      <h3 class="text-2xl font-semibold text-indigo-400">Innovator 850</h3>
      <p class="text-gray-300 leading-relaxed">American Seating Innovator 850 uses stainless steel that is easily
        cleaned, and is similar to the 6400 series.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">InSight</h3>
      <p class="text-gray-300 leading-relaxed">American Seating InSight was introduced in 2006 with a lightweight and
        slim profile with injection-molded from glass-reinforced nylon and is anchored with an extruded aluminium base
        and cantilever. The InSight Prime was introduced in 2015 and uses fewer parts and is lighter than the original.
      </p>

      <h3 class="text-2xl font-semibold text-indigo-400">KC548</h3>
      <p class="text-gray-300 leading-relaxed">This kind of seating was mostly used on suburban configured buses.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">Metropolitan</h3>
      <p class="text-gray-300 leading-relaxed">American Seating Metropolitan was introduced in 2002 with pre-formed
        molded fiberglass construction with inserts attached to the sitting area. It was discontinued in 2020.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">Vision</h3>
      <p class="text-gray-300 leading-relaxed">American Seating Vision was introduced in 2008 with a stainless steel
        tube and is similar to InSight, but these seats were vandal and cut resistant.</p>

      <h2 class="text-3xl font-bold text-white pt-2">Freedman Seating Company / 4ONE / USSC / Ster</h2>
      <p class="text-gray-300 leading-relaxed">
        Freedman Seating was mostly used on smaller buses, but the CitiSeat and CitiPro was used in urban settings.
        CitiSeat was manufactured with injection molded ABS plastic fastened to a tubular steel frame, while CitiPro
        uses aluminum and injection molded plastic.
      </p>
      <p class="text-gray-300 leading-relaxed">
        United Safety & Survivability Corportation branded seats as Aries, Gemini, Meridian, and Perch. These seats were
        jointly made with Freedman to create 4ONE in 2005, but ceased in 2017. In 2024, the company was acqquired by
        Ster, and renamed the seats as 4MA and 8MA.
      </p>
      <h3 class="text-2xl font-semibold text-indigo-400">Aries / 4MA</h3>
      <p class="text-gray-300 leading-relaxed">USSC Aries / Ster 4MA was introduced in 2001 and uses stainless or carbon
        steel. The seats may be upholstered and padded or formed thermo plastic.</p>

      <h3 class="text-2xl font-semibold text-indigo-400">Gemini / Marella / 8MA</h3>
      <p class="text-gray-300 leading-relaxed">USSC Gemini / Ster 8MA was introduced in 2011 and uses injection molded
        polymer and other weight-saving materials. USSC / 4ONE Marella was the predecessor of Gemini because it was
        similar.</p>

      <!-- <h3 class="text-2xl font-semibold text-indigo-400">Meridian</h3>
      <p class="text-gray-300 leading-relaxed">USSC Aries / Ster 4MA was introduced in 2001 and uses stainless or carbon
        steel. The seats may be upholstered and padded or formed thermo plastic.</p> -->

      <h3 class="text-2xl font-semibold text-indigo-400">Perch</h3>
      <p class="text-gray-300 leading-relaxed">USSC Aries / Ster 4MA was introduced in 2001 and uses stainless or carbon
        steel. The seats may be upholstered and padded or formed thermo plastic.</p>

      <h2 class="text-3xl font-bold text-white pt-4">Kiel</h2>
      <p class="text-gray-300 leading-relaxed">
        Kiel is a German seating manufacturer for buses and trains. Finding Kiel seats for buses is rare with one
        notable operator being New Jersey Transit.
      </p>
    </main>
    <FooterMenu />
  </div>
</template>

<script setup>
import { useFancybox } from '@/composables/useFancybox';
import { RouterLink } from 'vue-router';
import NavbarMenu from '@/components/navbarMenu.vue';
import FooterMenu from '@/components/footerMenu.vue';

useFancybox();
</script>
