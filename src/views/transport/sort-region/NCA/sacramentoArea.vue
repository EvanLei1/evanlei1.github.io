<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">
        Sacramento Bus List</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="Sac">Sacramento and Yolo Counties</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="SACrt">Sacramento RT</h3>

      <h4 class="text-xl font-medium text-gray-200">Old buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>5 2006 Orion VII CNG 07.501 buses in the 2600 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Three units remain</li>
        </ul>
        <li>91 2008 Orion VII NG CNG 07.501 buses in the 2800 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>30 buses were refurbished in 2022-23</li>
        </ul>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Original buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>96 2014-16 Gillig BRT Plus CNG 40' buses in the 1500 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>First 30 buses were made in 2014-15</li>
          <li>Remaining 66 buses were made in 2016</li>
        </ul>
        <li>71 2022-23 Gillig BRT Plus CNG 40' buses in the 2200 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>First 30 buses were made in 2022</li>
          <li>Remaining 41 buses were made in 2023</li>
          <li>The last 8 buses were transferred to e-Tran services</li>
        </ul>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Electric buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>6 2019 Proterra Catalyst BE40 buses in the 1910 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>All of them were inactive since early 2025</li>
        </ul>
        <li>3 2021 Gillig Low Floor Plus EV 40' buses in the 2100 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Used in route 142 to Sacramento International Airport</li>
        </ul>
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
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="yolobus">Yolobus</h3>
      <p class="text-gray-300 leading-relaxed">Serves Yolo County including a loop route between these cities and
        Sacramento and the airport. Four of
        eight
        2002 Orion VIIs were still active, making it the Last
        remaining original Orion VIIs in California. The 13 Orion VII NG CNG buses were piggybacked from SACRT and
        were still active. Otherwise, the remaining buses were
        6 MCI D4500CTs, 6 Proterra Catalyst BE40 units, and 28 Gillig Low Floor CNG buses between 2016 and 2025.
      </p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="etran">e-tran</h3>
      <p class="text-gray-300 leading-relaxed">SacRT assumes operations in Elk Grove routes, including peak service to
        Sacramento. The entire fleet was
        based on 14 New Flyer C40LFR and 24 XN40s.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="folsom">Folsom Stage Line</h3>
      <p class="text-gray-300 leading-relaxed">SacRT assumes operations in Folsom routes. There were 5 ElDorado National
        E-Z Rider II BRT CNG buses
        operating in this area.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="sct">South County Transit</h3>
      <p class="text-gray-300 leading-relaxed">Although most buses were Fords in Galt, the three MCI D4500CT buses were
        used for weekdays to Sacramento.
      </p>

      <h2 class="text-3xl font-bold text-white pt-2" id="nSac">North of Sacramento</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="yuba">Yuba Sutter Transit</h3>
      <p class="text-gray-300 leading-relaxed">Local buses use diesel Gillig Low Floor 35' and rural buses use Ford or
        Chevrolet buses. Commuter services
        to
        Sacramento from Yuba or Sutter County use MCI D4500CT units.</p>

      <h2 class="text-3xl font-bold text-white pt-2" id="placerCounty">Placer County and Sierra Nevada</h2>

      <h3 class="text-2xl font-semibold text-indigo-400" id="pct">Placer County Transit</h3>
      <p class="text-gray-300 leading-relaxed">Buses were either Ford, Gillig Low Floor CNG 35', or MCI buses. Some were
        served to downtown Sacramento,
        while Route 10 goes to Watt/I-80 station.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="Roseville">Roseville Transit</h3>
      <p class="text-gray-300 leading-relaxed">Most buses use diesel Gillig Low Floor 35' as well as commuter Gillig BRT
        40' from 2009 and PhoenixEV ZX5
        40'
        for mix.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="Eldorado">El Dorado Transit</h3>
      <p class="text-gray-300 leading-relaxed">Commuter buses from Sacramento to Placerville use MCI D4500CT buses while
        local buses use diesel Gillig Low
        Floor 35'.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="NevadaCo">Nevada County Connects</h3>
      <p class="text-gray-300 leading-relaxed">Most buses were ElDorado National Aero Elite models, with only two
        electric Gillig Low Floor 35' buses.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="TTD">Tahoe Transportation District</h3>
      <p class="text-gray-300 leading-relaxed">These buses travel from South Lake Tahoe to cities in Nevada like Carson
        City and Incline Village. They use
        Gillig, Proterra, Blue Bird, and NABI buses.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="TART">Tahoe Truckee Area Regional Transit</h3>
      <p class="text-gray-300 leading-relaxed">Most buses were Gillig Low Floor buses in North Lake Tahoe, mostly
        running CNG. In Truckee area, there were
        Ford buses.</p>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="redlist">Buses to
        Look Out for</h1>
      <b>This section was updated on Monday, November 23, 2026.</b> Active and inactive buses were retrieved from <a
        href="https://pantographapp.com">Pantograph</a>, <a href="https://transittrack.net/">Transit Track</a>, and
      <a href="https://transsee.ca">Transsee</a>.<br>
      Fleet information was provided by Wikipedia and <a href="https://cptdb.ca">CPTDB</a>.
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-ex">Extinct</summary>
        </details>
        <details>
          <summary class="highlighted-cr">Critically endangered</summary>
          Sacramento:
          <span class="Splatoon2">SacRT 2600 series (2006) (2/5): 2601, 2604,</span> <s>2605</s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-en">Endangered</summary>
          Sacramento:
          <span class="Splatoon2">SacRT 2800 series (2008) (29/91): 2808, 2810, 2813, 2815-2816, 2820-2821, 2833-2834,
            2836, 2838-2839, 2843, 2847, 2849-2850, 2853-2854, 2857, 2860, 2864-2865, 2871-2874, 2876, 2880, 2887</span>
          <s></s><br>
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
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-lc">Least concern</summary>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          Sacramento:
          <summary class="highlighted-dd">Data deficient</summary>
          <span class="Splatoon2">Elk Grove 790 series (2011) (5/6): 791-795</span> <s></s><br>

          Placer County:
          <span class="Splatoon2">Roseville 2009 buses (6/7): 09-408-09-410, 09-412, 09-497-09-498,</span> <s>09-411</s><br>

        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          Sacramento:
          <span class="Splatoon2">SacRT 1910 series (2019) (0/6)</span> <s></s><br>
          <span class="Splatoon2">SacRT 2100 series (2021) (2/3): 2101, 2103,</span> <s>2102</s><br>
          Placer County:
          <span class="Splatoon2">Roseville 24-530 series (2025) (9/10): 24-530-24-536, 24-538-24-539,</span> <s>24-537</s><br>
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
