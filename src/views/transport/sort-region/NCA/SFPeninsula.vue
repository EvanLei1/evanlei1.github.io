<template>
  <div class="min-h-screen bg-gray-950 text-gray-100 flex flex-col justify-between">
    <NavbarMenu />
    <main class="max-w-4xl mx-auto p-6 space-y-6">
      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" align="center">San
        Francisco Peninsula Bus List</h1>
      <h2 class="text-3xl font-bold text-white pt-2" id="Muni">San Francisco Muni</h2>
      <h3 class="text-2xl font-semibold text-indigo-400">Active Fleet</h3>
      <table>
        <thead>
          <tr>
            <th colspan="2">32- and 40-foot motor buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Woods Division</td>
            <td>Kirkland Division</td>
          </tr>
          <tr>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li><b><mark class="highlighted-vl">Vulnerable</mark></b> 112 2013 New Flyer XDE40 buses</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>62 in 8600 series</li>
                  <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                    <li>First 23 buses have Allison transmission, the rest have BAE Systems</li>
                    <li>In process of retirement since June 2026 by the 8000 series</li>
                    <li>First 6 units moved to Islais Creek and relegated into reserve and training</li>
                  </ul>
                  <li>50 in 8700 series</li>
                  <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                    <li>Different seating layout</li>
                  </ul>
                  <li>TwinVision Chroma IV front and side signs</li>
                </ul>
                <li>102 2016-17 New Flyer XDE40 buses in the 8800 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>First 24 buses have BAE Systems transmission, the rest have Allison</li>
                  <li>First 48 units have black numbering, the rest have white numbering</li>
                  <li>TwinVision Chroma I front sign</li>
                  <li>First 48 buses were refurbished in 2025</li>
                </ul>
                <li>30 2021-22 ENC E-Z Rider II BRT HEV 32' buses in the 8530 series</li>
              </ul>
            </td>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>68 2018-19 New Flyer XDE40 buses in the 8900 series, starting at 8902</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>Uses a BAE Systems transmission with extended range</li>
                </ul>
                <li>94 2025-26 New Flyer XDE40 buses in the 8000 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>31 buses in service since November 23, 2026</li>
                </ul>
              </ul>
            </td>
          </tr>
          <tr>
            <td colspan="2" align="center">
              MIXED DIVISION
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>30 2017 New Flyer XDE40 buses in the 8750 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The first 21 buses were assigned to Woods, the rest to Kirkland</li>
                  <li>Uses BAE Systems transmission</li>
                </ul>
              </ul>
            </td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th colspan="2">60-foot motor buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Islais Creek Division</td>
            <td>Flynn Division</td>
          </tr>
          <tr>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>80 2015-16 New Flyer XDE60 buses in the 6500 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>55 2015 units</li>
                  <li>25 2016 units starting at 6560</li>
                  <li>Refurbished in 2023-24</li>
                </ul>
              </ul>
            </td>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>31 2015-17 New Flyer XDE60 buses in the 6700 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>Uses BAE Systems transmission</li>
                  <li>Refurbished in 2023-24</li>
                </ul>
                <li>69 2017-18 New Flyer XDE60 buses in the 6600 series, starting at 6629</li>
              </ul>
            </td>
          </tr>
          <tr>
            <td colspan="2" align="center">
              MIXED DIVISION
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>44 2016-17 New Flyer XDE60 buses in the 6500 series, starting at 6585</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The first 25 buses were assigned to Islais Creek, the rest to Flynn</li>
                  <li>Refurbished in 2023-24</li>
                </ul>
              </ul>
            </td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th colspan="2">Electric trolleybuses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>40-foot</td>
            <td>60-foot</td>
          </tr>
          <tr>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>185 2017-19 New Flyer XT40 buses in the 5700 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>All units were in Presidio Division</li>
                </ul>
              </ul>
            </td>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>93 2014-15, 2017-18 New Flyer XT60 buses</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>60 2014-15 units</li>
                  <li>33 2017-18 units starting at 7261</li>
                  <li>Exclusively assigned to Potrero Division, moved to Presidio for routes 5, 5R, and 30 during
                    weekdays</li>
                  <li>Active buses (as of November 2026): 39 (7201-7207, 7210-7233, 7235-7237, 7239-7242)</li>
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
            <td colspan="2">All electric buses are assigned to Woods Division.
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>7 New Flyer XE40 buses in the 5000 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>3 2021 units</li>
                  <li>4 2026 units starting at 5013</li>
                </ul>
                <li>3 2021 BYD K9MD buses starting at 5004</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The first bus do not have a rear window, while the other two have one</li>
                </ul>
                <li>3 2021 Proterra ZX5 40' buses starting at 5007</li>
                <li>3 2022 Nova Bus LFSe+ buses starting at 5010</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The only 40' buses of that model in California</li>
                </ul>
                <li>5 2026 Gillig Low Floor Plus EV buses starting at 5017</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400">Retired Fleet</h3>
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
            <td>2007</td>
            <td>8501-8530</td>
            <td>Orion VII HEV 07.503</td>
            <td>Retired in October 2025</td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-3xl font-bold text-white pt-2" id="SMCTD">San Mateo County Transit District</h2>
      <h3 class="text-2xl font-semibold text-indigo-400">Active Fleet</h3>
      <table>
        <thead>
          <tr>
            <th colspan="2">29- and 35-foot motor buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>29-foot</td>
            <td>35-foot</td>
          </tr>
          <tr>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li><b><mark class="highlighted-lc">Least concern</mark></b> 16 2013-14 Gillig Low Floor 29' buses
                </li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>4 in 2910 series</li>
                  <li>12 in 2950 series</li>
                </ul>
              </ul>
            </td>
            <td>
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li><b><mark class="highlighted-nt">Near threatened</mark></b> 40 2010 Gillig BRT 35' buses in the
                  500
                  series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The first 28 were assigned to itself, while the remainder was contracted</li>
                </ul>
              </ul>
            </td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th colspan="2">40-foot motor buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="2">
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li><b><mark class="highlighted-vl">Vulnerable</mark></b> 91 2009-10 Gillig BRT 40' buses in
                  the
                  400 series</li>
                <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                  <li>The first 29 were assigned to itself, while the remainder was contracted with some outliers
                  </li>
                </ul>
                <li><b><mark class="highlighted-nt">Near threatened</mark></b> 25 2013 Gillig BRT HEV 40' buses in the 700
                  series</li>
                <li><b><mark class="highlighted-lc">Least concern</mark></b> 21 2014 Gillig BRT 40' buses in the 900
                  series</li>
                <li>50 2017 Gillig BRT 40' buses in the 600 series</li>
              </ul>
            </td>
          </tr>
        </tbody>
        <thead>
          <tr>
            <th colspan="2">60-foot motor buses</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="2">
              <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
                <li>55 2019 New Flyer XD60 buses in the 800 series</li>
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
                <li>17 2022-23 New Flyer XE40 buses in the 1000 series</li>
                <li>118 2023, 2025-26 New Flyer XHE40 buses in the 3000 series</li>
                <ul>
                  <li>First 10 2023 buses</li>
                  <li>Remaining 108 buses were 2025-26 models</li>
                </ul>
                <li>20 2024 Gillig Low Floor Plus EV 40' buses in the 5000 series</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

      <h3 class="text-2xl font-semibold text-indigo-400">Retired Fleet</h3>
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
            <td>2009</td>
            <td>2900-2903</td>
            <td>Gillig Low Floor 29'</td>
            <td>Retired in 2021</td>
          </tr>
          <tr>
            <td>2018, 2020</td>
            <td>725-734</td>
            <td>Proterra Catalyst BE40</td>
            <td>Retired in 2021 because of issues on the bus</td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-3xl font-bold text-white pt-2" id="VTA">Santa Clara Valley Transportation Authority</h2>
      <p class="text-gray-300 leading-relaxed">There is only one transit agency for the entire Silicon Valley. Free
        shuttles serving Mountain View and Palo Alto do not count.</p>
      <h3 class="text-2xl font-semibold text-indigo-400">Active Fleet</h3>
      <h4 class="text-xl font-medium text-gray-200">Old buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li><b><mark class="highlighted-nt">Near threatened</mark></b> 70 2010-11 Gillig Low Floor HEV 40' buses in
          the 0130 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>First hybrid buses for VTA with Allison hybrid transmission and plug doors. Some units were used on
            route 60 airport route.</li>
          <li>In process of retirement since September 2026 by the 5400 and 5500 series, with some sent to training</li>
        </ul>
        <li><b><mark class="highlighted-lc">Active</mark></b> 40 2012, 2014 Gillig Low Floor HEV buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>20 2012 buses in the 0200 series</li>
          <li>20 2014 buses in the 4200 series</li>
          <li>Express buses with suburban configuration and one door. These buses were usually operated on local and
            rapid routes. Buses 4201-4210 were sold to Santa Cruz Metro.</li>
        </ul>
        <li><b><mark class="highlighted-lc">Active</mark></b> 38 2014 Gillig BRT HEV 29' buses in the 4100 series
        </li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Single door units, Allison hybrid system</li>
        </ul>
        <li><b><mark class="highlighted-lc">Active</mark></b> 29 2014 New Flyer XDE60 buses in the 4300 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Mostly used for route 522</li>
        </ul>
        <li><b><mark class="highlighted-lc">Active</mark></b> 15 2014 Gillig Low Floor HEV 40' buses in the 4400
          series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Uses BAE hybrid system</li>
        </ul>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Original buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>10 Gillig Low Floor HEV 40' buses in the 6200 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Express buses with suburban configuration and one door. They have a different livery.</li>
        </ul>
        <li>34 2016-17 Gillig Low Floor HEV 40' buses in the 6400 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>These units have an extended cap</li>
        </ul>
        <li>56 2017-18 Gillig Low Floor Plus HEV 40' buses in the 7400 series</li>
        <li>47 2018 New Flyer XDE60 buses in the 8300 series</li>
        <li>131 2023-25 Gillig Low Floor Plus HEV 40' buses</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>92 2023-24 buses in the 3400 series</li>
          <li>4 2025 buses starting at 3493</li>
          <li>31 2025-26 buses in the 5400 series</li>
          <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
            <li>All buses delivered in August 2026, entered service in September 2026</li>
          </ul>
          <li>Uses an Allison eGen Flex hybrid system</li>
        </ul>
      </ul>

      <h4 class="text-xl font-medium text-gray-200">Electric buses</h4>
      <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
        <li>35 2025-26 Gillig Low Floor Plus EV 40' buses in the 5500 series</li>
        <ul class="list-disc list-inside space-y-1 text-gray-300 pl-2">
          <li>Haven't entered service yet</li>
        </ul>
      </ul>

      <h3 class="text-2xl font-semibold text-indigo-400">Retired Fleet</h3>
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
            <td>2000-2001</td>
            <td>1001-1052</td>
            <td>Gillig Low Floor 40'</td>
            <td>Retired on April 1, 2026 and were replaced by the 3400 series buses</td>
          </tr>
          <tr>
            <td>2001-2002</td>
            <td>2011-2071, 2201-2256</td>
            <td>Gillig Low Floor 40'</td>
            <td>Retired on October 24, 2026 and were replaced by the 3400 series buses. The 2000 series ended service on
              March 31, 2026.</td>
          </tr>
          <tr>
            <td>2002</td>
            <td>2101-2123</td>
            <td>Gillig Low Floor 35'</td>
            <td>Retired on December 4, 2024 and were replaced by the 3400 series buses</td>
          </tr>
          <tr>
            <td>2017, 2019</td>
            <td>7501-7505, 9501-9505</td>
            <td>Proterra Catalyst BE40</td>
            <td>One bus caught fire in 2023, which led to the grounding of all Proterra buses, and did not reenter
              service since then</td>
          </tr>
        </tbody>
      </table>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="redlist">Buses to
        Look Out for</h1>
      <b>This section was updated on Monday, November 23, 2026.</b> Active and inactive buses were retrieved from <a
        href="https://pantographapp.com">Pantograph</a>, <a href="https://transittrack.net/">Transit Track</a>, and
      <a href="https://transsee.ca">Transsee</a>.<br>
      Fleet information was provided by Wikipedia and <a href="https://cptdb.ca">CPTDB</a>.
      <p class="text-gray-300 leading-relaxed">The 8500 series (Orion VII 32') were replaced by 30 ENC E-Z Rider II BRT
        units. It is unclear when the 94 hybrid and 18 electric (12 40' and 6 60') buses will arrive that will replace
        112 buses in the 8600 and 8700 series. All ENC buses were delivered and in service. Bus 8541 entered service on
        January 2, 2025, 8546 on January 20, 2025, 8550 on February 26, 8556 on April 30, and 8532 on July 15.<br> The
        last remaining Orion VII (8528) ran on 37 Corbett on October 21, 2025.<br> Last active LRV3 train: car 1550
        running on J Church on the night of October 11-12. It retired on November 12 after a farewell trip.</p>
      <p class="text-gray-300 leading-relaxed">The 1000, 2000, 2100, and 2200 series buses will be replaced by the new
        Gillig Low Floor Plus HEV 40' with Allison eGen Flex hybrid system as 3401-3492. All 96 new buses were delivered
        and entered service. The 2001-02 buses were retired from revenue service on October 24, 2026, and training on
        November 10.
      </p>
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
          Santa Clara County:
          <span class="Splatoon2">0130 series (2010-11) (61/70): 0131-0132, 0134-0147, 0150-0155, 0157, 0159-0162,
            0165-0181, 0183-0188, 0190-0199</span> <s></s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-vl">Vulnerable</summary>
          San Francisco:
          <span class="Splatoon2">8600 series (50/62): 8601-8608, 8610-8612, 8614-8625, 8627-8632, 8635-8639, 8641-8643,
            8645-8646, 8648-8654, 8657, 8659, 8661-8662</span> <s></s><br>
          San Mateo County:
          <span class="Splatoon2">400 series (2009-10) (65/91): 400-408, 410-433, 435-443, 446-461, 463-469,</span>
          <s>444-445</s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-nt">Near threatened</summary>
          San Mateo County:
          <span class="Splatoon2">500 series (2010) (37/40): 500-512, 514-517, 519-529, 531-539,</span> <s>513</s><br>
          Santa Clara County:
          <span class="Splatoon2">0200 series (2011) (19/20): 0201-0218, 0220</span> <s></s><br>
          <span class="Splatoon2">4400 series (2014) (15/15)</span> <s></s><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-lc">Least concern</summary>
          San Francisco:
          <span class="Splatoon2">8000 series (2025) (31/42): 8001-8013, 8015-8020, 8022-8024, 8026-8031, 8033, 8035,
            8040</span><br>
          Santa Clara County:
          <span class="Splatoon2">5400 series (2026) (31/31)</span><br>
        </details>
      </div>
      <div class="accordion-redlist">
        <details>
          <summary class="highlighted-dd">Data deficient</summary>
        </details>
      </div>
      <div class="accordion-electric">
        <details>
          <summary>Electric buses</summary>
          San Francisco:
          <span class="Splatoon2">2021 New Flyer electric buses (2/3): 5002-5003,</span> <s>5001</s><br>
          <span class="Splatoon2">2021 BYD electric buses (1/3): 5005,</span> <s>5004, 5006</s><br>
          <span class="Splatoon2">2021 Proterra electric buses (0/3)</span><br>
          <span class="Splatoon2">2022 Nova Bus electric buses (1/3): 5012,</span> <s>5010-5011</s><br>
          <span class="Splatoon2">2026 Gillig electric buses (1/5): 5017</span> <s></s><br>
          San Mateo County:
          <span class="Splatoon2">1000 series (2022-23) (13/17): 1000, 1002-1005, 1007, 1010-1016,</span>
          <s>1001, 1008-1009</s><br>
          <span class="Splatoon2">3000 series (2023, 2025) (10/118): 3000, 3002-3009, <span
              style="color:green">3010</span>,</span> <s>3001</s><br>
          Santa Clara County:
          <span class="Splatoon2">5500 series (2025) (33/35): 5501-5505, 5507-5534</span><br>
        </details>
      </div>

      <h1 class="text-4xl font-extrabold tracking-tight text-white border-b border-gray-800 pb-4" id="gallery">Gallery
      </h1>
      <p class="text-gray-300 leading-relaxed">This section is under construction</p>
      <div class="responsive">
        <div class="gallery">
          <a target="_blank" :href="VTA2017">
            <img :src="VTA2017" alt="VTA 2017 at Milpitas station on October 21" width="25%">
          </a>
          <div class="desc">VTA 2017 (2001 Gillig Low Floor) <br>on October 21, 2023</div>
          <a target="_blank" :href="VTA0185">
            <img :src="VTA0185" alt="VTA 0185 at Palo Alto station serving as route 22, a rare occurrence" width="25%">
          </a>
          <div class="desc">VTA 0185 (2010 Gillig Low Floor HEV) <br>also used on the 4400 series</div>
        </div>
      </div>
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

import VTA2017 from '@/assets/images/2023/PXL_20231022_024853279.jpg'
import VTA0185 from '@/assets/images/2023/PXL_20231021_213224815.jpg'
</script>
