<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">
        Nevada bus list</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="RTCReno">Regional Transportation Commission of Washoe County
      </h2>

      <h3 class="text-xl font-medium text-gray-200">Old buses</h3>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>26 2007-09 Gillig BRT 40'</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>14 2007 buses starting at 505</li>
          <li>5 2008 buses starting at 519</li>
          <li>7 2009 buses starting at 524</li>
        </ul>
        <li>8 2013 Gillig BRT Plus HEV buses in the 530 series</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Original buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>35 2020, 2022 New Flyer XDE40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>17 2020 buses starting at 543</li>
          <li>18 2022 buses in the 560 series</li>
        </ul>
        <li>10 2026 New Flyer XDE40 buses starting at 586</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Electric buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>4 2013 Proterra EcoRide BE35 buses starting at 309</li>
        <li>17 2018 Proterra Catalyst BE40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>13 units starting at 313, used on RTC Rapid Virginia and Lincoln</li>
          <li>4 units starting at 539 for use on the Regional Connector Route</li>
        </ul>
        <li>2 2020 Proterra ZX5 40' buses starting at 326</li>
        <li>8 2024-25 New Flyer XHE40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>2 2024 buses starting at 578</li>
          <li>6 2025 buses in the 580 series</li>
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
            <td>2004</td>
            <td>484-491</td>
            <td>Gillig Low Floor 40'</td>
            <td>Most units retired in 2018, some went until 2021</td>
          </tr>
          <tr>
            <td>2005</td>
            <td>492-494</td>
            <td>Gillig Phantom 40'</td>
            <td>Suburban units with rear door, retired in 2022</td>
          </tr>
          <tr>
            <td>2006</td>
            <td>495-502</td>
            <td>Gillig BRT 40'</td>
            <td>Retired in 2021</td>
          </tr>
          <tr>
            <td>2007</td>
            <td>503-504</td>
            <td>Gillig BRT HEV 40'</td>
            <td>Retired in 2021</td>
          </tr>
          <tr>
            <td>2010</td>
            <td>606-613</td>
            <td>New Flyer DE40LFA</td>
            <td>Used for RTC Rapid service, retired in 2022</td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-2xl font-semibold text-indigo-400" id="RTCSNV">Regional Transit Commission of Southern Nevada</h2>
      <h4 class="text-xl font-medium text-gray-200">Original buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>100 2015-17 New Flyer XN40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>35 2015 buses in the 15600 series</li>
          <li>30 2016 buses in the 16600 series</li>
          <li>35 2017 buses in the 17600 series</li>
        </ul>
        <li>120 2015-19 New Flyer XN60 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>20 2015 buses in the 15700 series</li>
          <li>25 2016 buses in the 16700 series</li>
          <li>20 2017 buses in the 17700 series</li>
          <li>40 2018 buses in the 18700 series</li>
          <li>15 2019 buses in the 19700 series</li>
        </ul>
        <li>55 2019-20 New Flyer XN40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>15 2019 buses in the 18600 series</li>
          <li>20 2020 buses in the 19600 series</li>
          <li>20 2020 buses in the 20600 series</li>
        </ul>
        <li>62 2020, 2025-26 Alexander Dennis Enviro500 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>40 2020 buses in the 20800 series</li>
          <li>10 2020 buses in the 25800 series</li>
          <li>12 2020 buses in the 26800 series</li>
        </ul>
        <li>118 2022-24 New Flyer XN60 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>62 2022 buses in the 22700 series</li>
          <li>54 2023 buses in the 23700 series</li>
          <li>2 2024 buses starting at 23755</li>
        </ul>
        <li>97 2025-26 New Flyer XN40 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>20 2025 buses in the 25600 series</li>
          <li>46 2026 buses in the 26600 series</li>
          <li>19 2026 buses in the 27600 series</li>
        </ul>
        <li>31 2026 New Flyer XN60 buses in the 27700 series</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Electric buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>2 2023 New Flyer XHE40 buses in the 22600 series</li>
        <li>4 2023 New Flyer XE40 buses in the 23600 series</li>
        <li>22 2024-25 New Flyer XHE60 buses</li>
        <ul class="list-disc list-inside space-y-2 text-gray-300 pl-2">
          <li>7 2024 buses in the 24700 series</li>
          <li>15 2025 buses in the 25700 series</li>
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
            <td>2008-2009</td>
            <td>011-061</td>
            <td>Wright StreetCar RTV</td>
            <td>The only Wright Streetcar buses in the U.S. Retired in 2021 after the SDX BRT service was discontinued.
            </td>
          </tr>
          <tr>
            <td>2013</td>
            <td>830-844</td>
            <td>New Flyer XN60</td>
            <td>Retired in 2025 after the arrival of the 25700 series</td>
          </tr>
          <tr>
            <td>2012-2013</td>
            <td>350-379</td>
            <td>New Flyer C40LFR</td>
            <td>Retired in 2022?</td>
          </tr>
          <tr>
            <td>2014</td>
            <td>845-865</td>
            <td>New Flyer XN60</td>
            <td>Retired in 2026 after the arrival of the 25600 and 25800 series</td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="snvtc">Southern Nevada Transit Coalition</h3>
      <p class="text-gray-300 leading-relaxed">Silver Rider Transit serves the cities of rural Clark County, like
        Laughlin, Mesquite, and Boulder City. Laughlin received 5 2021-22 New Flyer XDE40 buses.</p>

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
          <span class="Splatoon2">RTCSNV 15600 series (2015) (2/35): 15613, 15620</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-en">Endangered</summary>
          <span class="Splatoon2">RTCSNV 15700 series (2015) (10/20): 15704, 15706, 15709-15713, 15716-15717, 15719</span><br>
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
          <span class="Splatoon2">RTCSNV 25800 series (2025) (10/10)</span><br>
          <span class="Splatoon2">RTCSNV 26600 series (2026) (44/46): 26601-26618, 26620-26643, 26645-26646</span><br>
          <span class="Splatoon2">RTCSNV 26800 series (2026) (9/12): 26801-26805, 26807-26810</span><br>
          <span class="Splatoon2">RTCSNV 27600 series (2026) (19/19)</span><br>
          <span class="Splatoon2">RTCSNV 27700 series (2026) (13/31): 27701-27704, 27707-27715</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          Sacramento:
          <summary class="highlighted-dd">Data deficient</summary>
        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          <span class="Splatoon2">RTCSNV 22600 series (2023) (2/2)</span><br>
          <span class="Splatoon2">RTCSNV 23600 series (2023) (2/4): 23602-23603</span><br>
          <span class="Splatoon2">RTCSNV 24700 series (2024) (6/7): 24701-24706</span><br>
          <span class="Splatoon2">RTCSNV 25700 series (2025) (15/15)</span><br>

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
