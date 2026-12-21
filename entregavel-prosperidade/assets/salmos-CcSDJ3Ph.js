import{S as e,T as t,i as n}from"./useSelector-Dzko-X-y.js";import{n as r}from"./MemberLayout-Dxa3ekuO.js";import{n as i,t as a}from"./index-BdFG71L7.js";import{i as o,n as s}from"./users-N_uHfIMK.js";import{t as c}from"./book-open-Br0KpDxO.js";import{n as l,t as u}from"./play-CKlI1Xhi.js";import{t as d}from"./volume-2-Bfz_uKgY.js";import{n as f,t as p}from"./slider-C4OQovBE.js";import{t as m}from"./button-B9yd5VU2.js";var h=o(`skip-back`,[[`path`,{d:`M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z`,key:`15892j`}],[`path`,{d:`M3 20V4`,key:`1ptbpl`}]]),g=o(`skip-forward`,[[`path`,{d:`M21 4v16`,key:`7j8fe9`}],[`path`,{d:`M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z`,key:`zs4d6`}]]),_=t(e(),1),v=n();function y(e){return`${Math.floor(e/60)}:${Math.floor(e%60).toString().padStart(2,`0`)}`}function b({salmos:e}){let t=i(),[n,r]=(0,_.useState)(0),[a,o]=(0,_.useState)(!1),[b,x]=(0,_.useState)(0),[S,C]=(0,_.useState)(0),[w,T]=(0,_.useState)(1),[E,D]=(0,_.useState)(!1),[O,k]=(0,_.useState)(!0),A=(0,_.useRef)(null),j=e[n];return(0,_.useEffect)(()=>{let t=new Audio(j.audioUrl);t.preload=`metadata`,A.current=t;let i=()=>C(t.duration||0),a=()=>x(t.currentTime),s=()=>{o(!1),x(0),n<e.length-1&&r(e=>e+1)};return t.addEventListener(`loadedmetadata`,i),t.addEventListener(`timeupdate`,a),t.addEventListener(`ended`,s),t.volume=E?0:w,()=>{t.pause(),t.removeEventListener(`loadedmetadata`,i),t.removeEventListener(`timeupdate`,a),t.removeEventListener(`ended`,s),A.current=null}},[n,e,w,E]),(0,v.jsxs)(`div`,{className:`space-y-6`,children:[(0,v.jsxs)(`div`,{className:`relative`,children:[(0,v.jsx)(`div`,{className:`pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-br from-[color:var(--gold)]/20 via-amber-200/10 to-transparent blur-xl`,"aria-hidden":!0}),(0,v.jsxs)(`div`,{className:`relative paper rounded-3xl border-2 border-[color:var(--gold)]/40 p-6 sm:p-8 shadow-lg`,children:[(0,v.jsxs)(`div`,{className:`flex items-center gap-2 text-xs uppercase tracking-wider text-[color:var(--gold)] font-medium mb-4`,children:[(0,v.jsx)(s,{className:`h-3.5 w-3.5`}),` `,t(`nav.salmos`)]}),(0,v.jsxs)(`div`,{className:`flex flex-col sm:flex-row gap-6 items-center`,children:[(0,v.jsx)(`div`,{className:`shrink-0`,children:(0,v.jsx)(`div`,{className:`h-24 w-24 sm:h-32 sm:w-32 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 border border-[color:var(--gold)]/40 flex items-center justify-center shadow-inner`,children:(0,v.jsx)(s,{className:`h-10 w-10 sm:h-14 sm:w-14 text-[color:var(--gold)]`})})}),(0,v.jsxs)(`div`,{className:`flex-1 w-full min-w-0`,children:[(0,v.jsx)(`h2`,{className:`font-serif text-2xl sm:text-3xl text-foreground truncate`,children:j.titulo}),(0,v.jsx)(`p`,{className:`text-sm text-muted-foreground mt-1`,children:t(`salmos.psalmNumber`,{n:j.numero})}),(0,v.jsxs)(`div`,{className:`mt-4 space-y-1`,children:[(0,v.jsx)(p,{value:[b],max:S||1,step:.1,onValueChange:e=>{let t=A.current;t&&(t.currentTime=e[0],x(e[0]))},className:`cursor-pointer`}),(0,v.jsxs)(`div`,{className:`flex justify-between text-xs text-muted-foreground`,children:[(0,v.jsx)(`span`,{children:y(b)}),(0,v.jsx)(`span`,{children:y(S)})]})]}),(0,v.jsxs)(`div`,{className:`mt-4 flex items-center justify-center gap-3`,children:[(0,v.jsx)(m,{variant:`ghost`,size:`icon`,onClick:()=>{n>0&&r(e=>e-1)},disabled:n===0,className:`h-10 w-10`,children:(0,v.jsx)(h,{className:`h-5 w-5`})}),(0,v.jsx)(m,{onClick:()=>{let e=A.current;e&&(a?(e.pause(),o(!1)):(e.play().catch(()=>{}),o(!0)))},size:`lg`,className:`h-14 w-14 rounded-full bg-gradient-to-r from-amber-500 to-[color:var(--gold)] hover:from-amber-600 hover:to-amber-500 text-white shadow-lg`,children:a?(0,v.jsx)(l,{className:`h-6 w-6`}):(0,v.jsx)(u,{className:`h-6 w-6 ml-0.5`})}),(0,v.jsx)(m,{variant:`ghost`,size:`icon`,onClick:()=>{n<e.length-1&&r(e=>e+1)},disabled:n===e.length-1,className:`h-10 w-10`,children:(0,v.jsx)(g,{className:`h-5 w-5`})})]}),(0,v.jsxs)(`div`,{className:`mt-3 flex items-center justify-center gap-2`,children:[(0,v.jsx)(`button`,{onClick:()=>D(e=>!e),className:`text-muted-foreground hover:text-foreground`,children:E||w===0?(0,v.jsx)(f,{className:`h-4 w-4`}):(0,v.jsx)(d,{className:`h-4 w-4`})}),(0,v.jsx)(p,{value:[E?0:w],max:1,step:.05,onValueChange:e=>{T(e[0]),D(e[0]===0)},className:`w-24 cursor-pointer`})]})]})]})]})]}),(0,v.jsxs)(`div`,{className:`paper rounded-2xl border border-border p-4 sm:p-6`,children:[(0,v.jsx)(`h3`,{className:`font-serif text-lg mb-3`,children:t(`salmos.playlist`)}),(0,v.jsx)(`div`,{className:`space-y-1`,children:e.map((e,t)=>(0,v.jsxs)(`button`,{onClick:()=>{r(t),o(!0)},className:`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${t===n?`bg-[color:var(--gold)]/10 border border-[color:var(--gold)]/30`:`hover:bg-accent border border-transparent`}`,children:[(0,v.jsx)(`span`,{className:`text-xs font-medium w-5 text-center ${t===n?`text-[color:var(--gold)]`:`text-muted-foreground`}`,children:t===n&&a?`▸`:t+1}),(0,v.jsx)(`span`,{className:`text-sm truncate flex-1 ${t===n?`font-medium text-foreground`:`text-foreground/80`}`,children:e.titulo}),t===n&&a&&(0,v.jsxs)(`span`,{className:`flex gap-0.5 items-end h-3`,children:[(0,v.jsx)(`span`,{className:`w-0.5 h-2 bg-[color:var(--gold)] animate-[bounce_1s_infinite]`}),(0,v.jsx)(`span`,{className:`w-0.5 h-3 bg-[color:var(--gold)] animate-[bounce_1.2s_infinite]`}),(0,v.jsx)(`span`,{className:`w-0.5 h-1.5 bg-[color:var(--gold)] animate-[bounce_0.8s_infinite]`})]})]},e.numero))})]}),(0,v.jsxs)(`div`,{className:`paper rounded-2xl border border-border p-5 sm:p-6`,children:[(0,v.jsxs)(`button`,{onClick:()=>k(e=>!e),className:`flex items-center gap-2 font-serif text-lg text-foreground hover:text-primary transition-colors`,children:[(0,v.jsx)(c,{className:`h-4 w-4`}),(0,v.jsx)(`span`,{children:t(`salmos.lyricsOf`,{n:j.numero})})]}),O&&(0,v.jsx)(`div`,{className:`mt-4 whitespace-pre-line text-foreground/90 leading-relaxed font-serif text-base`,children:j.texto||t(`salmos.textSoon`)})]})]})}var x={asset_id:`1b1c6060-b9ec-45a5-a63a-7dedbe0a5cf3`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:34Z`,original_filename:`Salmos_001.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/1b1c6060-b9ec-45a5-a63a-7dedbe0a5cf3/Salmos_001.mp3`,size:1445442,url:`/__l5e/assets-v1/1b1c6060-b9ec-45a5-a63a-7dedbe0a5cf3/Salmos_001.mp3`,version:1},S={asset_id:`805d2fb3-90d3-4eb8-ae8a-49761a9324bc`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:38Z`,original_filename:`Salmos_020.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/805d2fb3-90d3-4eb8-ae8a-49761a9324bc/Salmos_020.mp3`,size:2508333,url:`/__l5e/assets-v1/805d2fb3-90d3-4eb8-ae8a-49761a9324bc/Salmos_020.mp3`,version:1},C={asset_id:`888774cf-66c5-4508-8f6e-018ef467f388`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:42Z`,original_filename:`Salmos_023.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/888774cf-66c5-4508-8f6e-018ef467f388/Salmos_023.mp3`,size:2473706,url:`/__l5e/assets-v1/888774cf-66c5-4508-8f6e-018ef467f388/Salmos_023.mp3`,version:1},w={asset_id:`87bcb0fc-fc6f-4a31-baec-7b262fff8aab`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:46Z`,original_filename:`Salmos_034.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/87bcb0fc-fc6f-4a31-baec-7b262fff8aab/Salmos_034.mp3`,size:2399208,url:`/__l5e/assets-v1/87bcb0fc-fc6f-4a31-baec-7b262fff8aab/Salmos_034.mp3`,version:1},T={asset_id:`4fcae45c-bcbb-49c4-a4aa-2032c4f0f7c2`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:51Z`,original_filename:`Salmos_035.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/4fcae45c-bcbb-49c4-a4aa-2032c4f0f7c2/Salmos_035.mp3`,size:2551174,url:`/__l5e/assets-v1/4fcae45c-bcbb-49c4-a4aa-2032c4f0f7c2/Salmos_035.mp3`,version:1},E={asset_id:`ae1c60eb-96e9-4601-8af8-c8b1cbb2d83b`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:55Z`,original_filename:`Salmos_037.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/ae1c60eb-96e9-4601-8af8-c8b1cbb2d83b/Salmos_037.mp3`,size:2417285,url:`/__l5e/assets-v1/ae1c60eb-96e9-4601-8af8-c8b1cbb2d83b/Salmos_037.mp3`,version:1},D={asset_id:`20181af0-2981-4f2f-96d2-4a7ed18972a0`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:31:59Z`,original_filename:`Salmos_065.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/20181af0-2981-4f2f-96d2-4a7ed18972a0/Salmos_065.mp3`,size:3014389,url:`/__l5e/assets-v1/20181af0-2981-4f2f-96d2-4a7ed18972a0/Salmos_065.mp3`,version:1},O={asset_id:`513e0f22-3f42-4782-a821-77e73e686c6d`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:04Z`,original_filename:`Salmos_084.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/513e0f22-3f42-4782-a821-77e73e686c6d/Salmos_084.mp3`,size:3002937,url:`/__l5e/assets-v1/513e0f22-3f42-4782-a821-77e73e686c6d/Salmos_084.mp3`,version:1},k={asset_id:`f91d0102-4f6d-4376-b8e4-74ebf740cf4b`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:09Z`,original_filename:`Salmos_091.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/f91d0102-4f6d-4376-b8e4-74ebf740cf4b/Salmos_091.mp3`,size:2467459,url:`/__l5e/assets-v1/f91d0102-4f6d-4376-b8e4-74ebf740cf4b/Salmos_091.mp3`,version:1},A={asset_id:`ca763ece-922f-48e0-9125-e67d4820a185`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:13Z`,original_filename:`Salmos_103.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/ca763ece-922f-48e0-9125-e67d4820a185/Salmos_103.mp3`,size:2786174,url:`/__l5e/assets-v1/ca763ece-922f-48e0-9125-e67d4820a185/Salmos_103.mp3`,version:1},j={asset_id:`4b18c4a2-24dd-4fbe-8f9a-4aa90c9a2378`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:19Z`,original_filename:`Salmos_112.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/4b18c4a2-24dd-4fbe-8f9a-4aa90c9a2378/Salmos_112.mp3`,size:3017174,url:`/__l5e/assets-v1/4b18c4a2-24dd-4fbe-8f9a-4aa90c9a2378/Salmos_112.mp3`,version:1},M={asset_id:`644808c0-6115-4557-b9c1-fb9b7979fa71`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:24Z`,original_filename:`Salmos_121.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/644808c0-6115-4557-b9c1-fb9b7979fa71/Salmos_121.mp3`,size:2880828,url:`/__l5e/assets-v1/644808c0-6115-4557-b9c1-fb9b7979fa71/Salmos_121.mp3`,version:1},N={asset_id:`81b41749-3bca-4fb9-abf7-1e027583ecdb`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:29Z`,original_filename:`Salmos_126.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/81b41749-3bca-4fb9-abf7-1e027583ecdb/Salmos_126.mp3`,size:2875430,url:`/__l5e/assets-v1/81b41749-3bca-4fb9-abf7-1e027583ecdb/Salmos_126.mp3`,version:1},P={asset_id:`1c4f8c10-e085-4026-ba31-3742c7f09599`,content_type:`audio/mpeg`,created_at:`2026-07-02T17:32:35Z`,original_filename:`Salmos_128.mp3`,project_id:`25254b2a-9111-4bbf-b2ad-acd31b1fe2b8`,r2_key:`a/v1/25254b2a-9111-4bbf-b2ad-acd31b1fe2b8/1c4f8c10-e085-4026-ba31-3742c7f09599/Salmos_128.mp3`,size:3094406,url:`/__l5e/assets-v1/1c4f8c10-e085-4026-ba31-3742c7f09599/Salmos_128.mp3`,version:1},F={1:`Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado.

Sino que en la ley de Jehová está su delicia, y en su ley medita de día y de noche.

Será como árbol plantado junto a corrientes de aguas, que da su fruto en su tiempo, y su hoja no cae; y todo lo que hace, prosperará.

No así los malos, que son como el tamo que arrebata el viento.

Por tanto, no se levantarán los malos en el juicio, ni los pecadores en la congregación de los justos.

Porque Jehová conoce el camino de los justos; mas la senda de los malos perecerá.`,20:`Jehová te oiga en el día de conflicto; el nombre del Dios de Jacob te defienda.

Te envíe ayuda desde el santuario, y desde Sion te sostenga.

Haga memoria de todas tus ofrendas, y acepte tu holocausto.

Te dé conforme al deseo de tu corazón, y cumpla todo tu consejo.

Nosotros nos alegraremos en tu salvación, y alzaremos pendón en el nombre de nuestro Dios; conceda Jehová todas tus peticiones.

Ahora conozco que Jehová salva a su ungido; lo oirá desde sus santos cielos con la potencia salvadora de su diestra.

Estos confían en carros, y aquéllos en caballos; mas nosotros del nombre de Jehová nuestro Dios tendremos memoria.

Ellos flaquean y caen, mas nosotros nos levantamos, y estamos en pie.

Salva, Jehová; que el Rey nos oiga en el día que lo invoquemos.`,23:`Jehová es mi pastor; nada me faltará.

En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará.

Confortará mi alma; me guiará por sendas de justicia por amor de su nombre.

Aunque ande en valle de sombra de muerte, no temeré mal alguno, porque tú estarás conmigo; tu vara y tu cayado me infundirán aliento.

Aderezas mesa delante de mí en presencia de mis angustiadores; unges mi cabeza con aceite; mi copa está rebosando.

Ciertamente el bien y la misericordia me seguirán todos los días de mi vida, y en la casa de Jehová moraré por largos días.`,34:`Bendeciré a Jehová en todo tiempo; su alabanza estará de continuo en mi boca.

En Jehová se gloriará mi alma; lo oirán los mansos, y se alegrarán.

Engrandeced a Jehová conmigo, y exaltemos a una su nombre.

Busqué a Jehová, y él me oyó, y me libró de todos mis temores.

Los que miraron a él fueron alumbrados, y sus rostros no fueron avergonzados.

Este pobre clamó, y le oyó Jehová, y lo libró de todas sus angustias.

El ángel de Jehová acampa alrededor de los que le temen, y los defiende.

Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él.

Temed a Jehová, vosotros sus santos, pues nada falta a los que le temen.

Los leoncillos necesitan, y tienen hambre; pero los que buscan a Jehová no tendrán falta de ningún bien.

Venid, hijos, oídme; el temor de Jehová os enseñaré.

¿Quién es el hombre que desea vida, que desea muchos días para ver el bien?

Guarda tu lengua del mal, y tus labios de hablar engaño.

Apártate del mal, y haz el bien; busca la paz, y síguela.

Los ojos de Jehová están sobre los justos, y atentos sus oídos al clamor de ellos.

La ira de Jehová contra los que hacen mal, para cortar de la tierra la memoria de ellos.

Claman los justos, y Jehová oye, y los libra de todas sus angustias.

Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.

Muchas son las aflicciones del justo, pero de todas ellas le librará Jehová.

Él guarda todos sus huesos; ni uno de ellos será quebrantado.

Matará al malo la maldad, y los que aborrecen al justo serán condenados.

Jehová redime el alma de sus siervos, y no serán condenados cuantos en él confían.`,35:`Disputa, oh Jehová, con los que contra mí contienden; pelea contra los que me combaten.

Echa mano al escudo y al pavés, y levántate en mi ayuda.

Saca la lanza, cierra contra mis perseguidores; di a mi alma: Yo soy tu salvación.

Sean avergonzados y confundidos los que buscan mi vida; sean vueltos atrás y avergonzados los que mi mal intentan.

Sean como el tamo delante del viento, y el ángel de Jehová los acose.

Sea su camino tenebroso y resbaladizo, y el ángel de Jehová los persiga.

Porque sin causa escondieron para mí su red en un hoyo; sin causa cavaron hoyo para mi alma.

Véngale el quebrantamiento sin que lo sepa, y la red que él escondió lo prenda; con quebrantamiento caiga en ella.

Entonces mi alma se alegrará en Jehová; se regocijará en su salvación.

Todos mis huesos dirán: Jehová, ¿quién como tú, que libras al afligido del más fuerte que él, y al pobre y menesteroso del que le despoja?

Se levantan testigos malvados; de lo que no sé me preguntan.

Me devuelven mal por bien, para afligir a mi alma.

Pero yo, cuando ellos enfermaron, me vestí de cilicio; afligí con ayuno mi alma, y mi oración se volvía a mi seno.

Como por mi compañero, como por mi hermano andaba; como el que trae luto por madre, enlutado me humillaba.

Pero ellos se alegraron en mi adversidad, y se juntaron; se juntaron contra mí gentes despreciables, y yo no lo entendía; me despedazaban sin descanso.

Como lisonjeros, escarnecedores y truhanes, crujieron contra mí sus dientes.

Señor, ¿hasta cuándo verás esto? Rescata mi alma de sus destrucciones, mi vida de los leones.

Te confesaré en grande congregación; te alabaré entre numeroso pueblo.

No se alegren de mí los que sin causa son mis enemigos, ni los que me aborrecen sin causa guiñen el ojo.

Porque no hablan paz; y contra los mansos de la tierra piensan palabras engañosas.

Ensancharon contra mí su boca; dijeron: ¡Ea, ea, nuestros ojos lo han visto!

Tú lo has visto, oh Jehová; no calles; Señor, no te alejes de mí.

Muévete y despierta para hacerme justicia, Dios mío y Señor mío, para defender mi causa.

Júzgame conforme a tu justicia, Jehová Dios mío, y no se alegren de mí.

No digan en su corazón: ¡Ea, alma nuestra! No digan: ¡Le hemos devorado!

Sean avergonzados y confundidos a una los que de mi mal se alegran; vístanse de vergüenza y de confusión los que se engrandecen contra mí.

Canten y alégrense los que están a favor de mi justa causa, y digan siempre: Sea exaltado Jehová, que ama la paz de su siervo.

Y mi lengua hablará de tu justicia y de tu alabanza todo el día.`,37:`No te impacientes a causa de los malignos, ni tengas envidia de los que hacen iniquidad.

Porque como hierba serán pronto cortados, y como la hierba verde se secarán.

Confía en Jehová, y haz el bien; y habitarás en la tierra, y te apacentarás de la verdad.

Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón.

Encomienda a Jehová tu camino, y confía en él; y él hará.

Exhibirá tu justicia como la luz, y tu derecho como el mediodía.

Guarda silencio ante Jehová, y espera en él. No te alteres con motivo del que prospera en su camino, por el hombre que hace maldades.

Deja la ira, y desecha el enojo; no te excites en manera alguna a hacer lo malo.

Porque los malignos serán destruidos, pero los que esperan en Jehová, ellos heredarán la tierra.

Pues de aquí a poco no existirá el malo; observarás su lugar, y no estará allí.

Pero los mansos heredarán la tierra, y se recrearán con abundancia de paz.

Maquina el impío contra el justo, y cruje contra él sus dientes;

el Señor se reirá de él, porque ve que viene su día.

Los impíos desenvainan espada y entesan su arco, para derribar al pobre y al menesteroso, para matar a los de recto proceder.

Su espada entrará en su mismo corazón, y su arco será quebrado.

Mejor es lo poco del justo, que las riquezas de muchos pecadores.

Porque los brazos de los impíos serán quebrados; mas el que sostiene a los justos es Jehová.

Conoce Jehová los días de los perfectos, y la heredad de ellos será para siempre.

No serán avergonzados en el mal tiempo, y en los días de hambre serán saciados.

Mas los impíos perecerán, y los enemigos de Jehová como la grasa de los carneros serán consumidos; se disiparán como el humo.

El impío toma prestado, y no paga; mas el justo tiene misericordia, y da.

Porque los benditos de él heredarán la tierra; y los malditos de él serán destruidos.

Por Jehová son ordenados los pasos del hombre, y él aprueba su camino.

Cuando el hombre cayere, no quedará postrado, porque Jehová sostiene su mano.

Joven fui, y he envejecido, y no he visto justo desamparado, ni su descendencia que mendigue pan.

En todo tiempo tiene misericordia, y presta; y su descendencia es para bendición.

Apártate del mal, y haz el bien, y vivirás para siempre.

Porque Jehová ama la rectitud, y no desampara a sus santos. Para siempre serán guardados; mas la descendencia de los impíos será destruida.

Los justos heredarán la tierra, y vivirán para siempre sobre ella.

La boca del justo habla sabiduría, y su lengua habla justicia.

La ley de su Dios está en su corazón; por tanto, sus pies no resbalarán.

Acecha el impío al justo, y procura matarlo.

Jehová no lo dejará en sus manos, ni lo condenará cuando le juzgaren.

Espera en Jehová, y guarda su camino, y él te exaltará para heredar la tierra; cuando sean destruidos los pecadores, lo verás.

Vi yo al impío sumamente enaltecido, y que se extendía como laurel verde.

Pero él pasó, y he aquí ya no estaba; lo busqué, y no fue hallado.

Considera al íntegro, y mira al justo; porque hay un final dichoso para el hombre de paz.

Mas los transgresores serán todos a una destruidos; el porvenir de los malos será cortado.

Pero la salvación de los justos es de Jehová, y él es su fortaleza en el tiempo de la angustia.

Jehová los ayudará y los librará; los libertará de los impíos, y los salvará, por cuanto en él esperaron.`,65:`Tuya es la alabanza en Sion, oh Dios, y a ti se pagarán los votos.

Tú oyes la oración; a ti vendrá toda carne.

Las iniquidades prevalecen contra mí; mas nuestras rebeliones tú las perdonarás.

Bienaventurado el que tú escogieres y atrajeres a ti, para que habite en tus atrios; seremos saciados del bien de tu casa, de tu santo templo.

Con tremendas cosas nos responderás tú en justicia, oh Dios de nuestra salvación, esperanza de todos los términos de la tierra, y de los más remotos confines del mar.

Tú, el que afirma los montes con su poder, ceñido de valentía;

el que sosiega el estruendo de los mares, el estruendo de sus ondas, y el alboroto de las naciones.

Por tanto, los habitantes de los fines de la tierra temen de tus maravillas. Tú haces alegrar las salidas de la mañana y de la tarde.

Visitas la tierra, y la riegas; en gran manera la enriqueces; con el río de Dios, lleno de aguas, preparas el grano de ellos, cuando así la dispones.

Haces que se empapen sus surcos, haces descender sus canales; la ablandas con lluvias, bendices sus renuevos.

Tú coronas el año con tus bienes, y tus nubes destilan grosura.

Destilan sobre los pastizales del desierto, y los collados se ciñen de alegría.

Se visten de manadas los llanos, y los valles se cubren de grano; dan voces de júbilo, y aun cantan.`,84:`¡Cuán amables son tus moradas, oh Jehová de los ejércitos!

Anhela mi alma y aun ardientemente desea los atrios de Jehová; mi corazón y mi carne cantan al Dios vivo.

Aun el gorrión halla casa, y la golondrina nido para sí donde ponga sus polluelos, cerca de tus altares, oh Jehová de los ejércitos, Rey mío, y Dios mío.

Bienaventurados los que habitan en tu casa; perpetuamente te alabarán.

Bienaventurado el hombre que tiene en ti sus fuerzas, en cuyo corazón están tus caminos.

Atravesando el valle de lágrimas lo cambian en fuente, cuando la lluvia llena los estanques.

Irán de poder en poder; verán a Dios en Sion.

Jehová Dios de los ejércitos, oye mi oración; escucha, oh Dios de Jacob.

Mira, oh Dios, escudo nuestro, y pon los ojos en el rostro de tu ungido.

Porque mejor es un día en tus atrios que mil fuera de ellos. Escogería antes estar a la puerta de la casa de mi Dios, que habitar en las moradas de maldad.

Porque sol y escudo es Jehová Dios; gracia y gloria dará Jehová. No quitará el bien a los que andan en integridad.

Jehová de los ejércitos, dichoso el hombre que en ti confía.`,91:`El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente.

Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré.

Él te librará del lazo del cazador, de la peste destructora.

Con sus plumas te cubrirá, y debajo de sus alas estarás seguro; escudo y adarga es su verdad.

No temerás el terror nocturno, ni saeta que vuele de día,

ni pestilencia que ande en oscuridad, ni mortandad que en medio del día destruya.

Caerán a tu lado mil, y diez mil a tu diestra; mas a ti no llegará.

Ciertamente con tus ojos mirarás y verás la recompensa de los impíos.

Porque has puesto a Jehová, que es mi esperanza, al Altísimo por tu habitación,

no te sobrevendrá mal, ni plaga tocará tu morada.

Pues a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.

En las manos te llevarán, para que tu pie no tropiece en piedra.

Sobre el león y el áspid pisarás; hollarás al cachorro del león y al dragón.

Por cuanto en mí ha puesto su amor, yo también lo libraré; le pondré en alto, por cuanto ha conocido mi nombre.

Me invocará, y yo le responderé; con él estaré yo en la angustia; lo libraré y le glorificaré.

Lo saciaré de larga vida, y le mostraré mi salvación.`,103:`Bendice, alma mía, a Jehová, y bendiga todo mi ser su santo nombre.

Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios.

Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias;

el que rescata del hoyo tu vida, el que te corona de favores y misericordias;

el que sacia de bien tu boca de modo que te rejuvenezcas como el águila.

Jehová es el que hace justicia y derecho a todos los que padecen violencia.

Sus caminos notificó a Moisés, y a los hijos de Israel sus obras.

Misericordioso y clemente es Jehová; lento para la ira, y grande en misericordia.

No contenderá para siempre, ni para siempre guardará el enojo.

No ha hecho con nosotros conforme a nuestras iniquidades, ni nos ha pagado conforme a nuestros pecados.

Porque como la altura de los cielos sobre la tierra, engrandeció su misericordia sobre los que le temen.

Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.

Como el padre se compadece de los hijos, se compadece Jehová de los que le temen.

Porque él conoce nuestra condición; se acuerda de que somos polvo.

El hombre, como la hierba son sus días; florece como la flor del campo,

que pasó el viento por ella, y pereció, y su lugar no la conocerá más.

Mas la misericordia de Jehová es desde la eternidad y hasta la eternidad sobre los que le temen, y su justicia sobre los hijos de los hijos;

sobre los que guardan su pacto, y los que se acuerdan de sus mandamientos para ponerlos por obra.

Jehová estableció en los cielos su trono, y su reino domina sobre todos.

Bendecid a Jehová, vosotros sus ángeles, poderosos en fortaleza, que ejecutáis su palabra, obedeciendo a la voz de su precepto.

Bendecid a Jehová, vosotros todos sus ejércitos, ministros suyos, que hacéis su voluntad.

Bendecid a Jehová, vosotras todas sus obras, en todos los lugares de su señorío. Bendice, alma mía, a Jehová.`,112:`Aleluya. Bienaventurado el hombre que teme a Jehová, y en sus mandamientos se deleita en gran manera.

Su descendencia será poderosa en la tierra; la generación de los rectos será bendita.

Bienes y riquezas hay en su casa, y su justicia permanece para siempre.

Resplandeció en las tinieblas luz a los rectos; es clemente, misericordioso y justo.

El hombre de bien tiene misericordia, y presta; gobierna sus asuntos con juicio,

por lo cual no resbalará jamás; en memoria eterna será el justo.

No tendrá temor de malas noticias; su corazón está firme, confiado en Jehová.

Asegurado está su corazón; no temerá, hasta que vea en sus enemigos su deseo.

Reparte, da a los pobres; su justicia permanece para siempre; su poder será exaltado en gloria.

Lo verá el impío y se irritará; crujirá los dientes, y se consumirá. El deseo de los impíos perecerá.`,121:`Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro?

Mi socorro viene de Jehová, que hizo los cielos y la tierra.

No dará tu pie al resbaladero, ni se dormirá el que te guarda.

He aquí, no se adormecerá ni dormirá el que guarda a Israel.

Jehová es tu guardador; Jehová es tu sombra a tu mano derecha.

El sol no te fatigará de día, ni la luna de noche.

Jehová te guardará de todo mal; él guardará tu alma.

Jehová guardará tu salida y tu entrada desde ahora y para siempre.`,126:`Cuando Jehová hizo volver la cautividad de Sion, éramos como los que sueñan.

Entonces nuestra boca se llenó de risa, y nuestra lengua de alabanza; entonces decían entre las naciones: Grandes cosas ha hecho Jehová con éstos.

Grandes cosas ha hecho Jehová con nosotros; estaremos alegres.

Haz volver nuestra cautividad, oh Jehová, como los arroyos del Neguev.

Los que sembraron con lágrimas, con regocijo segarán.

Irá andando y llorando el que lleva la preciosa semilla; mas volverá a venir con regocijo, trayendo sus gavillas.`,128:`Bienaventurado todo aquel que teme a Jehová, que anda en sus caminos.

Cuando comieres el trabajo de tus manos, bienaventurado serás, y te irá bien.

Tu mujer será como vid que lleva fruto a los lados de tu casa; tus hijos como plantas de olivo alrededor de tu mesa.

He aquí que así será bendecido el hombre que teme a Jehová.

Bendígate Jehová desde Sion, y veas el bien de Jerusalén todos los días de tu vida,

y veas a los hijos de tus hijos. Paz sea sobre Israel.`},I=[{numero:1,titulo:`Salmo 1 — El camino del justo`,texto:F[1],audioUrl:x.url},{numero:20,titulo:`Salmo 20 — Jehová te oiga`,texto:F[20],audioUrl:S.url},{numero:23,titulo:`Salmo 23 — Jehová es mi pastor`,texto:F[23],audioUrl:C.url},{numero:34,titulo:`Salmo 34 — Bendeciré a Jehová`,texto:F[34],audioUrl:w.url},{numero:35,titulo:`Salmo 35 — Disputa, oh Jehová`,texto:F[35],audioUrl:T.url},{numero:37,titulo:`Salmo 37 — Confía en Jehová`,texto:F[37],audioUrl:E.url},{numero:65,titulo:`Salmo 65 — Tuya es la alabanza en Sion`,texto:F[65],audioUrl:D.url},{numero:84,titulo:`Salmo 84 — Cuán amables son tus moradas`,texto:F[84],audioUrl:O.url},{numero:91,titulo:`Salmo 91 — El que habita al abrigo del Altísimo`,texto:F[91],audioUrl:k.url},{numero:103,titulo:`Salmo 103 — Bendice, alma mía, a Jehová`,texto:F[103],audioUrl:A.url},{numero:112,titulo:`Salmo 112 — Bienaventurado el hombre que teme a Jehová`,texto:F[112],audioUrl:j.url},{numero:121,titulo:`Salmo 121 — Alzaré mis ojos a los montes`,texto:F[121],audioUrl:M.url},{numero:126,titulo:`Salmo 126 — Cuando Jehová hizo volver la cautividad`,texto:F[126],audioUrl:N.url},{numero:128,titulo:`Salmo 128 — Bienaventurado el que teme a Jehová`,texto:F[128],audioUrl:P.url}];function L(){let e=i(),{lang:t}=a();return(0,v.jsxs)(`div`,{children:[(0,v.jsx)(r,{title:e(`salmos.title`),subtitle:e(`salmos.subtitle`)}),t===`es`?(0,v.jsx)(b,{salmos:I}):(0,v.jsxs)(`div`,{className:`paper rounded-2xl border border-border p-10 sm:p-14 text-center max-w-xl mx-auto`,children:[(0,v.jsx)(`p`,{className:`text-sm uppercase tracking-widest text-[color:var(--gold)] mb-3`,children:e(`common.soon`)}),(0,v.jsx)(`h2`,{className:`font-serif text-2xl mb-3`,children:e(`salmos.comingSoon.title`)}),(0,v.jsx)(`p`,{className:`text-muted-foreground`,children:e(`salmos.comingSoon.text`)})]})]})}export{L as component};