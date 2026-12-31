<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">
        Hawaii bus list</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="Honolulu">Honolulu TheBus
      </h2>

      <h3 class="text-xl font-medium text-gray-200">Old buses</h3>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>55 2003-04 Gillig Low Floor 40' buses in the 500 series</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>In process of retirement since 2024</li>
          <li>Some buses were repainted into the current livery</li>
          <li>Refurbished sometime in 2015, wheelchair ramps and destination signs replaced</li>
        </ul>
        <li>40 2006 New Flyer DE40LFR buses in the 900 series</li>
        <li>9 2007 New Flyer D60LFR buses starting at 142</li>
        <li>30 2009-10 New Flyer DE60LFR buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>10 2009 buses in the 150 series</li>
          <li>20 2010 buses in the 160 series</li>
        </ul>
        <li>318 2010, 2012 Gillig Low Floor 35' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>10 2010 buses in the 50 series</li>
          <li>8 2012 buses in the 60 series</li>
        </ul>
        <li>24 Nova Bus LFS buses in the 200 series</li>
        <li>68 2012-13 Gillig Low Floor 40' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>50 2012 buses in the 230 series</li>
          <li>18 2013 buses in the 280 series</li>
        </ul>
        <li>4 2014 New Flyer XDE60 buses in the 180 series</li>
        <li>29 2014 Gillig Low Floor 40' buses in the 600 series</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Original buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>20 2015 New Flyer XD60 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>10 units starting at 185 assigned to Pearl City</li>
          <li>10 units in the 870 series assigned to Kalihi</li>
        </ul>
        <li>47 2015-17 Gillig Low Floor 40' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>34 2015 buses in the 630 series</li>
          <li>9 2016 buses starting at 664, skipping 666</li>
          <li>4 2017 buses starting at 674</li>
        </ul>
        <li>16 2015-16 Gillig Low Floor HEV 40' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>8 2015 buses in the 950 series</li>
          <li>8 2016 buses starting at 958</li>
        </ul>
        <li>12 2016, 2020 Gillig Low Floor 29' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>4 2016 buses in the 20 series</li>
          <li>8 2020 buses in the 30 series</li>
        </ul>
        <li>16 2018-19 Gillig Low Floor 40' buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>8 2018 buses in the 700 series</li>
          <li>8 2019 buses starting at 709</li>
        </ul>
        <li>17 2019-20 New Flyer XD60 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>9 2019 buses in the 880 series</li>
          <li>8 2020 buses starting at 889</li>
        </ul>
        <li>14 2022-23 Gillig Low Floor 40' buses starting at 4017</li>
        <li>31 2022 New Flyer XD60 buses in the 6000 series</li>
        <li>16 2023-24 Nova Bus LFS Artic buses starting at 6032</li>
        <li>27 2024 New Flyer XD40 buses in the 4030 series</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Electric buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>Bus 3501 as a Gillig Low Floor Plus EV 35' bus</li>
        <li>16 2021 Gillig Low Floor Plus EV 40' buses in the 4000 series</li>
        <li>78 2026 Gillig Low Floor Plus EV 40' buses starting at 4058</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Retired Fleet</h4>
      <p class="text-gray-300 leading-relaxed">This table only shows buses retired after 2021</p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Fleet numbers</th>
            <th>Model</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1997-1998</td>
            <td>301-365</td>
            <td>Gillig Phantom 40'</td>
            <td>Retired between 2017 and 2022, some buses donated to Hele-On</td>
          </tr>
          <tr>
            <td>2000-2001</td>
            <td>801-868</td>
            <td>Gillig Phantom 40'</td>
            <td>Earlier buses were retired in 2022 and replaced by the 4000 series, while later buses retired in 2025 by
              the 4030 series</td>
          </tr>
          <tr>
            <td>2002-2003</td>
            <td>100-131</td>
            <td>New Flyer D60LF</td>
            <td>Retired between 2020 and 2023 by the 6000 series</td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="kaua'i">The Kaua'i Bus</h3>
      <p class="text-gray-300 leading-relaxed">Serves the island of Kaua'i.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="hele-on">Hele-On</h3>
      <p class="text-gray-300 leading-relaxed">Serves the island of Hawaii. Some buses were donated from Honolulu TheBUs.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="maui">Maui Bus</h3>
      <p class="text-gray-300 leading-relaxed">Serves the island of Maui. It has a variety of models, like the ElDorado
        and Gillig buses serving this island.</p>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="redlist">Buses to
        Look Out for</h1>
      <b>This section was updated on Tuesday, December 22, 2026.</b> Active and inactive buses were retrieved from <a
        href="https://pantographapp.com">Pantograph</a> and <a href="https://transsee.ca">Transsee</a>.<br>
      Fleet information was provided by Wikipedia and <a href="https://cptdb.ca">CPTDB</a>.
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-ex">Extinct</summary>
        </details>
        <details>
          <summary class="highlighted-cr">Critically endangered</summary>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-en">Endangered</summary>
          <span class="Splatoon2">TheBus 500 series (2003-04) (29/55): 504, 506, 508-509, 512-513, 515, 519-521, 523,
            525-526, 528-532, 534-536, 538-539, 541, 543, 545, 547, 549, 551</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-vl">Vulnerable</summary>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-nt">Near threatened</summary>
          <span class="Splatoon2">TheBus 900 series (2006) (36/40): 901-910, 912-918, 920, 922-924, 926-940</span><br>
          <span class="Splatoon2">TheBus 2007 buses (9/9)</span><br>
          <span class="Splatoon2">TheBus 150 series (2009) (8/10): 151, 153-156, 158-160</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-lc">Least concern</summary>
          <span class="Splatoon2">TheBus 50 series (2010) (10/10)</span><br>
          <span class="Splatoon2">TheBus 160 series (2010) (18/20): 161-165, 168-180</span><br>
          <span class="Splatoon2">TheBus 200 series (2010) (22/24): 201-203, 205-211, 213-224</span><br>
          <span class="Splatoon2">TheBus 60 series (2012) (8/8)</span><br>

        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-dd">Data deficient</summary>
          <span class="Splatoon2">Maui 400 series (2014) (4/10): 406-409</span><br>

        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          <span class="Splatoon2">TheBus 2021 35' bus 3501: Yes</span>
          <span class="Splatoon2">TheBus 4000 series (2021) (14/16): 4001, 4003-4012, 4014-4016</span><br>
          <span class="Splatoon2">TheBus 2026 buses (20/78): 4058-4077</span><br>

        </details>
      </div>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="gallery">Gallery
      </h1>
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
