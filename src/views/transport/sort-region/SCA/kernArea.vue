<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">Kern
        and Santa Barbara Counties Bus List</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="kernCounty">Kern County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="GET">Golden Empire Transit</h3>
      <h4 class="text-xl font-medium text-gray-200">Active Fleet</h4>
      <h5 class="text-lg font-medium text-gray-300">Old buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li><b><mark class="highlighted-cr">Critically endangered</mark></b> 12 2012 New Flyer C40LFR buses starting at
          1035
        </li>
        <li><b><mark class="highlighted-lc">Active</mark></b> 15 2013 New Flyer XN40 buses starting at 1047</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Original buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>24 2018 New Flyer XN40 buses starting at 1062</li>
        <li>21 2021 Gillig Low Floor CNG 40' buses in the 2100 series</li>
        <li>10 2026 New Flyer XN40 buses in the 2600 series</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Electric buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>15 2021-22, 2024 New Flyer XHE40 buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>5 2021 buses in the H2100 series</li>
          <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
            <li>Bus H2105 caught fire in 2022 and retired</li>
          </ul>
          <li>5 2022 buses in the H2200 series</li>
          <li>5 2024 buses in the H2400 series</li>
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
        <tbody>
          <tr>
            <td>2009-2011</td>
            <td>1001-1034</td>
            <td>New Flyer C40LFR</td>
            <td>First 27 buses were made in 2009, next 5 in 2010, and 2 in 2011. It has Luminator signs and ZF
              transmissions. It was replaced with 2100 series and H2100 series for 2009 models, H2200 series for
              2010 models, and H2400 series for 2011 models.</td>
          </tr>
          <tr>
            <td>2016, 2020</td>
            <td>900-902</td>
            <td>MCI D4500CT CNG</td>
            <td>Retired due to route X92 discontinuation in 2024. Bus 902 is a 2020 unit.</td>
          </tr>
        </tbody>
      </table>
      <h3 class="text-2xl font-semibold text-indigo-400" id="KernTransit">Kern Transit</h3>
      <p class="text-gray-300 leading-relaxed">Most of the buses use either ElDorado National Axess BRT 35' or 40' in
        diesel or CNG, some Ford and Freightliner buses with or without CNG, and some BYD buses.
      </p>

      <h2 class="text-3xl font-bold text-white pt-2" id="SLOCounty">San Luis Obispo County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="SLORTA">San Luis Obispo Regional Transit Authority</h3>
      <h4 class="text-xl font-medium text-gray-200">Active Fleet</h4>
      <table>
        <thead>
          <tr>
            <th>Main</th>
            <th>South County Transit</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>24 Gillig Low Floor 40' buses</li>
                <ul>
                  <li>7 2013 units in the 1300 series</li>
                  <li>8 2015 units in the 1500 series</li>
                  <li>3 2018 units in the 1800 series</li>
                  <li>3 2019 units in the 1910 series</li>
                  <li>2 2021 units in the 2100 series</li>
                  <li>Bus 2401 as a 2024 unit</li>
                </ul>
              </ul>
            </td>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>4 Gillig Low Floor 35' buses</li>
                <ul>
                  <li>3 2013 units starting at 1308</li>
                  <li>Bus 1509 as a 2015 unit</li>
                </ul>
              </ul>
            </td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th colspan="2">Electric buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="2">
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>7 Gillig Low Floor Plus EV 40' buses</li>
                <ul>
                  <li>2 2021 units in the 2100 series</li>
                  <li>5 2025 units in the 2500 series</li>
                </ul>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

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
            <td>2008</td>
            <td>167-168</td>
            <td>Gillig Phantom 40'</td>
            <td>Retired somewhere in 2021 by the 2100 series. It is one of the last Gillig Phantom buses made, and the last order in California.</td>
          </tr>
          <tr>
            <td>2010</td>
            <td>1011-1012</td>
            <td>ElDorado National E-Z Rider II MAX 35'</td>
            <td>Retired somewhere in 2023. It was used for the South County Transit service.</td>
          </tr>
          <tr>
            <td>2010</td>
            <td>1101</td>
            <td>ElDorado National Axess BRT 40'</td>
            <td>Ex-demonstrator bus. Retired in 2024, and sold to LA Charter Bus Lines.</td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="KernTransit">San Luis Obispo Transit</h3>
      <p class="text-gray-300 leading-relaxed">Serves the city of San Luis Obispo. Most of the buses were Gillig, with
        one Proterra electric bus, one New Flyer XE35, and one Alexander Dennis Enviro500 from 2010.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="SMRTCA">Santa Maria Area Transit</h3>
      <p class="text-gray-300 leading-relaxed">Operates within Santa Maria. Most of the buses were Gillig Low Floor
        diesel buses from 2018 to 2021, 2022 Proterra ZX5 35', Karsan e-Jest, 2024 New Flyer XE35, and 2025 Gillig Low
        Floor Plus EV 35'. There were a couple of 2014 Gillig Low Floor 40' buses left. They also provide service to
        Lompoc and Solvang as the Breeze using Gillig BRT and Low Floor buses.</p>

      <h2 class="text-3xl font-bold text-white pt-2" id="SBCounty">Santa Barbara County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="CAX">Clean Air Express</h3>
      <p class="text-gray-300 leading-relaxed">Serves Santa Barbara County with routes from Lompoc and Santa Maria to
        Santa Barbara and Goleta. It was operated with MCI D4500CT buses.</p>

      <h3>Santa Barbara Metropolitan Transit District</h3>
      <h4 class="text-xl font-medium text-gray-200">Active Fleet</h4>
      <h5 class="text-lg font-medium text-gray-300">Old buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>3 2006 Gillig Low Floor 29' buses in the 710 series</li>
        <li>8 2007 Gillig Low Floor HEV 40' buses in the 900 series</li>
        <li>3 2009 Gillig Low Floor HEV 29' buses starting at 715</li>
        <li>7 2011 Gillig Low Floor 40' buses starting at 615</li>
        <li>7 2011 Gillig Low Floor HEV 40' buses starting at 908</li>
        <li>3 2013 Gillig Low Floor 40' buses starting at 622</li>
        <li>10 2014 Gillig Low Floor 40' buses starting at 625</li>
        <li>3 2014 Nova Bus LFS Artic buses in the 1000 series</li>
        <ul>
          <li>One of only two transit agencies using Nova Bus LFS Artic buses used in California</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Acquired buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>17 2003-04 Gillig Low Floor 40' buses starting at 434</li>
        <ul>
          <li>Ex-SamTrans units in the 300 series as temporary replacements to some of the remaining 1998-2000 Nova Bus
            LFS's.</li>
          <li>6 units remain in reserve service</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Original buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>8 2016 Gillig Low Floor 40' buses starting at 635</li>
        <li>10 2019 Gillig Low Floor 40' buses starting at 643</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Electric buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>14 2017 BYD K7M buses in the 30 series</li>
        <ul><li>Branded for the Downtown-Waterfront Electric Shuttle, but can sometimes be used in regular routes as well.</li></ul>
        <li>9 2022 New Flyer XE40 buses starting at 806</li>
        <ul><li>All inactive as of November 23, 2026</li></ul>
        <li>8 2026 Gillig Low Floor Plus EV 40' buses in the 850 series</li>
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
            <td>2004</td>
            <td>600-601</td>
            <td>Gillig Low Floor 40'</td>
            <td>Retired between 2019 and 2025</td>
          </tr>
          <tr>
            <td>2004</td>
            <td>700-710</td>
            <td>Gillig Low Floor 29'</td>
            <td>Retired on March 2, 2026</td>
          </tr>
        </tbody>
      </table>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="redlist">Buses to Look Out for</h1>
      <b>This section was updated on Monday, November 23, 2026.</b> Active and inactive buses were retrieved from <a
        href="https://pantographapp.com">Pantograph</a>, <a href="https://transittrack.net/">Transit Track</a>, and
      <a href="https://transsee.ca">Transsee</a>.<br>
      Fleet information was provided by Wikipedia and <a href="https://cptdb.ca">CPTDB</a>.
      SBMTD retired its last 2004 29' buses on March 2, 2026, with bus 708 making its last run on routes 5 and 14.
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-ex">Extinct</summary>
        </details>
        <details>
          <summary class="highlighted-cr">Critically endangered</summary>
          Kern County:
          <span class="Splatoon2">2012 buses (4/12): 1037, 1041, 1043, 1046</span> <s></s><br>
          Santa Barbara County:
          <span class="Splatoon2">ex-SamTrans buses (2003) (6/17): 437-438, 440, 444-446,</span> <s>450</s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-en">Endangered</summary>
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
          Kern County:
          <span class="Splatoon2">2600 series (10/10)</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-dd">Data deficient</summary>
          Santa Barbara County:
          <span class="Splatoon2">2006 29' diesel buses (3/3)</span> <s></s><br>
          <span class="Splatoon2">900 series (2007, 2011) (12/15): 900-905, 908-910, 912, 914-915,</span> <s>906,
            913</s><br>
          <span class="Splatoon2">2009 29' hybrid buses (3/3)</span> <s></s><br>
          <span class="Splatoon2">2011 40' diesel buses (6/7): 615-618, 620-621,</span> <s>619</s><br>
          <span class="Splatoon2">1000 series (2014) (2/3): 1001-1002,</span> <s>1003</s><br>
        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          Kern County:
          <span class="Splatoon2">H2100 series (2021) (2/5): H2102-H2103,</span> <s>H2101, H2104-H2105</s><br>
          Santa Barbara County:
          <span class="Splatoon2">30 series (2017) (10/14): 31-38, 41-42</span> <s></s><br>
          <span class="Splatoon2">2022 buses (0/9)</span><br>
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
