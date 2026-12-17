<script setup lang="ts">
// Fixed seed keeps the water and the blossoms still on re-render.
let seed = 28
function random() {
  seed = seed * 16807 % 2147483647
  return seed / 2147483647
}
const waves = Array.from({ length: 5 }, () => Array.from({ length: 54 }, () => ({
  x: random() * 1440, y: 269 + random() * 128, width: 4 + random() ** 3 * 94,
})))
const flowers = [[8,55],[60,102],[124,66],[186,41],[214,110],[278,80],[336,48],[364,93],[111,183],[30,229],[39,157],[172,136]]
  .flatMap(([x = 0, y = 0]) => Array.from({length: 9}, () =>
    `translate(${x + random()*74-37} ${y + random()*62-31}) rotate(${random()*90}) scale(${.35+random()*.72})`))
</script>

<template>
  <div class="landscape" role="img" aria-label="Il torii di Miyajima fra i ciliegi in fiore">
    <svg viewBox="0 0 1440 400" preserveAspectRatio="none" class="bay">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stop-color="#ffdfca" stop-opacity="0"/>
          <stop offset=".65" stop-color="#ffdac4" stop-opacity=".8"/>
        </linearGradient>
        <linearGradient id="sea" x2="0" y2="1">
          <stop stop-color="#f8e1cd"/><stop offset="1" stop-color="#83b9b6"/>
        </linearGradient>
        <filter id="grain"><feTurbulence baseFrequency=".48" numOctaves="3" stitchTiles="stitch"/></filter>
        <filter id="ridge" x="-5%" width="110%">
          <feTurbulence baseFrequency=".055 .1" numOctaves="4" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="14"/>
        </filter>
      </defs>
      <path fill="url(#sky)" d="M0 0H1440V270H0Z"/>
      <g filter="url(#ridge)">
        <path fill="#dec4c0" d="M-10 110Q190 132 317 182T510 190L600 218L655 211L745 235L886 182L932 192L1070 132L1200 170L1450 55V275H-10Z"/>
        <path fill="#b9c9c6" d="M-10 75L187 139L280 122Q410 147 494 210L690 249L822 221L914 226L1120 150L1180 164L1450 94V279H-10Z"/>
        <path fill="#83abaa" d="M-10 105L105 134L224 196L356 188L510 243L622 258L800 264L977 224L1040 223L1250 137L1333 155L1450 107V280H-10Z"/>
        <path fill="#558988" d="M-10 155L120 188L242 200L330 239L530 266H947L1080 247L1200 202L1290 210L1450 146V280H-10Z"/>
      </g>
      <path fill="url(#sea)" d="M0 265H1440V400H0Z"/>
      <path fill="#427977" d="M0 194Q134 219 187 250L403 270H0M1440 214L1320 246L1100 270H1440"/>
      <g v-for="(layer, n) in waves" :key="n" class="ripples" stroke="white" opacity=".52"
        :style="{ animationDelay: -n * 1.7 + 's', animationDuration: 3 + n * .55 + 's' }">
        <path v-for="(w,i) in layer" :key="i" :d="`M${w.x} ${w.y}h${w.width}`"/>
      </g>
      <path filter="url(#grain)" opacity=".14" d="M0 0H1440V400H0Z"/>
    </svg>
    <svg class="gate" viewBox="0 0 440 400">
      <circle cx="300" cy="170" r="52" fill="#f49a81"/>
      <path d="M280 184h87m-48 5h72" stroke="currentColor" opacity=".65" stroke-width="1.6"/>
      <g class="flock" fill="none" stroke="currentColor" stroke-linecap="round" opacity=".78" stroke-width="1.8">
        <g v-for="(bird, i) in ['translate(95 133)', 'translate(126 110) scale(.74)', 'translate(60 161) scale(1.14)']"
          :key="bird" :transform="bird">
          <g class="glide" :style="{ '--lag': -i * .47 + 's' }">
            <path class="wings" d="M-12 -4Q-4 -6 0 0Q3 -7 11 -7"/>
            <path d="M-1 0h3"/>
          </g>
        </g>
      </g>
      <g id="torii" fill="#c45c45">
        <g v-for="side in [-1,1]" :key="side" :transform="`translate(220 0) scale(${side} 1)`">
          <path d="M46 162h11l9 139H52Z"/>
          <path d="M41 241h40v5H41Zm2-4h5v60h-6Zm29 0h6l2 60h-7Z"/>
          <path fill="#743e39" d="M52 281h13l1 20H52Zm-10 3h6v13h-6Zm31 0h6v13h-6Z"/>
          <path stroke="#f49765" stroke-width="2" d="M48 173l6 108"/>
        </g>
        <path d="M129 147Q220 161 311 147l-8 16q-83 11-166 0Zm10 43h162v8H139Z"/>
        <path fill="#304e50" d="M118 140q102 19 204 0l-7 10q-95 16-190 0Zm96 29h12v19h-12Z"/>
        <path fill="none" stroke="#eab277" d="M215 170h10v17h-10Z"/>
        <path fill="none" stroke="#714237" d="M170 199q50 29 100 0m-81 9v8m14-5v7m17-5v8m17-10v7m14-10v8"/>
      </g>
      <defs>
        <use id="reflection" href="#torii" transform="translate(0 465) scale(1 -.55)"/>
      </defs>
      <svg v-for="n in 16" :key="n" :y="294 + n * 6" width="440" height="6"
        :viewBox="'0 ' + (294 + n * 6) + ' 440 6'" overflow="hidden">
        <use href="#reflection" class="shimmer" :opacity=".3 - n * .011"
          :style="{ animationDelay: -n * .58 + 's', '--drift': (1 + n * .34) + 'px' }"/>
      </svg>
      <g stroke="#fff4e3" stroke-width="2">
        <path class="ripples" d="M108 301h60m84 1h53M224 320h80M167 347h116M136 367h68"/>
        <path class="ripples" style="animation-delay: -3s" d="M140 311h52M112 334h80M253 353h93M112 380h130"/>
      </g>
    </svg>
    <svg v-for="side in ['left','right']" :key="side" :class="['branch',side]" viewBox="0 0 430 280">
      <defs v-if="side === 'left'">
        <g id="bloom">
          <path v-for="n in 5" :key="n" :transform="`rotate(${72*n})`" d="M0 0C-14-10-7-22-2-18L0-15L3-18C10-19 12-7 0 0" fill="currentColor" stroke="#df998e" stroke-width=".55"/>
          <circle r="3" fill="#d78573"/>
        </g>
      </defs>
      <g class="bough">
        <path fill="#715657" d="M0 40L80 94L169 102L283 78L348 43L290 81L384 92L282 85L180 112L114 110L40 171L0 246V229L33 164L89 109L0 72Z"/>
        <path fill="none" stroke="#715657" stroke-width="3" d="M54 85L124 66L196 38M145 105L108 193M164 109L182 147M226 99L261 128L309 118M56 155L12 145"/>
        <use v-for="(f,i) in flowers" :key="i" href="#bloom" :transform="f" :color="['#ffd6d0','#f6b6b0','#ffefea','#f9c9bf'][i%4]"/>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.landscape { position: absolute; inset: auto 0 0; height: clamp(285px, 45svh, 42vw); overflow: hidden; pointer-events: none; }
