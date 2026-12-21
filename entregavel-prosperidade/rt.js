/* Ponte do entregável: substitui as funções de servidor do app original (Lovable)
   por chamadas ao Supabase próprio. Carregado antes do app. */
(function () {
  var SB = "https://gqfwqvufhrvfitsovfqx.supabase.co";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdxZndxdnVmaHJ2Zml0c292ZnF4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ3MDkyMzcsImV4cCI6MjExMDI4NTIzN30.PjbkOj0soaqx6zj9tqvf0uTarwKIcrFH1x95LdKgOgg";
  var STORE = "sb-gqfwqvufhrvfitsovfqx-auth-token";

  function lang() { var l = ""; try { l = localStorage.getItem("ritual_lang") || ""; } catch (e) {} return ["es", "en", "fr", "pt"].indexOf(l) >= 0 ? l : "es"; }
  function token() {
    try { var s = JSON.parse(localStorage.getItem(STORE) || "null"); return (s && (s.access_token || (s.currentSession && s.currentSession.access_token))) || null; } catch (e) { return null; }
  }
  function hoje() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  async function rpc(fn, args) {
    var t = token();
    var r = await fetch(SB + "/rest/v1/rpc/" + fn, {
      method: "POST",
      headers: { apikey: KEY, Authorization: "Bearer " + (t || KEY), "Content-Type": "application/json" },
      body: JSON.stringify(args || {}),
    });
    var txt = await r.text(); var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (!r.ok) throw new Error((j && (j.message || j.hint)) || "Error");
    return j;
  }

  /* Oração do dia (no original vinha do servidor; mesma lista do app, mesma oração de hoje) */
  var FIRST = {
    es: { title: "Oración de la mañana", theme: "gratitud", text: "Gracias, Señor, por este nuevo día. Gracias por la vida, por la salud y por cada bendición, visible e invisible, que llega a mi camino. Abre mi corazón a la gratitud, para que pueda ver con claridad todo el bien que ya está presente en mi vida." },
    en: { title: "Morning prayer", theme: "gratitude", text: "Thank you, Lord, for this new day. Thank you for life, for health, and for every blessing, visible and invisible, that comes my way. Open my heart to gratitude, so I can clearly see all the good already present in my life." },
    fr: { title: "Prière du matin", theme: "gratitude", text: "Merci, Seigneur, pour ce jour nouveau. Merci pour la vie, pour la santé, et pour chaque bénédiction, visible et invisible, qui vient à moi. Ouvre mon cœur à la gratitude, afin que je puisse voir clairement tout le bien déjà présent dans ma vie." },
    pt: { title: "Oração da manhã", theme: "gratidão", text: "Obrigado(a), Senhor, por este novo dia. Obrigado(a) pela vida, pela saúde e por cada bênção, visível e invisível, que chega ao meu caminho. Abre meu coração à gratidão, para que eu possa ver com clareza todo o bem que já está presente na minha vida." },
  };
  var THEME = { es: "oración", en: "prayer", fr: "prière", pt: "oração" };
  async function oracaoDoDia() {
    var l = lang(), lista = [FIRST[l]];
    try {
      var m = await import("/assets/content-BdDYQQ6N.js");
      var c = m.t(l);
      (c.dailyPrayers || []).forEach(function (p) { lista.push({ title: p.title, theme: THEME[l], text: p.text }); });
    } catch (e) {}
    var base = Date.UTC(2026, 11, 21), d = new Date();
    var dias = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - base) / 864e5);
    var i = ((dias % lista.length) + lista.length) % lista.length;
    var x = lista[i];
    return { title: x.title, theme: x.theme, text: x.text, dayIndex: i };
  }

  var FNS = {
    // login: só e-mail de compra
    "0941bc94d8f3c8ffbd7358115b7f1ef5f5bb95beeb1a8360103735568a62c862": async function (d) {
      var r = await fetch(SB + "/functions/v1/prosperidade-login", {
        method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email: d.email, lang: lang() }),
      });
      return await r.json();
    },
    "78a3f0b657cedb7811d1c5b0a137499ac1cc1225e1421b1666eaefcfeea1640d": function (d) { return rpc("prosp_prayer_get", { p_lang: d.lang || lang() }); },
    "18397212ff9375e3600219b95a8de06cab94c659ed2134276cacb56cafe002eb": function (d) { return rpc("prosp_prayer_save", { p_name: d.name, p_lang: d.lang || lang() }); },
    "699476bd9cbd7460c4c419c32923f1886c73ebbda5fcbf7747e2fd27554795a2": async function () { return null; },
    "85b9c57e4c3bdeb0a5c1cc11c9515b9439bb9fd50bf676882504c2be4863129e": function () { return rpc("prosp_ritual_status", { p_today: hoje() }); },
    "759b4fbcfa3b0f385ed6baa8313b0e27a862efd12b08b1b2396185b6023a5f32": function () { return rpc("prosp_ritual_checkin", { p_today: hoje() }); },
    "f2e4276c0b361922691ae9b1dc0e7fd1ddd645d1985fe94a1be3b573a5cae3dc": function () { return oracaoDoDia(); },
    "c8c7ab86445ad88a369a511b11b2fb29f9f09f3d7f3742892f562848266d3a80": function () { return rpc("prosp_my_commitments", {}); },
    "790be57578f79d609d43e9e5a94ce16cea5f2e940107cd04d0cd3af61cb74158": function (d) { return rpc("prosp_commit", { p_request: d.requestId }); },
    "7f9ec9b13fa092d20a75cdd1d57995484ac90defa019a1d09641e555af55805a": function (d) { return rpc("prosp_uncommit", { p_request: d.requestId }); },
    "5deb42ab587f67d706360dbdaab56392aacb6d082cdcdf0c3522f8f11a905505": function (d) { return rpc("prosp_committers", { p_request: d.requestId }); },
  };
  window.__SF = function (id) {
    var f = FNS[id];
    var call = async function (opts) {
      if (!f) throw new Error("Función no disponible");
      return await f((opts && opts.data) || {});
    };
    call.url = "/_serverFn/" + id; call.method = "POST";
    return call;
  };

  /* Oração da Prosperidade com o nome: mesmo texto do original, falado pela voz do aparelho */
  var ORACAO = {
    es: "Hola {n}, antes de comenzar este día, tómate un instante para respirar profundamente.|Este momento es para ti: un momento de silencio, de fe, de gratitud y de retorno a lo esencial.|Señor, hoy te presento la vida de {n}.|Tú conoces su corazón, sus pensamientos, sus inquietudes, sus esfuerzos silenciosos y las batallas que a veces lleva sin mostrar.|Hoy, que {n} no camine en el miedo, sino en la paz; que no sea guiado por la carencia, sino por la confianza;|que no mire solo lo que le falta, sino también lo que ya está vivo, precioso y bendecido en su vida.|Señor, abre su corazón a la gratitud.|Ayuda a {n} a reconocer las pequeñas bendiciones de este día:|un aliento, una posibilidad, una palabra, una protección, una presencia, una idea, una puerta que se abre con suavidad.|Que su espíritu sea liberado de la comparación, que su corazón sea liberado de la inquietud excesiva,|que sus decisiones sean iluminadas por la sabiduría, la paciencia y la responsabilidad.|Hoy, {n} elige depositar en tus manos aquello que no puede controlar.|Deposita sus miedos, deposita sus tensiones, deposita sus pensamientos de carencia, deposita el peso del pasado.|Y en ese silencio, recibe la paz para hacer su parte.|Señor, dale a {n} la claridad para reconocer lo importante.|Dale la fuerza para realizar una acción simple y justa hoy.|Dale la sabiduría para no actuar con prisa.|Que la abundancia comience en su vida por la paz, que la abundancia comience por el orden interior,|que la abundancia comience por la gratitud, que la abundancia comience por una fe simple, sincera y responsable.|Hoy, {n} no busca forzar la vida: elige avanzar con confianza, un paso tras otro.|Que sus palabras traigan paz, que sus decisiones sean guiadas por la luz,|que su hogar reciba más dulzura, que su corazón permanezca abierto a lo que es bueno, justo y verdadero.|Señor, bendice este día, bendice los pensamientos de {n},|bendice sus decisiones, bendice su trabajo, bendice a su familia, bendice su camino.|Que {n} recuerde hoy que no camina sin tu compañía, que puede volver a comenzar, que puede respirar, que puede elegir la paz.|Señor, guía a {n} hoy, acompaña sus pasos, calma su corazón, ilumina su espíritu,|y ayúdale a vivir este día con fe, responsabilidad y confianza.|Amén.",
    en: "Hello {n}, before you begin this day, take a moment to breathe deeply.|This moment is for you: a moment of silence, of faith, of gratitude and of returning to what matters most.|Lord, today I bring before you the life of {n}.|You know their heart, their thoughts, their worries, their silent efforts and the battles they sometimes carry without showing.|Today, may {n} not walk in fear, but in peace; may they not be guided by lack, but by trust;|may they not look only at what is missing, but also at what is already alive, precious and blessed in their life.|Lord, open their heart to gratitude.|Help {n} recognize the small blessings of this day:|a breath, a possibility, a word, a protection, a presence, an idea, a door that gently opens.|May their spirit be freed from comparison, may their heart be freed from excessive worry,|may their decisions be enlightened by wisdom, patience and responsibility.|Today, {n} chooses to place in your hands what they cannot control.|They lay down their fears, their tensions, their thoughts of lack, the weight of the past.|And in that silence, they receive the peace to do their part.|Lord, give {n} the clarity to recognize what is important.|Give them the strength to take one simple and right action today.|Give them the wisdom not to act in haste.|May abundance begin in their life through peace, may abundance begin through inner order,|may abundance begin through gratitude, may abundance begin through a simple, sincere and responsible faith.|Today, {n} does not try to force life: they choose to move forward with trust, one step at a time.|May their words bring peace, may their decisions be guided by the light,|may their home receive more gentleness, may their heart remain open to what is good, right and true.|Lord, bless this day, bless the thoughts of {n},|bless their decisions, bless their work, bless their family, bless their path.|May {n} remember today that they do not walk without you, that they can begin again, that they can breathe, that they can choose peace.|Lord, guide {n} today, walk with their steps, calm their heart, enlighten their spirit,|and help them live this day with faith, responsibility and trust.|Amen.",
    fr: "Bonjour {n}, avant de commencer cette journée, prends un instant pour respirer profondément.|Ce moment est pour toi : un moment de silence, de foi, de gratitude et de retour à l'essentiel.|Seigneur, aujourd'hui je te présente la vie de {n}.|Tu connais son cœur, ses pensées, ses inquiétudes, ses efforts silencieux et les combats qu'il porte parfois sans les montrer.|Aujourd'hui, que {n} ne marche pas dans la peur, mais dans la paix ; qu'il ne soit pas guidé par le manque, mais par la confiance ;|qu'il ne regarde pas seulement ce qui lui manque, mais aussi ce qui est déjà vivant, précieux et béni dans sa vie.|Seigneur, ouvre son cœur à la gratitude.|Aide {n} à reconnaître les petites bénédictions de ce jour :|un souffle, une possibilité, une parole, une protection, une présence, une idée, une porte qui s'ouvre avec douceur.|Que son esprit soit libéré de la comparaison, que son cœur soit libéré de l'inquiétude excessive,|que ses décisions soient éclairées par la sagesse, la patience et la responsabilité.|Aujourd'hui, {n} choisit de déposer entre tes mains ce qu'il ne peut pas contrôler.|Il dépose ses peurs, ses tensions, ses pensées de manque, le poids du passé.|Et dans ce silence, il reçoit la paix pour faire sa part.|Seigneur, donne à {n} la clarté pour reconnaître l'essentiel.|Donne-lui la force d'accomplir une action simple et juste aujourd'hui.|Donne-lui la sagesse de ne pas agir dans la précipitation.|Que l'abondance commence dans sa vie par la paix, que l'abondance commence par l'ordre intérieur,|que l'abondance commence par la gratitude, que l'abondance commence par une foi simple, sincère et responsable.|Aujourd'hui, {n} ne cherche pas à forcer la vie : il choisit d'avancer avec confiance, un pas après l'autre.|Que ses paroles apportent la paix, que ses décisions soient guidées par la lumière,|que son foyer reçoive plus de douceur, que son cœur reste ouvert à ce qui est bon, juste et vrai.|Seigneur, bénis cette journée, bénis les pensées de {n},|bénis ses décisions, bénis son travail, bénis sa famille, bénis son chemin.|Que {n} se souvienne aujourd'hui qu'il ne marche pas sans toi, qu'il peut recommencer, qu'il peut respirer, qu'il peut choisir la paix.|Seigneur, guide {n} aujourd'hui, accompagne ses pas, apaise son cœur, éclaire son esprit,|et aide-le à vivre cette journée avec foi, responsabilité et confiance.|Amen.",
    pt: "Olá {n}, antes de começar este dia, tire um instante para respirar profundamente.|Este momento é para você: um momento de silêncio, de fé, de gratidão e de retorno ao essencial.|Senhor, hoje te apresento a vida de {n}.|Tu conheces seu coração, seus pensamentos, suas inquietações, seus esforços silenciosos e as batalhas que às vezes carrega sem mostrar.|Hoje, que {n} não caminhe no medo, mas na paz; que não seja guiado pela falta, mas pela confiança;|que não olhe só o que lhe falta, mas também o que já está vivo, precioso e abençoado em sua vida.|Senhor, abre seu coração à gratidão.|Ajuda {n} a reconhecer as pequenas bênçãos deste dia:|um fôlego, uma possibilidade, uma palavra, uma proteção, uma presença, uma ideia, uma porta que se abre com suavidade.|Que seu espírito seja libertado da comparação, que seu coração seja libertado da inquietação excessiva,|que suas decisões sejam iluminadas pela sabedoria, pela paciência e pela responsabilidade.|Hoje, {n} escolhe depositar em tuas mãos aquilo que não pode controlar.|Deposita seus medos, suas tensões, seus pensamentos de falta, o peso do passado.|E nesse silêncio, recebe a paz para fazer a sua parte.|Senhor, dá a {n} a clareza para reconhecer o que é importante.|Dá-lhe a força para realizar uma ação simples e justa hoje.|Dá-lhe a sabedoria para não agir com pressa.|Que a abundância comece em sua vida pela paz, que a abundância comece pela ordem interior,|que a abundância comece pela gratidão, que a abundância comece por uma fé simples, sincera e responsável.|Hoje, {n} não busca forçar a vida: escolhe avançar com confiança, um passo de cada vez.|Que suas palavras tragam paz, que suas decisões sejam guiadas pela luz,|que seu lar receba mais doçura, que seu coração permaneça aberto ao que é bom, justo e verdadeiro.|Senhor, abençoa este dia, abençoa os pensamentos de {n},|abençoa suas decisões, abençoa seu trabalho, abençoa sua família, abençoa seu caminho.|Que {n} se lembre hoje de que não caminha sem a tua companhia, que pode recomeçar, que pode respirar, que pode escolher a paz.|Senhor, guia {n} hoje, acompanha seus passos, acalma seu coração, ilumina seu espírito,|e ajuda-o a viver este dia com fé, responsabilidade e confiança.|Amém.",
  };
  var LOCALE = { es: "es", en: "en", fr: "fr", pt: "pt" };

  function TTSAudio(src) {
    var p = String(src).split(":"); // tts:lang:nome
    this._lang = p[1] || "es"; this._name = decodeURIComponent(p.slice(2).join(":") || "");
    this._frases = (ORACAO[this._lang] || ORACAO.es).split("|").map(function (s) { return s.split("{n}").join(this._name); }, this);
    this._i = 0; this._vol = 1; this._playing = false; this.onended = null; this.preload = "auto"; this.loop = false;
  }
  TTSAudio.prototype._voz = function () {
    var vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [], l = LOCALE[this._lang];
    var cand = vs.filter(function (v) { return (v.lang || "").toLowerCase().indexOf(l) === 0; });
    var pref = cand.filter(function (v) { return /google|natural|neural|premium|enhanced|paulina|monica|mónica|jorge|luciana|felipe|amelie|thomas|samantha/i.test(v.name); });
    return pref[0] || cand[0] || null;
  };
  TTSAudio.prototype._falar = function () {
    var self = this;
    if (this._i >= this._frases.length) { this._playing = false; this._i = 0; if (self.onended) self.onended(); return; }
    var u = new SpeechSynthesisUtterance(this._frases[this._i]);
    var v = this._voz(); if (v) u.voice = v; u.lang = (v && v.lang) || LOCALE[this._lang];
    u.rate = 0.88; u.pitch = 1; u.volume = this._vol;
    u.onend = function () { if (!self._playing) return; self._i++; setTimeout(function () { self._falar(); }, 380); };
    u.onerror = function () { if (!self._playing) return; self._i++; self._falar(); };
    speechSynthesis.speak(u);
  };
  TTSAudio.prototype.play = function () {
    var self = this;
    if (!window.speechSynthesis) return Promise.reject(new Error("tts"));
    if (this._playing && speechSynthesis.paused) { speechSynthesis.resume(); return Promise.resolve(); }
    if (this._playing) return Promise.resolve();
    this._playing = true; speechSynthesis.cancel();
    // voz pode demorar a carregar no primeiro uso
    if (!speechSynthesis.getVoices().length) { speechSynthesis.onvoiceschanged = function () { speechSynthesis.onvoiceschanged = null; }; }
    setTimeout(function () { self._falar(); }, 60);
    return Promise.resolve();
  };
  TTSAudio.prototype.pause = function () { if (window.speechSynthesis && this._playing) speechSynthesis.pause(); };
  Object.defineProperty(TTSAudio.prototype, "currentTime", {
    get: function () { return this._i; },
    set: function (v) { if (v === 0) { this._playing = false; this._i = 0; if (window.speechSynthesis) speechSynthesis.cancel(); } },
  });
  Object.defineProperty(TTSAudio.prototype, "volume", {
    get: function () { return this._vol; },
    set: function (v) { this._vol = v; },
  });
  window.__TTSAudio = TTSAudio;
  window.__mkAudio = function (src) { return String(src).indexOf("tts:") === 0 ? new TTSAudio(src) : new Audio(src); };
  if (window.speechSynthesis) { try { speechSynthesis.getVoices(); } catch (e) {} }
})();
