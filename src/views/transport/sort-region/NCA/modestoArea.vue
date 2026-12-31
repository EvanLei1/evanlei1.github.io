<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">Modesto
        Area Bus List</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="Stanislaus">Stanislaus County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="StanRTA">Stanislaus Regional Transit Authority</h3>
      <h4 class="text-xl font-medium text-gray-200" id="StanRTA-active">Active Fleet</h4>
      <h5 class="text-lg font-medium text-gray-300">Old buses acquired from MAX and StaRT</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>8 2003 Gillig Low Floor 35' buses in the 20320 series</li>
        <!-- <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li><b><mark class="highlighted-ex">Inactive</mark></b> since May 19</li>
        </ul> -->
        <li><b><mark class="highlighted-cr">Critically endangered</mark></b> 7 2009 Gillig Low Floor 40' buses in
          the 20940 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>4 buses remain in reserve</li>
          <li>Ex-StaRT units of the same numbers</li>
        </ul>
        <li>5 2013 New Flyer XN40 buses starting at 21323</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-StaRT 600 series, transferred in 2021 with livery applied in 2023</li>
        </ul>
        <li>1 2014 ElDorado EZ Rider II BRT CNG 32' bus numbered 21422</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Transferred from StaRT and applied a new livery. Only 32' bus with two wheelchair ramps, and can be
            found on any route.</li>
        </ul>
        <li>1 2014 New Flyer XN35 bus numbered 21441</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-StaRT bus, repainted and used on any route</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Acquired buses from StaRT, MAX</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>22 2015 Gillig Low Floor 40' buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-MAX buses</li>
          <li>8 buses starting at 21447</li>
          <li>The other 14 buses start at 21555</li>
        </ul>
        <li>6 2015-16 New Flyer XN40 buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>3 2015 units numbered 21528-21529 and 21534</li>
          <li>3 2016 units numbered 21630-21631 and 21638</li>
          <li>Ex-StaRT buses, repainted</li>
        </ul>
        <li>2 2016 MCI D4500CT buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Bus 21619 used to run in MAX</li>
          <li>The other bus, 21769, used to run in StaRT</li>
        </ul>
        <li>4 2017 Gillig Low Floor 40' buses in the 21770 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-MAX buses without opening windows, repainted in 2023</li>
        </ul>
        <li>5 2019 New Flyer XN40 buses numbered 22033, 22035-22037, 22040</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-StaRT buses, repainted in 2023</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Acquired by other means</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>2 2015 MCI D4500CT buses numbered 21582 and 21583</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Acquired by Monterey-Salinas Transit in 2026</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Original buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>19 2021-23 Gillig Low Floor 40' buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>3 2021 buses delivered after the transition to StanRTA starting at 22105</li>
          <li>12 2022 buses in the 22250 series</li>
          <li>4 2023 buses starting at 22362</li>
        </ul>
        <li>2 2021 MCI D4500CT buses starting at 22179</li>
        <li>11 2023 Gillig Low Floor 35' buses starting at 22366</li>
        <li>1 2024 MCI D45 CRT LE bus numbered 22481</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Electric buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>5 2018 Proterra Catalyst BE40 buses starting at 21874</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Ex-MAX buses, repainted in 2023</li>
        </ul>
        <li>3 2026 New Flyer XHE40 buses starting at 22677</li>
        <li>Several 2026 Gillig Low Floor Plus EV 40' buses starting at 22682</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200" id="StanRTA-retired">Retired Fleet</h4>
      <p>This table only shows buses retired after 2021</p>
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
            <td>1999</td>
            <td>29914</td>
            <td>MCI 102-D3</td>
            <td>Retired in 2024</td>
          </tr>
          <tr>
            <td>2003</td>
            <td>20329-20334</td>
            <td>Gillig Low Floor 40'</td>
            <td>Retired in 2023</td>
          </tr>
          <tr>
            <td>2006</td>
            <td>20715</td>
            <td>MCI D4000</td>
            <td>Retired in 2024</td>
          </tr>
          <tr>
            <td>2008</td>
            <td>20820-20821</td>
            <td>Orion VII NG CNG</td>
            <td>Retired in 2023</td>
          </tr>
          <tr>
            <td>2008</td>
            <td>20835-20839</td>
            <td>Gillig Phantom 40'</td>
            <td>Retired in 2023</td>
          </tr>
          <tr>
            <td>2012</td>
            <td>21217</td>
            <td>MCI D4500CT</td>
            <td>Retired in 2026</td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="turlock">Turlock Transit</h3>
      <p>Most of the fleet were made up of 12 Gillig Low Floor CNG vehicles from 2018 to 2020. There were 5 Arbocs
        and
        6 Ford E-450 buses in regular
        service and dial-a-ride transit as well as paratransit.
      </p>

      <h2 class="text-3xl font-bold text-white pt-2" id="MercedCounty">Merced County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="Merced">Merced The Bus</h3>
      <h4 class="text-xl font-medium text-gray-200" id="Merced-active">Active Fleet</h4>
      <h5 class="text-lg font-medium text-gray-300">Old buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li><b><mark class="highlighted-nt">Reserve</mark></b> 7 2012-13 Gillig Low Floor 40' buses starting at
          M-157</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Original buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>10 2015, 2017 Gillig Low Floor 35' buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>6 2015 buses starting at M-164</li>
          <li>4 2017 buses starting at M-170</li>
        </ul>
        <li>7 2021 Gillig Low Floor 35' buses in the 3500 series</li>
        <li>8 2024 Gillig Low Floor 29' buses in the 2900 series</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Electric buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>5 2022 New Flyer XE40 buses in the 4000E series</li>
        <li>3 2024 Gillig Low Floor Plus EV 40' buses starting at 4006E</li>
        <li>1 2024 Gillig Low Floor Plus EV 35' bus numbered 3508E</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200" id="Merced-retired">Retired Fleet</h4>
      <p>This table only shows buses retired after 2021</p>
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
            <td>2006?, 2011</td>
            <td>M-150 to M-156</td>
            <td>Gillig Low Floor 29'</td>
            <td>M-155 and M-156 were possible 2006 buses. Retired in 2024</td>
          </tr>
          <tr>
            <td>2011-2012</td>
            <td>M-10 to M-12, M-20 to M-25</td>
            <td>Ford E-450</td>
            <td>Retired in 2024</td>
          </tr>
          <tr>
            <td>2014, 2016</td>
            <td>M-419 to M-437</td>
            <td>Chevrolet G4500</td>
            <td>Retired in 2024, but it was often seen in paratransit</td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-3xl font-bold text-white pt-2" id="SJCounty">San Joaquin County</h2>
      <h3 class="text-2xl font-semibold text-indigo-400" id="SJRTD">San Joaquin Regional Transit District</h3>
      <h4 class="text-xl font-medium text-gray-200" id="SJRTD-active">Active Fleet</h4>
      <h5 class="text-lg font-medium text-gray-300">Old buses
      </h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>3 2009 Gillig Low Floor HEV 40' buses in the 9400 series</li>
        <li>2 2010 Gillig Low Floor HEV 40' buses in the 1400 series</li>
        <li>8 2010-11 Gillig BRT HEV 40' buses in the 1000 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>6 2010 models</li>
          <li>2 2011 models, runs in Metro Express routes</li>
        </ul>
        <li>6 2012 Gillig BRT HEV 40' buses in the 12000 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Runs in Metro Express routes</li>
        </ul>
        <li>20 2013 Gillig BRT HEV 40' buses in the 13400 series</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Acquired buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>2 2013 MCI J4500 buses in the 13450 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>13451 was ex-DC Trails 168</li>
          <li>13452 was ex-Herrera Coaches 120</li>
        </ul>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Original buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>6 2014 Nova Bus LFX Artic HEV buses in the 14600 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Runs in Metro Express routes</li>
          <li>One of only two transit agencies where LFS Artic buses were running in California</li>
        </ul>
        <li>12 2018 Gillig Low Floor HEV 40' buses starting at 18406</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Suburban configuration without a rear door</li>
          <li>Runs on routes 150 and 162</li>
        </ul>
        <li>2 2021 MCI D45 CRT LE buses in the 21450 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Runs on routes 150 and 162</li>
        </ul>
        <li>6 2024 Gillig BRT Plus HEV 40' buses starting at 24407</li>
      </ul>

      <h5 class="text-lg font-medium text-gray-300">Electric buses</h5>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>10 2016 Proterra Catalyst BE40 buses in the 16400 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Uses a front and rear Hanover full color display</li>
        </ul>
        <li>5 2018 Proterra Catalyst BE40 buses in the 18400 series</li>
        <li>9 2022 Gillig Low Floor Plus EV 40' buses in the 22400 series</li>
        <li>5 2024 New Flyer XHE40 buses in the 24400 series</li>
        <li>Bus 24406 as a 2024 Gillig Low Floor Plus EV 40'</li>
      </ul>

      <h4 class="text-xl font-medium text-gray-200" id="SJRTD-retired">Retired Fleet</h4>
      <p>This table only shows buses retired after 2021</p>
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
            <td>2006</td>
            <td>6001-6006</td>
            <td>Gillig BRT HEV 40'</td>
            <td></td>
          </tr>
          <tr>
            <td>2007</td>
            <td>6201-6211</td>
            <td>Gillig Low Floor HEV 29'</td>
            <td></td>
          </tr>
          <tr>
            <td>2006-2007</td>
            <td>6301-6310</td>
            <td>Gillig Low Floor HEV 35'</td>
            <td></td>
          </tr>
          <tr>
            <td>2006</td>
            <td>6401-6404</td>
            <td>Gillig Low Floor HEV 40'</td>
            <td></td>
          </tr>
          <tr>
            <td>2008</td>
            <td>2046</td>
            <td>D4500CT</td>
            <td>Ex-demo unit</td>
          </tr>
          <!-- <tr>
            <td>2009</td>
            <td>9401-9403</td>
            <td>Gillig Low Floor HEV 40'</td>
            <td></td>
          </tr>
          <tr>
            <td>2010</td>
            <td>1001-1006</td>
            <td>Gillig BRT HEV 40'</td>
            <td></td>
          </tr> -->
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400" id="blossomExp">Blossom Express</h3>
      <p>There is a single fixed route from Modesto to the city of Ripon using 2 Gillig BRT Plus CNG 35' buses made in
        2012 and 2018 respectively.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="Manteca">Manteca Transit</h3>
      <p>Serves the city of Manteca. There were Ford and Chevrolet buses as well as one Gillig Low Floor CNG 35' bus
        and two 29' buses.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="Tracer">Tracer</h3>
      <p>Serves the city of Tracy. There were six lettered routes around the city using 5 2017 Gillig BRT 35' and 4
        2021 29' buses.</p>

      <h3 class="text-2xl font-semibold text-indigo-400" id="Grapeline">Grapeline</h3>
      <p>Serves the city of Lodi. Four 2024 Gillig Low Floor CNG 29' buses replace the 2012 ElDorado National E-Z
        Rider II BRT buses. One 2019 Gillig Trolley Replica CNG 35' bus was also on the road along
        with Ford and Chevrolet buses.
      </p>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="redlist">Buses to
        Look Out for</h1>
      <b>This section was updated on Tuesday, December 22, 2026.</b> Active and inactive buses were retrieved from <a
        href="https://pantographapp.com">Pantograph</a> and <a href="https://transsee.ca">Transsee</a>.<br>
      Fleet information was provided by Wikipedia and <a href="https://cptdb.ca">CPTDB</a>.
      <p>Buses made between 2003 and 2009 (203xx to 209xx series) were retired and were replaced into 223xx and 226xx
        series buses. The 208xx series (ex-START Orion VII NG CNG) retired in 2023, while the lone MCI 102-D3 bus 29914
        (1999) retired in August 2024 by a new MCI bus.<br> The oldest buses ran weekdays, and it is rare to find the
        oldest bus during the weekends.<br>
      </p>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-ex">Extinct</summary>
        </details>
        <details>
          <summary class="highlighted-cr">Critically endangered</summary>
          Stanislaus County:
          <span class="Splatoon2">StanRTA 20320 series (2003) (2/8): 20323-20324</span> <s></s><br>
          <span class="Splatoon2">StanRTA 20940 series (2009) (2/7): 20944, 20946,</span> <s>20940, 20942</s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-en">Endangered</summary>
          Merced County:
          <span class="Splatoon2">2012 buses (4/7): M-159 - M-160, M-162 - M-163,</span> <s>M-158</s><br>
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
          San Joaquin County:
          <span class="Splatoon2">SJRTD 27400 series (2026) (4/?): 27401-27404</span>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-dd">Data deficient</summary>
          San Joaquin County:
          <span class="Splatoon2">SJRTD 9400 series (2009) (2/3): 9401-9402</span> <s></s><br>
          <span class="Splatoon2">SJRTD 1400 series (2010) (2/2)</span> <s></s><br>
          <span class="Splatoon2">SJRTD 1000 series (2010-11) (2/8): 1007-1008</span><br>
          <span class="Splatoon2">SJRTD 12000 series (2012) (6/6)</span> <s></s><br>
          <span class="Splatoon2">SJRTD 13400 series (2013) (20/20)</span> <s></s><br>
          <span class="Splatoon2">SJRTD 14600 series (2013) (4/6): 14603-14606,</span> <s>14601-14602</s><br>
        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          Stanislaus County:
          <span class="Splatoon2">StanRTA 2018 Proterra buses (2/5): 21876, 21878,</span> <s>21875, 21877</s><br>
          <span class="Splatoon2">StanRTA 2026 Gillig buses (2/?): 22682-22683</span> <s></s><br>

          Merced County:
          <span class="Splatoon2">2023 New Flyer buses (4/5): 4001E, 4003E-4005E,</span> <s>4002E</s><br>

          San Joaquin County:
          <span class="Splatoon2">SJRTD 16400 series (2016) (1/10): 16410,</span> <s>16401, 16407</s><br>
          <span class="Splatoon2">SJRTD 18400 series (2018) (3/5): 18402, 18404-18405</span> <s></s><br>
          <span class="Splatoon2">SJRTD 24400 series hydrogen buses (2024) (5/5)</span> <s></s><br>

        </details>
      </div>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="gallery">Gallery
      </h1>
      <p>This section is under construction</p>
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