.landscape > svg { position: absolute; }
.bay { mask-image: linear-gradient(transparent, black 27%); width: 100%; height: 100%; }
.gate { height: 100%; left: 50%; transform: translateX(-50%); }
.branch { width: min(32vw, 56vh); top: 2%; }
.right { right: 0; transform: scaleX(-1) rotate(-12deg); top: 10%; width: min(26vw, 42vh); }
:root[data-theme=dark] .bay { opacity: .48; }
:root[data-theme=dark] .branch { filter: brightness(.8); }
@media (max-width: 700px) {
  .landscape { height: clamp(280px, 40svh, 85vw); }
  .branch { width: 46%; left: -12%; }
  .right { left: auto; right: -17%; top: 6%; }
}
.branch { overflow: visible; }
@media (prefers-reduced-motion: no-preference) {
  .flock { animation: flight 27s linear -6s infinite; }
  .glide { animation: glide 5s ease-in-out var(--lag) infinite alternate; }
  .wings { animation: flap 1.55s ease-in-out var(--lag) infinite; }
  .ripples { animation: ripple 4s ease-in-out infinite alternate; }
  .shimmer { animation: shimmer 2.4s ease-in-out infinite alternate; }
  .bough { transform-origin: 0 25%; animation: sway 5s ease-in-out infinite alternate; }
  .right .bough { animation-duration: 6s; animation-delay: -3s; }
  @keyframes flight {
    from { transform: translate(-150px, 12px); }
    48% { transform: translate(120px, -36px); }
    to { transform: translate(415px, -18px); }
  }
  @keyframes glide { to { transform: translateY(-10px) rotate(6deg); } }
  @keyframes flap {
    0%, 62%, 100% { transform: scaleY(1); }
    30% { transform: scaleY(-.65); }
  }
  @keyframes ripple {
    from { transform: translate(-10px, -1px); opacity: .3; }
    to { transform: translate(10px, 1px); opacity: .82; }
  }
  @keyframes shimmer {
    from { transform: translateX(calc(-1 * var(--drift))); }
    to { transform: translateX(var(--drift)); }
  }
  @keyframes sway {
    from { transform: rotate(-1.6deg); }
    55% { transform: rotate(1deg); }
    to { transform: rotate(2.4deg); }
  }
}
</style>
