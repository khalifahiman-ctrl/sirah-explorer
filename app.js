var Backend = (function () {
var DB = null, memo = {}, COLUMNS = {"Chapters":"chapter_id chapter_number title_ar title_bm description sequence_order theme_ids source_id verification_status","Summaries":"chapter_id summary_type content_bm key_points verification_status","Events":"event_id title_bm title_ar date_hijri date_gregorian date_system date_precision sort_from sort_to date_note date_variants era category location short_summary background full_summary outcome significance chapter_id other_chapter_ids sequence_order source_id verification_status","Characters":"character_id primary_name name_ar alternative_names titles gender character_category birth_date death_date age_at_death age_max age_confidence first_mentioned_sequence first_mention_source_id first_involvement_event_id lineage biography contribution source_id verification_status","Event_Participants":"event_id character_id role contribution","Relationships":"character_id_1 character_id_2 relationship_type relationship_basis certainty notes","Stories":"story_id story_type title_bm character_id event_id quote content_bm key_moments lessons source_differences chapter_ids event_ids character_ids sequence_order source_id other_source_ids verification_status","Sources":"source_id record_id book_title edition_language publisher edition_year chapter_reference page_reference web_reference source_notes","Categories":"category_id category_group code label_bm sort_order","Settings":"key value is_public"};
// DIJANA oleh tools/images.mjs. Jangan edit di sini.
var ILLUSTRATIONS = [
 {
  "key": "peta-tanah-arab",
  "chapter_id": "CH001",
  "event_id": "",
  "title": "Semenanjung Arab",
  "caption": "Semenanjung Arab, dikelilingi laut dan padang pasir."
 },
 {
  "key": "zamzam",
  "chapter_id": "CH001",
  "event_id": "EV001",
  "title": "Lembah Makkah dan Zamzam",
  "caption": "Lembah gersang tempat Zamzam terpancar."
 },
 {
  "key": "bina-kaabah",
  "chapter_id": "CH001",
  "event_id": "EV002",
  "title": "Pembinaan Kaabah",
  "caption": "Kaabah pada peringkat awal pembinaannya."
 },
 {
  "key": "empangan-marib",
  "chapter_id": "CH002",
  "event_id": "",
  "title": "Empangan Ma'rib",
  "caption": "Empangan purba yang menyuburkan Yaman."
 },
 {
  "key": "berhala-kaabah",
  "chapter_id": "CH003",
  "event_id": "EV008",
  "title": "Berhala di sekeliling Kaabah",
  "caption": "Kira-kira 360 berhala di sekeliling Kaabah, dan Hubal di dalamnya."
 },
 {
  "key": "pasar-ukaz",
  "chapter_id": "CH004",
  "event_id": "",
  "title": "Pasar Ukaz",
  "caption": "Pasar bermusim pada bulan-bulan haram."
 },
 {
  "key": "gali-zamzam",
  "chapter_id": "CH005",
  "event_id": "EV009",
  "title": "Zamzam digali semula",
  "caption": "Harta lama ditemui ketika Zamzam digali semula."
 },
 {
  "key": "tentera-gajah",
  "chapter_id": "CH005",
  "event_id": "EV011",
  "title": "Peristiwa Gajah",
  "caption": "Gajah enggan bergerak ke arah Kaabah."
 },
 {
  "key": "rumah-kelahiran",
  "chapter_id": "CH006",
  "event_id": "EV013",
  "title": "Makkah pada tahun kelahiran Nabi ﷺ",
  "caption": "Perkampungan Bani Hashim pada waktu fajar."
 },
 {
  "key": "bani-saad",
  "chapter_id": "CH006",
  "event_id": "EV014",
  "title": "Perkampungan Bani Sa'd",
  "caption": "Kawasan pedalaman tempat Nabi ﷺ dibesarkan ketika kecil."
 },
 {
  "key": "busra",
  "chapter_id": "CH006",
  "event_id": "EV018",
  "title": "Busra dan biara rahib",
  "caption": "Bandar Busra di laluan dagang Syam."
 },
 {
  "key": "hajar-aswad",
  "chapter_id": "CH006",
  "event_id": "EV023",
  "title": "Penyelesaian Hajar Aswad",
  "caption": "Hajar Aswad di atas kain yang boleh diangkat bersama."
 },
 {
  "key": "gua-hira",
  "chapter_id": "CH007",
  "event_id": "EV024",
  "title": "Gua Hira'",
  "caption": "Gua kecil di puncak bukit berhampiran Makkah."
 },
 {
  "key": "makkah-dakwah",
  "chapter_id": "CH009",
  "event_id": "",
  "title": "Lorong Makkah",
  "caption": "Dakwah bermula secara rahsia di dalam rumah."
 },
 {
  "key": "bukit-safa",
  "chapter_id": "CH010",
  "event_id": "EV028",
  "title": "Bukit Safa",
  "caption": "Bukit tempat Quraisy diseru secara terbuka."
 },
 {
  "key": "hijrah-habsyah",
  "chapter_id": "CH010",
  "event_id": "EV032",
  "title": "Pelayaran ke Habsyah",
  "caption": "Dua kapal dagang membawa perantau menyeberangi laut."
 },
 {
  "key": "syib-abi-talib",
  "chapter_id": "CH011",
  "event_id": "EV040",
  "title": "Lembah pemulauan",
  "caption": "Lembah tempat Bani Hashim dipulaukan."
 },
 {
  "key": "piagam-anai-anai",
  "chapter_id": "CH011",
  "event_id": "EV041",
  "title": "Piagam dimakan anai-anai",
  "caption": "Piagam pemulauan yang telah rosak."
 },
 {
  "key": "kebun-taif",
  "chapter_id": "CH015",
  "event_id": "EV048",
  "title": "Kebun anggur di Taif",
  "caption": "Kebun tempat Nabi ﷺ berlindung selepas diusir."
 },
 {
  "key": "malam-isra",
  "chapter_id": "CH017",
  "event_id": "EV056",
  "title": "Malam Isra'",
  "caption": "Laluan malam dari Makkah ke Baitulmaqdis."
 },
 {
  "key": "aqabah",
  "chapter_id": "CH019",
  "event_id": "EV059",
  "title": "Lembah Aqabah",
  "caption": "Lembah di Mina tempat bai'ah dibuat secara rahsia."
 },
 {
  "key": "dar-al-nadwah",
  "chapter_id": "CH021",
  "event_id": "EV061",
  "title": "Dar al-Nadwah",
  "caption": "Dewan mesyuarat Quraisy."
 },
 {
  "key": "gua-thaur",
  "chapter_id": "CH022",
  "event_id": "EV063",
  "title": "Gua Thaur",
  "caption": "Tempat berlindung semasa hijrah."
 },
 {
  "key": "laluan-hijrah",
  "chapter_id": "CH022",
  "event_id": "EV064",
  "title": "Laluan hijrah",
  "caption": "Laluan pantai yang jarang digunakan ke Madinah."
 },
 {
  "key": "yathrib",
  "chapter_id": "CH024",
  "event_id": "",
  "title": "Yathrib",
  "caption": "Oasis kurma yang menjadi Madinah."
 },
 {
  "key": "masjid-nabawi",
  "chapter_id": "CH025",
  "event_id": "EV068",
  "title": "Masjid Nabi ﷺ yang asal",
  "caption": "Binaan asal daripada bata lumpur, batang dan pelepah kurma."
 },
 {
  "key": "telaga-badar",
  "chapter_id": "CH029",
  "event_id": "EV083",
  "title": "Telaga-telaga Badar",
  "caption": "Lembah Badar sebelum pertempuran."
 },
 {
  "key": "bukit-uhud",
  "chapter_id": "CH031",
  "event_id": "EV095",
  "title": "Gunung Uhud dan bukit pemanah",
  "caption": "Bukit kecil yang menentukan arah pertempuran."
 },
 {
  "key": "parit-khandaq",
  "chapter_id": "CH033",
  "event_id": "EV105",
  "title": "Parit Khandaq",
  "caption": "Parit yang digali untuk mempertahankan Madinah."
 },
 {
  "key": "pokok-hudaibiyah",
  "chapter_id": "CH038",
  "event_id": "EV122",
  "title": "Pokok di Hudaibiyah",
  "caption": "Tempat Bai'ah al-Ridwan dan perjanjian damai."
 },
 {
  "key": "surat-raja",
  "chapter_id": "CH040",
  "event_id": "EV126",
  "title": "Surat kepada para raja",
  "caption": "Surat diplomatik yang dimeterai dengan cincin perak."
 },
 {
  "key": "kubu-khaibar",
  "chapter_id": "CH042",
  "event_id": "EV130",
  "title": "Kubu Khaibar",
  "caption": "Kubu-kubu di oasis Khaibar."
 },
 {
  "key": "mutah",
  "chapter_id": "CH045",
  "event_id": "EV144",
  "title": "Dataran Mu'tah",
  "caption": "Sempadan Syam tempat berlakunya Perang Mu'tah."
 },
 {
  "key": "unggun-fath",
  "chapter_id": "CH046",
  "event_id": "EV150",
  "title": "Unggun api di Marr al-Zahran",
  "caption": "Ribuan unggun api pada malam sebelum masuk ke Makkah."
 },
 {
  "key": "kaabah-bersih",
  "chapter_id": "CH046",
  "event_id": "EV151",
  "title": "Kaabah dibersihkan",
  "caption": "Berhala di sekeliling Kaabah tumbang dan dikeluarkan."
 },
 {
  "key": "lembah-hunain",
  "chapter_id": "CH048",
  "event_id": "EV154",
  "title": "Lembah Hunain",
  "caption": "Lembah sempit tempat serangan hendap."
 },
 {
  "key": "jalan-tabuk",
  "chapter_id": "CH050",
  "event_id": "EV163",
  "title": "Perjalanan ke Tabuk",
  "caption": "Perjalanan jauh ketika musim panas."
 },
 {
  "key": "delegasi",
  "chapter_id": "CH053",
  "event_id": "",
  "title": "Ketibaan delegasi",
  "caption": "Kabilah datang ke Madinah dari seluruh Tanah Arab."
 },
 {
  "key": "arafah",
  "chapter_id": "CH055",
  "event_id": "EV181",
  "title": "Arafah",
  "caption": "Dataran Arafah semasa Haji Wada'."
 },
 {
  "key": "bilik-aisyah",
  "chapter_id": "CH057",
  "event_id": "EV184",
  "title": "Bilik di sisi masjid",
  "caption": "Rumah kecil tempat Nabi ﷺ wafat."
 },
 {
  "key": "dalam-rumah",
  "chapter_id": "CH058",
  "event_id": "",
  "title": "Kehidupan yang sederhana",
  "caption": "Peralatan ringkas dalam rumah tangga Nabi ﷺ."
 },
 {
  "key": "peta-tahap-dakwah",
  "chapter_id": "CH008",
  "event_id": "",
  "title": "Peringkat dakwah",
  "caption": "Dakwah bermula di Makkah, kemudian berkembang dari Madinah."
 },
 {
  "key": "rumah-abu-talib",
  "chapter_id": "CH012",
  "event_id": "EV042",
  "title": "Rumah Abu Talib",
  "caption": "Pemimpin Quraisy datang berunding buat kali terakhir."
 },
 {
  "key": "tahun-dukacita",
  "chapter_id": "CH013",
  "event_id": "EV043",
  "title": "Tahun dukacita",
  "caption": "Makkah pada tahun Nabi ﷺ kehilangan dua orang yang rapat."
 },
 {
  "key": "padang-pasir-panas",
  "chapter_id": "CH014",
  "event_id": "",
  "title": "Kesabaran di Makkah",
  "caption": "Padang pasir panas tempat orang beriman diseksa."
 },
 {
  "key": "khemah-kabilah",
  "chapter_id": "CH016",
  "event_id": "EV051",
  "title": "Khemah kabilah musim haji",
  "caption": "Kabilah yang datang ke Makkah pada musim haji."
 },
 {
  "key": "kebun-yathrib",
  "chapter_id": "CH018",
  "event_id": "EV058",
  "title": "Kebun di Yathrib",
  "caption": "Kebun tempat penduduk Yathrib mendengar ajaran Islam."
 },
 {
  "key": "hijrah-sahabat",
  "chapter_id": "CH020",
  "event_id": "EV060",
  "title": "Perjalanan ke Madinah",
  "caption": "Keluarga Muslim meninggalkan Makkah sedikit demi sedikit."
 },
 {
  "key": "madinah-awal",
  "chapter_id": "CH023",
  "event_id": "",
  "title": "Madinah pada awal hijrah",
  "caption": "Pasar, kebun dan rumah di Madinah."
 },
 {
  "key": "perjanjian-madinah",
  "chapter_id": "CH026",
  "event_id": "EV071",
  "title": "Perjanjian Madinah",
  "caption": "Perjanjian yang menjamin keamanan penduduk Madinah."
 },
 {
  "key": "pengawal-madinah",
  "chapter_id": "CH027",
  "event_id": "EV072",
  "title": "Berjaga pada waktu malam",
  "caption": "Madinah dikawal kerana ancaman Quraisy."
 },
 {
  "key": "kafilah-pantai",
  "chapter_id": "CH028",
  "event_id": "EV074",
  "title": "Laluan kafilah di pantai",
  "caption": "Kafilah Quraisy melalui jalan pantai ke Syam."
 },
 {
  "key": "kubu-qainuqa",
  "chapter_id": "CH030",
  "event_id": "EV089",
  "title": "Perkampungan tukang emas",
  "caption": "Kubu dan pasar Bani Qainuqa' di Madinah."
 },
 {
  "key": "telaga-maunah",
  "chapter_id": "CH032",
  "event_id": "EV100",
  "title": "Bi'r Ma'unah",
  "caption": "Kawasan telaga tempat para pendakwah dikhianati."
 },
 {
  "key": "kubu-quraizah",
  "chapter_id": "CH034",
  "event_id": "EV106",
  "title": "Kubu Bani Quraizah",
  "caption": "Kubu di selatan Madinah yang dikepung 25 malam."
 },
 {
  "key": "tiang-masjid",
  "chapter_id": "CH035",
  "event_id": "EV109",
  "title": "Tiang masjid",
  "caption": "Tempat Thumamah ditahan dan dilayan dengan baik."
 },
 {
  "key": "telaga-muraisi",
  "chapter_id": "CH036",
  "event_id": "EV114",
  "title": "Telaga al-Muraisi'",
  "caption": "Sumber air berhampiran Qudaid."
 },
 {
  "key": "dumat-jandal",
  "chapter_id": "CH037",
  "event_id": "EV118",
  "title": "Dumat al-Jandal",
  "caption": "Kota batu di utara, tempat Bani Kalb memeluk Islam."
 },
 {
  "key": "jalan-damai",
  "chapter_id": "CH039",
  "event_id": "",
  "title": "Fasa baharu",
  "caption": "Laluan antara Madinah dan Makkah menjadi aman selepas perjanjian."
 },
 {
  "key": "padang-ghabah",
  "chapter_id": "CH041",
  "event_id": "EV129",
  "title": "Padang ragut al-Ghabah",
  "caption": "Kawasan ragut unta di utara Madinah."
 },
 {
  "key": "dhat-riqa",
  "chapter_id": "CH043",
  "event_id": "EV138",
  "title": "Perjalanan Dhat al-Riqa'",
  "caption": "Perjalanan sukar sehingga kaki dibalut dengan kain."
 },
 {
  "key": "umrah-qada",
  "chapter_id": "CH044",
  "event_id": "EV141",
  "title": "Umrah al-Qada'",
  "caption": "Kaum Muslimin memasuki Makkah dengan aman selepas setahun."
 },
 {
  "key": "makkah-selepas-fath",
  "chapter_id": "CH047",
  "event_id": "",
  "title": "Makkah selepas pembukaan",
  "caption": "Kota Makkah yang aman, tanpa berhala."
 },
 {
  "key": "kutipan-zakat",
  "chapter_id": "CH049",
  "event_id": "EV158",
  "title": "Penghantaran pemungut zakat",
  "caption": "Wakil dihantar kepada kabilah untuk mengumpulkan zakat."
 },
 {
  "key": "haji-9h",
  "chapter_id": "CH051",
  "event_id": "EV169",
  "title": "Haji tahun kesembilan",
  "caption": "Jemaah haji di Mina ketika hukum perjanjian diumumkan."
 },
 {
  "key": "senjata-disimpan",
  "chapter_id": "CH052",
  "event_id": "",
  "title": "Senjata disimpan",
  "caption": "Peperangan dikawal oleh akhlak dan had yang jelas."
 },
 {
  "key": "cahaya-tanah-arab",
  "chapter_id": "CH054",
  "event_id": "",
  "title": "Kesan dakwah",
  "caption": "Kampung dan kabilah di seluruh Tanah Arab bersatu dalam keamanan."
 },
 {
  "key": "khemah-jurf",
  "chapter_id": "CH056",
  "event_id": "EV182",
  "title": "Perkhemahan al-Jurf",
  "caption": "Tentera Usamah berkhemah di luar Madinah."
 },
 {
  "key": "susu-dan-kurma",
  "chapter_id": "CH059",
  "event_id": "",
  "title": "Akhlak dan kesederhanaan",
  "caption": "Memberi makan dan memuliakan tetamu."
 }
];

/**
 * PROJEK AWAM (baca sahaja).
 * Fungsi tanpa "_" di hujung nama boleh dipanggil oleh sesiapa melalui google.script.run.
 * Tambah "_" pada semua fungsi dalaman. tests/public.test.mjs menguatkuasakan senarai ini.
 */


/** Data permulaan: bab, kategori, tetapan awam dan jumlah rekod. */
function getBootstrap() {
  return respond_(function () {
    return cached_('bootstrap:' + ILLUSTRATIONS.map(function (i) { return i.key + i.event_id; }).join().length, function () {
      var t = tables_(['Chapters', 'Categories', 'Settings', 'Events', 'Characters', 'Stories']);
      var settings = {};
      t.Settings.forEach(function (r) { if (r.is_public === 'TRUE') settings[r.key] = r.value; });
      return {
        settings: settings,
        illustrations: ILLUSTRATIONS,
        categories: t.Categories.map(function (r) { return pick_(r, ['category_id', 'category_group', 'code', 'label_bm', 'sort_order']); }).sort(by_('sort_order')),
        chapters: t.Chapters.map(function (r) { return pick_(r, ['chapter_id', 'chapter_number', 'title_ar', 'title_bm', 'sequence_order']); }).sort(by_('sequence_order')),
        counts: { chapters: t.Chapters.length, events: t.Events.length, characters: t.Characters.length, stories: t.Stories.filter(function (s) { return s.story_type === 'companion'; }).length }
      };
    });
  });
}

/** Bungkus semua jawapan. Butiran ralat dalaman masuk log sahaja, tidak kepada pelawat. */
function respond_(fn) {
  try { return { ok: true, data: fn() }; }
  catch (e) {
    if (e && e.publicMessage) return { ok: false, message: e.publicMessage };
    console.error(e && e.stack || String(e));
    return { ok: false, message: 'Data tidak dapat dimuatkan sekarang. Sila cuba sebentar lagi.' };
  }
}

function by_(field) { return function (a, b) { return Number(a[field]) - Number(b[field]); }; }

function pick_(row, fields) {
  var o = {};
  fields.forEach(function (f) { o[f] = row[f] || ''; });
  return o;
}

var PAGE_SIZE = 25;

// ---------- Fungsi awam (baca sahaja) ----------

/** Carian global: bab, peristiwa, watak dan kisah. */
function search(query) {
  return respond_(function () {
    var q = text_(query, 80);
    if (!terms_(q).length) return { query: q, chapters: [], events: [], characters: [], stories: [] };
    function top(list) { var m = list.filter(matcher_(q)); return { total: m.length, items: m.slice(0, 10).map(strip_) }; }
    return { query: q, chapters: top(chapterIndex_()), events: top(eventIndex_()), characters: top(characterIndex_()), stories: top(storyIndex_()) };
  });
}


function getChapter(chapterId) {
  return respond_(function () {
    var id = id_(chapterId, 'CH');
    return cached_('ch:' + id, function () {
      var t = tables_(['Chapters', 'Summaries', 'Events', 'Characters', 'Event_Participants', 'Sources', 'Categories', 'Stories']);
      var chapter = find_(t.Chapters, 'chapter_id', id, 'Bab');
      var events = t.Events.filter(function (e) { return e.chapter_id === id || list_(e.other_chapter_ids).indexOf(id) >= 0; }).sort(by_('sequence_order'));
      var inEvents = {}, related = {};
      events.forEach(function (e) { inEvents[e.event_id] = true; });
      t.Event_Participants.forEach(function (p) { if (inEvents[p.event_id]) related[p.character_id] = true; });
      var chapterOf = chapterFinder_(t);
      t.Characters.forEach(function (c) { var f = chapterOf(c); if (f && f.chapter_id === id) related[c.character_id] = true; });
      return {
        chapter: pick_(chapter, ['chapter_id', 'chapter_number', 'title_ar', 'title_bm', 'description', 'verification_status']),
        themes: labels_(t.Categories, chapter.theme_ids),
        summaries: t.Summaries.filter(function (s) { return s.chapter_id === id; }).map(function (s) { return pick_(s, ['summary_type', 'content_bm', 'key_points', 'verification_status']); }),
        events: events.map(eventCard_),
        characters: t.Characters.filter(function (c) { return related[c.character_id]; }).sort(byName_).map(personCard_),
        stories: storyCards_(t, function (s) { return s.story_type === 'event' ? inEvents[s.event_id] : list_(s.chapter_ids).indexOf(id) >= 0; }),
        sources: sourcesFor_(t.Sources, chapter, id)
      };
    });
  });
}

/** Penapis: q, era, category, from, to (tahun Hijrah), order (date|book), page. */
function listEvents(params) {
  return respond_(function () {
    var p = params || {}, q = matcher_(text_(p.q, 80)), all = eventIndex_();
    var era = optionalId_(p.era, 'CT'), category = optionalId_(p.category, 'CT'), from = year_(p.from), to = year_(p.to);
    var items = all.filter(function (e) {
      if (era && e.era !== era || category && e.category !== category || !q(e)) return false;
      if (from === null && to === null) return true;
      if (e.year_from === null) return false;
      return (from === null || e.year_to >= from) && (to === null || e.year_from <= to);
    });
    if (p.order === 'book') items = items.slice().sort(by_('sequence_order'));
    var years = {};
    all.forEach(function (e) { if (e.year_from !== null) years[e.year_from] = true; });
    var out = page_(items, p.page);
    out.years = Object.keys(years).map(Number).sort(function (a, b) { return a - b; });
    return out;
  });
}

function getEvent(eventId) {
  return respond_(function () {
    var id = id_(eventId, 'EV');
    return cached_('ev:' + id, function () {
      var t = tables_(['Events', 'Chapters', 'Characters', 'Event_Participants', 'Sources', 'Categories', 'Stories']);
      var e = find_(t.Events, 'event_id', id, 'Peristiwa'), people = indexBy_(t.Characters, 'character_id');
      var chapters = [e.chapter_id].concat(list_(e.other_chapter_ids));
      var out = pick_(e, ['event_id', 'title_bm', 'title_ar', 'date_hijri', 'date_gregorian', 'date_system', 'date_precision', 'date_note', 'location', 'short_summary', 'background', 'full_summary', 'outcome', 'significance', 'verification_status']);
      try { out.date_variants = e.date_variants ? JSON.parse(e.date_variants) : []; } catch (x) { out.date_variants = []; }
      var order = eventIndex_().filter(function (x) { return x.year_from !== null; }).map(function (x) { return x.event_id; }), at = order.indexOf(id);
      var titles = indexBy_(t.Events, 'event_id');
      function neighbour(k) { var n = at < 0 ? null : titles[order[k]]; return n ? pick_(n, ['event_id', 'title_bm']) : null; }
      return {
        event: out,
        era: labels_(t.Categories, e.era)[0] || null,
        category: labels_(t.Categories, e.category)[0] || null,
        chapters: t.Chapters.filter(function (c) { return chapters.indexOf(c.chapter_id) >= 0; }).sort(by_('sequence_order')).map(function (c) { return pick_(c, ['chapter_id', 'chapter_number', 'title_bm']); }),
        participants: t.Event_Participants.filter(function (p) { return p.event_id === id && people[p.character_id]; }).map(function (p) {
          var c = personCard_(people[p.character_id]); c.role = p.role; c.contribution = p.contribution; return c;
        }),
        full_story: storyCards_(t, function (s) { return s.story_type === 'event' && s.event_id === id; })[0] || null,
        stories: storyCards_(t, function (s) { return s.story_type === 'companion' && list_(s.event_ids).indexOf(id) >= 0; }),
        previous: neighbour(at - 1), next: neighbour(at + 1),
        sources: sourcesFor_(t.Sources, e, id)
      };
    });
  });
}

/** Penapis: q, category, sort (lalai: paling banyak peristiwa), page. */
function listCharacters(params) {
  return respond_(function () {
    var p = params || {}, q = matcher_(text_(p.q, 80)), category = optionalId_(p.category, 'CT');
    var items = characterIndex_().filter(function (c) {
      return q(c) && (!category || c.categories.indexOf(category) >= 0);
    });
    var last = function (field, dir) {
      return function (a, b) {
        var x = a[field] === '' ? null : Number(a[field]), y = b[field] === '' ? null : Number(b[field]);
        if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1; // tidak diketahui sentiasa di hujung
        return dir * (x - y);
      };
    };
    var sorts = {
      name: null, name_desc: function (a, b) { return -byName_(a, b); }, age: last('age_at_death', 1), age_desc: last('age_at_death', -1),
      mention: last('first_mentioned_sequence', 1), events: last('event_count', -1)
    };
    var sort = Object.prototype.hasOwnProperty.call(sorts, p.sort) ? sorts[p.sort] : sorts.events;
    if (sort) items = items.slice().sort(sort); // indeks sudah tersusun ikut nama
    return page_(items, p.page);
  });
}

function getCharacter(characterId) {
  return respond_(function () {
    var id = id_(characterId, 'PR');
    return cached_('pr:' + id, function () {
      var t = tables_(['Characters', 'Chapters', 'Events', 'Event_Participants', 'Relationships', 'Sources', 'Categories', 'Stories']);
      var c = find_(t.Characters, 'character_id', id, 'Watak'), events = indexBy_(t.Events, 'event_id'), order = {};
      eventIndex_().forEach(function (e, i) { order[e.event_id] = i; });
      var first = events[c.first_involvement_event_id];
      return {
        character: pick_(c, ['character_id', 'primary_name', 'name_ar', 'alternative_names', 'titles', 'gender', 'birth_date', 'death_date', 'age_at_death', 'age_max', 'age_confidence', 'lineage', 'biography', 'contribution', 'verification_status']),
        categories: labels_(t.Categories, c.character_category),
        first_mention: chapterFinder_(t)(c),
        first_involvement: first ? eventCard_(first) : null,
        events: t.Event_Participants.filter(function (p) { return p.character_id === id && events[p.event_id]; })
          .sort(function (a, b) { return order[a.event_id] - order[b.event_id]; })
          .map(function (p) { var e = eventCard_(events[p.event_id]); e.role = p.role; e.contribution = p.contribution; return e; }),
        family: family_(t, id),
        story: storyCards_(t, function (s) { return s.story_type === 'companion' && s.character_id === id; })[0] || null,
        stories: storyCards_(t, function (s) { return s.character_id !== id && list_(s.character_ids).indexOf(id) >= 0; }),
        sources: sourcesFor_(t.Sources, c, id)
      };
    });
  });
}

/** Senarai kisah sahabat. Kisah penuh peristiwa dibuka daripada halaman peristiwa. Penapis: q, page. */
function listStories(params) {
  return respond_(function () {
    var p = params || {}, q = matcher_(text_(p.q, 80));
    return page_(storyIndex_().filter(function (s) { return s.story_type === 'companion' && q(s); }), p.page);
  });
}

function getStory(storyId) {
  return respond_(function () {
    var id = id_(storyId, 'ST');
    return cached_('st:' + id, function () {
      var t = tables_(['Stories', 'Characters', 'Events', 'Chapters', 'Sources']), s = find_(t.Stories, 'story_id', id, 'Kisah');
      function among(rows, key, ids) { ids = list_(ids); return rows.filter(function (r) { return ids.indexOf(r[key]) >= 0; }); }
      var out = pick_(s, ['story_id', 'story_type', 'title_bm', 'quote', 'content_bm', 'key_moments', 'lessons', 'source_differences', 'verification_status']);
      out.minutes = minutes_(s.content_bm);
      return {
        story: out,
        character: among(t.Characters, 'character_id', s.character_id).map(personCard_)[0] || null,
        event: among(t.Events, 'event_id', s.event_id).map(eventCard_)[0] || null,
        chapters: among(t.Chapters, 'chapter_id', s.chapter_ids).sort(by_('sequence_order')).map(function (c) { return pick_(c, ['chapter_id', 'chapter_number', 'title_bm']); }),
        events: among(t.Events, 'event_id', s.event_ids).sort(by_('sequence_order')).map(eventCard_),
        characters: among(t.Characters, 'character_id', s.character_ids).sort(byName_).map(personCard_),
        sources: [s.source_id].concat(list_(s.other_source_ids)).reduce(function (a, x) { return a.concat(sourcesFor_(t.Sources, { source_id: x }, id)); }, [])
      };
    });
  });
}

/** Leluhur, keturunan dan keluarga terdekat seorang watak untuk pokok salasilah. */
function getFamilyTree(characterId) {
  return respond_(function () {
    var id = id_(characterId, 'PR');
    return cached_('ft:' + id, function () {
      var t = tables_(['Characters', 'Relationships']), people = indexBy_(t.Characters, 'character_id');
      find_(t.Characters, 'character_id', id, 'Watak');
      var level = {}, up = {}, down = {}; level[id] = 0;
      t.Relationships.forEach(function (r) {
        if (!people[r.character_id_1] || !people[r.character_id_2]) return;
        if (r.relationship_type !== 'parent' && r.relationship_type !== 'adoptive_parent') return;
        (up[r.character_id_2] = up[r.character_id_2] || []).push(r.character_id_1);
        (down[r.character_id_1] = down[r.character_id_1] || []).push(r.character_id_2);
      });
      function walk(graph, step) {
        var queue = [id], seen = {}; seen[id] = true;
        while (queue.length) {
          var x = queue.shift();
          (graph[x] || []).forEach(function (y) { if (!seen[y]) { seen[y] = true; if (level[y] === undefined) level[y] = level[x] + step; queue.push(y); } });
        }
      }
      walk(up, -1); walk(down, 1);
      (up[id] || []).forEach(function (p) { (down[p] || []).forEach(function (s) { if (level[s] === undefined) level[s] = 0; }); });
      t.Relationships.forEach(function (r) { // keluarga terdekat yang bukan garis keturunan
        var other = r.character_id_1 === id ? r.character_id_2 : r.character_id_2 === id ? r.character_id_1 : null;
        if (!other || !people[other] || level[other] !== undefined) return;
        var first = r.character_id_1 === other;
        level[other] = { spouse: 0, sibling: 0, milk_sibling: 0, milk_parent: first ? -1 : 1, grandparent: first ? -2 : 2, uncle_aunt: first ? -1 : 1 }[r.relationship_type] || 0;
      });
      return {
        focus: id,
        people: Object.keys(level).map(function (k) { var c = personCard_(people[k]); c.level = level[k]; return c; }),
        edges: t.Relationships.filter(function (r) { return level[r.character_id_1] !== undefined && level[r.character_id_2] !== undefined; }).map(function (r) {
          return { from: r.character_id_1, to: r.character_id_2, type: r.relationship_type, basis: r.relationship_basis, certainty: r.certainty };
        }),
        family: family_(t, id)
      };
    });
  });
}

// ---------- Indeks untuk senarai dan carian ----------

function chapterIndex_() {
  return cached_('ix:ch', function () {
    return tables_(['Chapters']).Chapters.sort(by_('sequence_order')).map(function (c) {
      var o = pick_(c, ['chapter_id', 'chapter_number', 'title_bm', 'title_ar', 'description']);
      o._s = fold_([c.title_bm, c.title_ar, c.description].join(' ')); return o;
    });
  });
}

/** Tersusun ikut era, kemudian tarikh. Peristiwa tanpa tarikh berada di hujung, ikut susunan kitab. */
function eventIndex_() {
  return cached_('ix:ev', function () {
    var t = tables_(['Events', 'Categories']), rank = {};
    t.Categories.forEach(function (c) { rank[c.category_id] = Number(c.sort_order); });
    return t.Events.map(function (e) {
      var o = eventCard_(e);
      o.sequence_order = e.sequence_order; o.sort_from = e.sort_from;
      o.year_from = e.sort_from ? Math.floor(Number(e.sort_from) / 10000) : null;
      o.year_to = e.sort_from ? Math.floor(Number(e.sort_to || e.sort_from) / 10000) : null;
      o._s = fold_([e.title_bm, e.title_ar, e.short_summary, e.location].join(' ')); return o;
    }).sort(function (a, b) {
      if (!a.sort_from !== !b.sort_from) return a.sort_from ? -1 : 1;
      return (a.sort_from ? rank[a.era] - rank[b.era] || a.sort_from - b.sort_from : 0) || a.sequence_order - b.sequence_order;
    });
  });
}

function characterIndex_() {
  return cached_('ix:pr', function () {
    var t = tables_(['Characters', 'Event_Participants']), events = {};
    t.Event_Participants.forEach(function (p) { (events[p.character_id] = events[p.character_id] || {})[p.event_id] = true; });
    return t.Characters.map(function (c) {
      var o = personCard_(c);
      o.categories = list_(c.character_category); o.first_mentioned_sequence = c.first_mentioned_sequence;
      o.event_count = Object.keys(events[c.character_id] || {}).length;
      o._s = fold_([c.primary_name, c.name_ar, c.alternative_names, c.titles].join(' ')); return o;
    }).sort(byName_);
  });
}

/** Kisah sahabat ikut susunan kitab, kemudian kisah penuh peristiwa. Isi kisah turut dicari. */
function storyIndex_() {
  return cached_('ix:st', function () {
    var t = tables_(['Stories', 'Characters', 'Events']);
    return t.Stories.slice().sort(by_('sequence_order')).map(function (s) {
      var o = storyCard_(t, s);
      o._s = fold_([s.title_bm, o.about, s.quote, s.content_bm.replace(/\*\*/g, '')].join(' ')); return o;
    });
  });
}

// ---------- Pembantu ----------

function minutes_(text) { return Math.max(1, Math.round(String(text || '').split(/\s+/).length / 170)); }
function storyCard_(t, s) {
  var o = pick_(s, ['story_id', 'story_type', 'title_bm']), event = s.story_type === 'event';
  var about = (event ? t.Events : t.Characters).filter(function (r) { return event ? r.event_id === s.event_id : r.character_id === s.character_id; })[0];
  var first = s.content_bm.replace(/\*\*/g, '').split(/\n+/).filter(function (p) { return p && p.slice(0, 3) !== '## '; })[0] || '';
  o.about = about ? (event ? about.title_bm : about.primary_name) : '';
  o.teaser = first.length > 220 ? first.slice(0, 220).replace(/\s+\S*$/, '') + '…' : first;
  o.minutes = minutes_(s.content_bm);
  return o;
}
function storyCards_(t, wanted) { return t.Stories.filter(wanted).sort(by_('sequence_order')).map(function (s) { return storyCard_(t, s); }); }

function eventCard_(e) { return pick_(e, ['event_id', 'title_bm', 'title_ar', 'date_hijri', 'date_gregorian', 'date_precision', 'era', 'category', 'location', 'short_summary', 'verification_status']); }
function personCard_(c) { return pick_(c, ['character_id', 'primary_name', 'name_ar', 'titles', 'gender', 'age_at_death', 'age_max', 'age_confidence']); }

/** Senarai keluarga dari sudut pandang watak: siapa mereka kepada watak ini. */
function family_(t, id) {
  var people = indexBy_(t.Characters, 'character_id'), out = [], listed = {};
  var LABEL = { // [watak lain ialah pihak 1, watak lain ialah pihak 2] => [lelaki, perempuan, tidak diketahui]
    parent: [['Bapa', 'Ibu', 'Ibu atau bapa'], ['Anak lelaki', 'Anak perempuan', 'Anak']],
    spouse: [['Suami', 'Isteri', 'Pasangan'], ['Suami', 'Isteri', 'Pasangan']],
    sibling: [['Saudara lelaki', 'Saudara perempuan', 'Adik-beradik'], ['Saudara lelaki', 'Saudara perempuan', 'Adik-beradik']],
    grandparent: [['Datuk', 'Nenek', 'Datuk atau nenek'], ['Cucu lelaki', 'Cucu perempuan', 'Cucu']],
    uncle_aunt: [['Bapa saudara', 'Ibu saudara', 'Bapa atau ibu saudara'], ['Anak saudara lelaki', 'Anak saudara perempuan', 'Anak saudara']],
    milk_parent: [['Bapa susuan', 'Ibu susuan', 'Ibu atau bapa susuan'], ['Anak susuan', 'Anak susuan', 'Anak susuan']],
    milk_sibling: [['Saudara susuan', 'Saudara susuan', 'Saudara susuan'], ['Saudara susuan', 'Saudara susuan', 'Saudara susuan']],
    adoptive_parent: [['Bapa angkat', 'Ibu angkat', 'Ibu atau bapa angkat'], ['Anak angkat', 'Anak angkat', 'Anak angkat']],
    other: [['Hubungan lain', 'Hubungan lain', 'Hubungan lain'], ['Hubungan lain', 'Hubungan lain', 'Hubungan lain']]
  };
  function add(otherId, type, side, r) {
    var c = people[otherId], k = type + '|' + otherId;
    if (!c || otherId === id || listed[k]) return;
    listed[k] = true;
    var o = personCard_(c);
    o.label = LABEL[type][side][c.gender === 'male' ? 0 : c.gender === 'female' ? 1 : 2];
    o.type = type; o.basis = r.basis; o.certainty = r.certainty; o.notes = r.notes || ''; o.derived = !!r.derived;
    out.push(o);
  }
  var parents = {}, order = Object.keys(LABEL);
  t.Relationships.forEach(function (r) {
    var info = { basis: r.relationship_basis, certainty: r.certainty, notes: r.notes };
    if (r.character_id_1 === id) add(r.character_id_2, r.relationship_type, 1, info);
    else if (r.character_id_2 === id) { add(r.character_id_1, r.relationship_type, 0, info); if (r.relationship_type === 'parent') parents[r.character_id_1] = r.certainty; }
  });
  t.Relationships.forEach(function (r) { // adik-beradik melalui ibu atau bapa yang sama
    if (r.relationship_type !== 'parent' || !parents[r.character_id_1]) return;
    var sure = r.certainty === 'confirmed' && parents[r.character_id_1] === 'confirmed';
    add(r.character_id_2, 'sibling', 0, { basis: 'biological', certainty: sure ? 'confirmed' : 'probable', notes: 'Melalui ' + people[r.character_id_1].primary_name, derived: true });
  });
  return out.sort(function (a, b) { return order.indexOf(a.type) - order.indexOf(b.type); });
}

/** Bab sebutan pertama, daripada nombor halaman web dalam first_mentioned_sequence. */
function chapterFinder_(t) {
  var sources = indexBy_(t.Sources, 'source_id');
  var starts = t.Chapters.map(function (c) {
    var m = /\/(\d+)$/.exec((sources[c.source_id] || {}).web_reference || '');
    return m && { page: Number(m[1]), c: c };
  }).filter(Boolean).sort(function (a, b) { return b.page - a.page; });
  return function (person) {
    var page = Math.floor(Number(person.first_mentioned_sequence) / 1000), src = sources[person.first_mention_source_id];
    if (!page || page >= 9000) return null; // 9000 ke atas ialah data contoh
    var hit = starts.filter(function (s) { return s.page <= page; })[0];
    if (!hit) return null;
    var o = pick_(hit.c, ['chapter_id', 'chapter_number', 'title_bm']); o.page_reference = src ? src.page_reference : ''; return o;
  };
}

function sourcesFor_(sources, record, id) {
  return sources.filter(function (s) { return s.source_id === record.source_id || s.record_id === id; })
    .sort(function (a, b) { return (b.source_id === record.source_id) - (a.source_id === record.source_id); })
    .map(function (s) {
      var o = pick_(s, ['book_title', 'edition_language', 'publisher', 'edition_year', 'chapter_reference', 'page_reference', 'web_reference', 'source_notes']);
      if (s.permission_flag === 'needs_permission') o.source_notes = '';
      if (!/^https:\/\//.test(o.web_reference)) o.web_reference = '';
      return o;
    });
}

function labels_(categories, ids) {
  var wanted = list_(ids);
  return categories.filter(function (c) { return wanted.indexOf(c.category_id) >= 0; }).map(function (c) { return pick_(c, ['category_id', 'label_bm']); });
}
function list_(s) { return String(s || '').split('|').filter(Boolean); }
function indexBy_(rows, key) { var o = {}; rows.forEach(function (r) { o[r[key]] = r; }); return o; }
function find_(rows, key, id, label) {
  for (var i = 0; i < rows.length; i++) if (rows[i][key] === id) return rows[i];
  throw publicError_(label + ' ini tidak dijumpai.');
}
function publicError_(message) { var e = new Error(message); e.publicMessage = message; return e; }
function strip_(o) { var c = {}; Object.keys(o).forEach(function (k) { if (k !== '_s') c[k] = o[k]; }); return c; }
function page_(items, page) {
  var pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE)), n = Math.min(pages, Math.max(1, Math.floor(Number(page)) || 1));
  return { items: items.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE).map(strip_), total: items.length, page: n, pages: pages };
}

function text_(v, max) { return typeof v === 'string' ? v.slice(0, max).trim() : ''; }
function id_(v, prefix) {
  if (typeof v !== 'string' || !new RegExp('^' + prefix + '\\d{3,6}$').test(v)) throw publicError_('Pautan ini tidak sah.');
  return v;
}
function optionalId_(v, prefix) { return v ? id_(v, prefix) : ''; }
function year_(v) { var n = Number(v); return v === '' || v === null || v === undefined || !isFinite(n) ? null : Math.floor(n); }

/** Seragamkan teks untuk carian: huruf kecil, tanpa tanda baca, harakat atau koma atas. */
function fold_(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/['’‘`ʿʾ]/g, '')
    .replace(/[^a-z0-9\u0621-\u064a]+/g, ' ').trim();
}
function terms_(q) { return fold_(q).split(' ').filter(Boolean); }
function matcher_(q) {
  var terms = terms_(q);
  return function (o) { return terms.every(function (x) { return o._s.indexOf(x) >= 0; }); };
}
function byName_(a, b) { var x = fold_(a.primary_name), y = fold_(b.primary_name); return x < y ? -1 : x > y ? 1 : 0; }

function tables_(names) { var o = {}; names.forEach(function (n) { o[n] = DB[n].slice(); }); return o; }
function cached_(key, build) { return key in memo ? memo[key] : (memo[key] = build()); }
function getIllustration(key) {
  return respond_(function () {
    if (!ILLUSTRATIONS.some(function (i) { return i.key === key; })) throw publicError_('Gambar ini tidak dijumpai.');
    return 'img/' + key + '.jpg?v=f36c84fc50';
  });
}
// Medan kosong tidak disimpan dalam data.json; pulihkan sebagai teks kosong seperti dalam Sheets.
function use(d) {
  Object.keys(COLUMNS).forEach(function (t) { var cols = COLUMNS[t].split(' '); d[t].forEach(function (r) { cols.forEach(function (c) { if (r[c] === undefined) r[c] = ''; }); }); });
  DB = d;
}
return { use: use, api: { search: search, getBootstrap: getBootstrap, getIllustration: getIllustration, getChapter: getChapter, listEvents: listEvents, getEvent: getEvent, listCharacters: listCharacters, getCharacter: getCharacter, getFamilyTree: getFamilyTree, listStories: listStories, getStory: getStory } };
})();
var google = (function () {
  var loading = null;
  function load() {
    return loading = loading || fetch('data.json?v=f36c84fc50').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(Backend.use).catch(function (e) { loading = null; throw e; });
  }
  function runner(ok, fail) {
    var r = { withSuccessHandler: function (f) { return runner(f, fail); }, withFailureHandler: function (f) { return runner(ok, f); } };
    Object.keys(Backend.api).forEach(function (name) {
      r[name] = function () {
        var args = arguments;
        load().then(function () { return JSON.parse(JSON.stringify(Backend.api[name].apply(null, args))); }).then(ok, fail);
      };
    });
    return r;
  }
  return { script: {
    run: runner(function () {}, function () {}),
    history: {
      push: function (s, p, hash) { history.pushState(s, '', '#' + hash); },
      setChangeHandler: function (fn) { addEventListener('popstate', function () { fn({ location: { hash: location.hash.slice(1) } }); }); }
    },
    url: { getLocation: function (fn) { fn({ hash: location.hash.slice(1) }); } }
  } };
})();
var App = (function () {
  'use strict';
  var routes = [], state = { boot: null }, turn = 0;

  /** Bina elemen DOM. Teks sentiasa melalui textContent, jadi data tidak boleh menjadi HTML. */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    Array.prototype.slice.call(arguments, 2).forEach(function add(c) {
      if (Array.isArray(c)) c.forEach(add);
      else if (c !== null && c !== undefined && c !== false) el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
    });
    return el;
  }

  /** Panggil pelayan. Ditolak dengan mesej yang selamat dipaparkan. */
  function api(name) {
    var args = Array.prototype.slice.call(arguments, 1);
    return new Promise(function (resolve, reject) {
      var runner = google.script.run
        .withSuccessHandler(function (r) { r && r.ok ? resolve(r.data) : reject(new Error(r && r.message || 'Jawapan pelayan tidak sah.')); })
        .withFailureHandler(function () { reject(new Error('Sambungan ke pelayan gagal. Semak internet anda dan cuba lagi.')); });
      runner[name].apply(runner, args);
    });
  }

  function boot() {
    if (state.boot) return Promise.resolve(state.boot);
    return api('getBootstrap').then(function (data) {
      state.boot = data;
      document.getElementById('sample').hidden = data.settings.data_mode !== 'sample';
      return data;
    });
  }

  /** pattern: 'bab/:id'. view(params, boot, query) memulangkan {title, node} atau Promise. */
  function route(pattern, view) { routes.push({ parts: pattern.split('/'), view: view }); }

  function parse(path) {
    var i = path.indexOf('?'), query = {};
    if (i >= 0) path.slice(i + 1).split('&').forEach(function (pair) {
      var k = pair.split('=')[0], v = pair.slice(k.length + 1);
      try { v = decodeURIComponent(v); } catch (e) { /* nilai sudah dinyahkod oleh pelayar */ }
      if (k && v) query[k] = v;
    });
    return { path: i < 0 ? path : path.slice(0, i), query: query };
  }

  /** Bina laluan dengan pertanyaan; nilai kosong ditinggalkan. */
  function url(path, query) {
    var q = Object.keys(query || {}).filter(function (k) { return query[k]; }).map(function (k) { return k + '=' + encodeURIComponent(query[k]); });
    return path + (q.length ? '?' + q.join('&') : '');
  }

  function match(path) {
    var parts = path.split('/');
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i], params = {};
      if (r.parts.length === parts.length && r.parts.every(function (p, k) {
        if (p.charAt(0) !== ':') return p === parts[k];
        params[p.slice(1)] = parts[k];
        return /^[A-Z]{2}\d{3,6}$/.test(parts[k]);
      })) return { view: r.view, params: params };
    }
    return null;
  }

  function clean(hash) { return String(hash || '').replace(/^#?\/?/, '').replace(/\/+$/, '').slice(0, 500); }

  /** keep: id elemen yang patut kekal fokus selepas paparan bertukar (penapis). */
  function go(path, keep) {
    path = clean(path);
    google.script.history.push({ path: path }, {}, '/' + path);
    render(path, true, keep);
  }

  function render(path, focus, keep) {
    var at = parse(path), mine = ++turn, main = document.getElementById('main'), found = match(at.path);
    App.ui.nav(at.path.split('/')[0]);
    main.setAttribute('aria-busy', 'true');
    // Tunjuk "memuatkan" hanya jika lambat, supaya paparan tidak berkelip.
    var timer = setTimeout(function () { if (mine === turn) main.replaceChildren(App.ui.loading()); }, 150);
    function show(page) {
      if (mine !== turn) return;
      clearTimeout(timer);
      main.removeAttribute('aria-busy');
      main.replaceChildren(page.node);
      document.getElementById('live').textContent = page.title;
      var kept = keep && document.getElementById(keep);
      if (kept) { kept.focus({ preventScroll: true }); return; }
      window.scrollTo(0, 0);
      var title = main.querySelector('h1');
      if (focus && title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
    }
    if (!found) { show(App.ui.notFound()); return; }
    boot().then(function (data) { return found.view(found.params, data, at.query); }).then(show).catch(function (e) {
      show(App.ui.error(e.message, function () { render(path, true); }));
    });
  }

  function start() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-to]');
      if (!a) return;
      e.preventDefault();
      go(a.getAttribute('data-to'));
    });
    document.getElementById('skip').addEventListener('click', function () { document.getElementById('main').focus(); });
    google.script.history.setChangeHandler(function (e) { render(clean(e.location.hash), true); });
    google.script.url.getLocation(function (loc) { render(clean(loc.hash), false); });
  }

  return { h: h, api: api, route: route, go: go, url: url, start: start, ui: {} };
})();
(function () {
  'use strict';
  var h = App.h, ui = App.ui;
  var ICONS = {
    '': 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
    bab: 'M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zm0 0v14',
    'garis-masa': 'M12 3v18M12 7h7M12 12H5M12 17h7',
    watak: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
    sumber: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.01'
  };
  var MENU = [['', 'Utama'], ['bab', 'Bab'], ['garis-masa', 'Garis Masa'], ['watak', 'Watak'], ['sumber', 'Sumber']];

  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true');
    p.setAttribute('d', ICONS[name]); svg.appendChild(p);
    return svg;
  }

  /** Pautan dalaman. */
  ui.link = function (to, attrs) {
    var a = h.apply(null, ['a', Object.assign({ href: '#/' + to, 'data-to': to }, attrs || {})].concat(Array.prototype.slice.call(arguments, 2)));
    return a;
  };
  ui.nav = function (current) {
    current = { peristiwa: 'garis-masa', salasilah: 'watak', kisah: 'watak', cari: '' }[current] === undefined ? current : { peristiwa: 'garis-masa', salasilah: 'watak', kisah: 'watak', cari: '' }[current];
    var nav = document.getElementById('nav');
    if (!nav.children.length) MENU.forEach(function (m) { nav.appendChild(ui.link(m[0], {}, icon(m[0]), h('span', {}, m[1]))); });
    Array.prototype.forEach.call(nav.children, function (a) {
      if (a.getAttribute('data-to') === current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  };
  ui.head = function (title, lead) { return h('div', { 'class': 'head' }, h('h1', {}, title), lead && h('p', { 'class': 'lead' }, lead)); };
  ui.loading = function () { return h('div', { 'class': 'state', role: 'status' }, h('div', { 'class': 'spin' }), h('p', {}, 'Memuatkan…')); };
  ui.empty = function (title, text) { return h('div', { 'class': 'state' }, h('h2', {}, title), h('p', {}, text)); };
  ui.error = function (message, retry) {
    return { title: 'Ralat', node: h('div', {}, ui.head('Tidak dapat dimuatkan'), h('div', { 'class': 'state error', role: 'alert' }, h('p', {}, message), h('button', { type: 'button', 'class': 'btn', onclick: retry }, 'Cuba lagi'))) };
  };
  // ---- Rekod ----
  ui.STATUS = { draft: 'Draf', cross_checked: 'Disemak silang', verified: 'Disahkan', requires_review: 'Perlu semakan' };
  ui.PRECISION = { exact: '', approximate: 'Anggaran', month_only: 'Bulan dan tahun sahaja', year_only: 'Tahun sahaja', range: 'Julat', unknown: 'Tarikh tidak diketahui' };
  ui.CERTAINTY = { confirmed: '', probable: 'Berkemungkinan', disputed: 'Dipertikaikan' };

  ui.tag = function (text, kind) { return text ? h('span', { 'class': 'tag' + (kind ? ' ' + kind : '') }, text) : null; };
  ui.ar = function (text, tag) { return text ? h(tag || 'span', { lang: 'ar', dir: 'rtl', 'class': 'ar' }, text) : null; };
  ui.status = function (s) { return ui.tag('Status: ' + (ui.STATUS[s] || 'Draf'), s === 'requires_review' ? 'warn' : ''); };
  ui.date = function (e) {
    var d = [e.date_hijri, e.date_gregorian].filter(Boolean).join(' · ');
    return h('span', { 'class': 'date' }, d || ui.PRECISION.unknown, d && ui.PRECISION[e.date_precision] ? [' ', ui.tag(ui.PRECISION[e.date_precision], 'warn')] : null);
  };
  ui.age = function (c) {
    if (c.age_confidence === 'unknown' || !c.age_at_death) return 'Tidak diketahui';
    var n = c.age_at_death + (c.age_max ? ' hingga ' + c.age_max : '') + ' tahun';
    return c.age_confidence === 'estimated' ? n + ' (anggaran)' : n;
  };
  /** Teks berbilang baris kepada perenggan. */
  ui.paras = function (text) { return String(text || '').split(/\n+/).filter(Boolean).map(function (p) { return h('p', {}, p); }); };
  ui.lines = function (text, tag) { return h(tag || 'ul', { 'class': 'lines' }, String(text || '').split(/\n+/).filter(Boolean).map(function (p) { return h('li', {}, p); })); };
  ui.section = function (title, content) {
    var list = [].concat(content).filter(Boolean);
    return list.length ? h('section', { 'class': 'section' }, h('h2', {}, title), list) : null;
  };
  ui.facts = function (rows) {
    rows = rows.filter(function (r) { return r && r[1] && (!Array.isArray(r[1]) || r[1].length); });
    return h('dl', { 'class': 'facts' }, rows.map(function (r) { return h('div', {}, h('dt', {}, r[0]), h('dd', {}, r[1])); }));
  };
  ui.join = function (nodes) { return nodes.reduce(function (a, n, i) { return a.concat(i ? [', ', n] : [n]); }, []); };
  ui.events = function (list, heading) {
    return h('ul', { 'class': 'rows' }, list.map(function (e) {
      return h('li', {}, ui.link('peristiwa/' + e.event_id, { 'class': 'row' }, h(heading || 'h3', {}, e.title_bm), h('p', { 'class': 'meta' }, ui.date(e), e.location ? ' · ' + e.location : null), h('p', {}, e.short_summary), e.role ? h('p', { 'class': 'role' }, h('strong', {}, e.role), e.contribution ? ': ' + e.contribution : '') : null));
    }));
  };
  ui.people = function (list, detail) {
    return h('ul', { 'class': 'people' }, list.map(function (c) {
      return h('li', {}, ui.link('watak/' + c.character_id, { 'class': 'person' }, h('span', { 'class': 'pname' }, c.primary_name), ui.ar(c.name_ar), detail ? detail(c) : null));
    }));
  };
  ui.stories = function (list) {
    return h('ul', { 'class': 'rows' }, list.map(function (s) {
      return h('li', {}, ui.link('kisah/' + s.story_id, { 'class': 'row' }, h('h3', {}, s.title_bm), h('p', { 'class': 'meta' }, s.about + ' · ' + s.minutes + ' minit bacaan'), h('p', {}, s.teaser)));
    }));
  };
  /** Pengenalan ringkas dan butang; kisah dibaca pada halamannya sendiri. */
  ui.teaser = function (title, s, button) {
    return s ? ui.section(title, h('div', { 'class': 'teaser' }, h('h3', {}, s.title_bm), h('p', {}, s.teaser), h('p', { 'class': 'actions' }, ui.link('kisah/' + s.story_id, { 'class': 'btn' }, button), h('span', { 'class': 'meta' }, s.minutes + ' minit bacaan')))) : null;
  };
  ui.sources = function (list) {
    var LANG = { ar: 'Arab', en: 'Inggeris', ms: 'Melayu' };
    return ui.section('Rujukan', h('ul', { 'class': 'sources' }, list.map(function (s) {
      return h('li', {}, h('cite', { lang: s.edition_language, dir: s.edition_language === 'ar' ? 'rtl' : null }, s.book_title), ' (' + LANG[s.edition_language] + ')', s.publisher ? ', ' + s.publisher : '', s.edition_year ? ', ' + s.edition_year : '', s.page_reference ? ', hlm. ' + s.page_reference : '',
        s.chapter_reference ? [', bab ', h('span', { lang: s.edition_language, dir: s.edition_language === 'ar' ? 'rtl' : null }, s.chapter_reference)] : null,
        s.web_reference ? ['. ', h('a', { href: s.web_reference, target: '_blank', rel: 'noopener' }, 'Lihat teks asal')] : null, s.source_notes ? h('span', { 'class': 'note' }, s.source_notes) : null);
    })));
  };

  /** Ilustrasi dimuat selepas teks, supaya halaman tidak menunggu gambar. */
  ui.pictures = function (boot, field, id) {
    return boot.illustrations.filter(function (i) { return i[field] === id; }).map(function (i) {
      var img = h('img', { alt: i.title, width: 1200, height: 800 }), fig = h('figure', {}, img, h('figcaption', {}, i.caption + ' Ilustrasi imaginasi, bukan gambaran tepat.'));
      App.api('getIllustration', i.key).then(function (src) { img.src = src; }).catch(function () { fig.remove(); });
      return fig;
    });
  };

  // ---- Borang penapis: menukar alamat, jadi butang kembali berfungsi ----
  ui.field = function (name, label, control) { control.id = 'f-' + name; control.name = name; return h('div', { 'class': 'field' }, h('label', { 'for': 'f-' + name }, label), control); };
  ui.select = function (name, label, options, value) {
    return ui.field(name, label, h('select', {}, options.map(function (o) { return h('option', { value: o[0], selected: String(o[0]) === String(value || '') }, o[1]); })));
  };
  ui.search = function (value, label) { return ui.field('q', label, h('input', { type: 'search', value: value || '', maxlength: 80, autocomplete: 'off' })); };
  ui.filters = function (path, query, fields) {
    function values() { var o = {}; Array.prototype.forEach.call(form.elements, function (x) { if (x.name) o[x.name] = x.value.trim(); }); return o; }
    var active = Object.keys(query).some(function (k) { return k !== 'page'; });
    var form = h('form', { 'class': 'filters', role: 'search', onsubmit: function (e) { e.preventDefault(); App.go(App.url(path, values())); }, onchange: function (e) { if (e.target.tagName === 'SELECT') App.go(App.url(path, values()), e.target.id); } },
      fields, h('div', { 'class': 'actions' }, h('button', { type: 'submit', 'class': 'btn' }, 'Cari'), active ? ui.link(path, {}, 'Kosongkan') : null));
    return form;
  };
  ui.pager = function (path, query, r) {
    if (r.pages < 2) return null;
    function to(n, text) { return n < 1 || n > r.pages ? h('span', { 'class': 'off' }, text) : ui.link(App.url(path, Object.assign({}, query, { page: n > 1 ? n : '' })), {}, text); }
    return h('nav', { 'class': 'pager', 'aria-label': 'Halaman' }, to(r.page - 1, 'Sebelumnya'), h('span', {}, 'Halaman ' + r.page + ' daripada ' + r.pages), to(r.page + 1, 'Seterusnya'));
  };
  ui.around = function (prev, next) {
    return prev || next ? h('nav', { 'class': 'around', 'aria-label': 'Rekod bersebelahan' }, prev ? ui.link(prev[0], {}, h('small', {}, 'Sebelumnya'), prev[1]) : h('span'), next ? ui.link(next[0], { 'class': 'next' }, h('small', {}, 'Seterusnya'), next[1]) : h('span')) : null;
  };

  ui.notFound = function () {
    return { title: 'Halaman tidak dijumpai', node: h('div', {}, ui.head('Halaman tidak dijumpai', 'Pautan ini mungkin salah atau sudah berubah.'), ui.link('', {}, 'Kembali ke halaman utama')) };
  };
})();
(function () {
  'use strict';
  var h = App.h, ui = App.ui, format = 'essay';
  function cats(boot, group) { return boot.categories.filter(function (c) { return c.category_group === group; }).map(function (c) { return [c.category_id, c.label_bm]; }); }
  function year(y) { return y >= 1 ? y + 'H' : (1 - y) + ' sebelum Hijrah'; }

  // ---- Utama dan carian ----
  function searchForm(q) { return ui.filters('cari', q ? { q: q } : {}, [ui.search(q, 'Cari bab, peristiwa, watak atau kisah')]); }

  App.route('', function (params, boot) {
    var c = boot.counts;
    function row(to, title, text, n, unit) {
      return h('li', {}, ui.link(to, {}, h('h2', {}, title), h('p', {}, text), h('span', { 'class': 'count' }, n, h('small', {}, unit))));
    }
    return { title: 'Utama', node: h('div', {},
      ui.head('Terokai sirah Nabi Muhammad ﷺ', 'Ikuti sirah melalui bab, urutan peristiwa dan individu yang terlibat, dengan rujukan halaman bagi setiap rekod.'),
      searchForm(''),
      h('ul', { 'class': 'modules' },
        row('bab', 'Bab', 'Baca mengikut susunan asal kitab.', c.chapters, 'bab'),
        row('garis-masa', 'Garis Masa', 'Lihat peristiwa mengikut urutan masa.', c.events, 'peristiwa'),
        row('watak', 'Watak', 'Cari individu, peranan dan keluarga mereka.', c.characters, 'individu'),
        row('kisah', 'Kisah Sahabat', 'Baca kisah hidup sahabat dan pengajarannya.', c.stories, 'kisah'))) };
  });

  App.route('cari', function (params, boot, query) {
    return App.api('search', query.q || '').then(function (r) {
      function group(title, part, node) { return part.total ? ui.section(title + ' (' + part.total + ')', [node(part.items), part.total > part.items.length ? h('p', { 'class': 'meta' }, 'Menunjukkan ' + part.items.length + ' yang pertama.') : null]) : null; }
      var any = r.chapters.total || r.events.total || r.characters.total || r.stories.total;
      return { title: 'Carian', node: h('div', {}, ui.head('Carian'), searchForm(r.query),
        !r.query ? ui.empty('Taip kata carian', 'Contohnya nama, tempat atau tajuk bab.') : any ? [
          group('Bab', r.chapters, chapterRows), group('Peristiwa', r.events, ui.events), group('Watak', r.characters, ui.people), group('Kisah', r.stories, ui.stories)
        ] : ui.empty('Tiada padanan', 'Cuba ejaan lain atau kata yang lebih pendek.')) };
    });
  });

  // ---- Bab ----
  function chapterRows(list) {
    return h('ol', { 'class': 'chapters' }, list.map(function (c) {
      return h('li', {}, ui.link('bab/' + c.chapter_id, { 'class': 'chapter' }, h('span', { 'class': 'num' }, c.chapter_number), h('span', { 'class': 'ctitle' }, c.title_bm), ui.ar(c.title_ar)));
    }));
  }

  App.route('bab', function (params, boot, query) {
    var q = query.q || '';
    var found = q ? App.api('search', q).then(function (r) { return r.chapters.total > r.chapters.items.length ? null : r.chapters.items; }) : Promise.resolve(boot.chapters);
    return found.then(function (list) {
      if (!list) { // lebih daripada 10 padanan: tapis pada tajuk sahaja
        var low = q.toLowerCase();
        list = boot.chapters.filter(function (c) { return (c.title_bm + ' ' + c.title_ar).toLowerCase().indexOf(low) >= 0; });
      }
      return { title: 'Bab', node: h('div', {}, ui.head('Bab', 'Disusun mengikut kitab asal.'), ui.filters('bab', query, [ui.search(q, 'Cari bab')]),
        list.length ? chapterRows(list) : ui.empty('Tiada bab sepadan', 'Cuba kata lain atau kosongkan carian.')) };
    });
  });

  App.route('bab/:id', function (params, boot) {
    return App.api('getChapter', params.id).then(function (r) {
      var c = r.chapter, byType = {}, i = boot.chapters.findIndex(function (x) { return x.chapter_id === c.chapter_id; });
      r.summaries.forEach(function (s) { byType[s.summary_type] = s; });
      function near(k) { var x = boot.chapters[k]; return x && ['bab/' + x.chapter_id, x.title_bm]; }
      return { title: c.title_bm, node: h('article', {},
        h('p', { 'class': 'crumb' }, ui.link('bab', {}, 'Bab'), ' / ' + c.chapter_number),
        h('div', { 'class': 'head' }, h('h1', {}, c.title_bm), ui.ar(c.title_ar, 'p'), c.description ? h('p', { 'class': 'lead' }, c.description) : null, h('p', {}, r.themes.map(function (t) { return ui.tag(t.label_bm); }), ui.status(c.verification_status))),
        summaryTabs(byType),
        h('div', { 'class': 'pictures' }, ui.pictures(boot, 'chapter_id', c.chapter_id)),
        ui.section('Peristiwa dalam bab ini', r.events.length ? ui.events(r.events) : null),
        ui.section('Kisah berkaitan', r.stories.length ? ui.stories(r.stories) : null),
        ui.section('Watak dalam bab ini', r.characters.length ? ui.people(r.characters) : null),
        ui.sources(r.sources), ui.around(near(i - 1), near(i + 1))) };
    });
  });

  function summaryTabs(byType) {
    var TABS = [['essay', 'Esei'], ['bullets', 'Isi penting'], ['quick_reference', 'Rujukan pantas']];
    if (!Object.keys(byType).length) return ui.empty('Ringkasan belum tersedia', 'Kandungan bab ini belum diisi.');
    var panel = h('div', { role: 'tabpanel', id: 'summary', tabindex: 0, 'class': 'summary' });
    var tabs = TABS.map(function (t) { return h('button', { type: 'button', role: 'tab', id: 'tab-' + t[0], 'aria-controls': 'summary', onclick: function () { show(t[0]); } }, t[1]); });
    function show(type, focus) {
      format = type;
      TABS.forEach(function (t, k) { var on = t[0] === type; tabs[k].setAttribute('aria-selected', String(on)); tabs[k].tabIndex = on ? 0 : -1; if (on && focus) tabs[k].focus(); });
      panel.setAttribute('aria-labelledby', 'tab-' + type);
      var s = byType[type];
      panel.replaceChildren.apply(panel, !s ? [h('p', {}, 'Format ini belum tersedia.')] : type === 'essay' ? [h('div', { 'class': 'prose' }, ui.paras(s.content_bm))] : type === 'bullets' ? [ui.lines(s.content_bm)] : [quick(s.content_bm)]);
    }
    var bar = h('div', { role: 'tablist', 'aria-label': 'Format ringkasan', 'class': 'tabs', onkeydown: function (e) {
      var k = TABS.findIndex(function (t) { return t[0] === format; }), n = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: TABS.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); show(TABS[(n + TABS.length) % TABS.length][0], true);
    } }, tabs);
    show(format);
    return h('div', {}, bar, panel);
  }
  /** Rujukan pantas: setiap baris "Label: nilai". */
  // Sempang lembut ikut suku kata Melayu supaya teks justify tidak renggang.
  function syllables(t) {
    return t.replace(/\b[a-z]{7,}\b/g, function (w) {
      return w.replace(/([aeiou])(?=(?:ng|ny|sy|kh|gh|[b-df-hj-np-tv-z])[aeiou])/g, '$1\u00AD')
        .replace(/([aeiou](?:ng|[b-df-hj-np-tv-z]))(?=(?:ny|sy|kh|[b-df-hj-np-tv-z])[aeiou])/g, '$1\u00AD');
    });
  }
  function marks(p) { return syllables(p).split('**').map(function (t, i) { return i % 2 ? h('mark', {}, t) : t; }); }
  function quick(text) {
    var rows = text.split(/\n+/).filter(Boolean).map(function (l) { var i = l.indexOf(': '); return i > 0 && i < 40 ? [l.slice(0, i), l.slice(i + 2)] : null; });
    return rows.every(Boolean) ? ui.facts(rows) : ui.lines(text);
  }

  // ---- Garis masa ----
  App.route('garis-masa', function (params, boot, query) {
    return App.api('listEvents', query).then(function (r) {
      var years = [['', 'Semua']].concat(r.years.map(function (y) { return [y, year(y)]; })), book = query.order === 'book', eras = {}, groups = [];
      boot.categories.forEach(function (c) { eras[c.category_id] = c.label_bm; });
      r.items.forEach(function (e) {
        var title = book ? 'Ikut susunan kitab' : e.date_precision === 'unknown' ? 'Tarikh tidak diketahui' : eras[e.era];
        if (!groups.length || groups[groups.length - 1][0] !== title) groups.push([title, []]);
        groups[groups.length - 1][1].push(e);
      });
      return { title: 'Garis Masa', node: h('div', {}, ui.head('Garis Masa', 'Peristiwa tanpa tarikh disenaraikan berasingan di hujung. Tahun sebelum Hijrah dikira ke belakang.'),
        ui.filters('garis-masa', query, [ui.search(query.q, 'Cari peristiwa'),
          ui.select('era', 'Era', [['', 'Semua']].concat(cats(boot, 'era')), query.era), ui.select('category', 'Jenis', [['', 'Semua']].concat(cats(boot, 'event')), query.category),
          ui.select('from', 'Dari tahun', years, query.from), ui.select('to', 'Hingga tahun', years, query.to),
          ui.select('order', 'Susunan', [['', 'Tarikh'], ['book', 'Susunan kitab']], query.order)]),
        h('p', { 'class': 'total' }, r.total + ' peristiwa'),
        r.total ? groups.map(function (g) { return h('section', { 'class': 'timeline' }, h('h2', {}, g[0]), ui.events(g[1])); }) : ui.empty('Tiada peristiwa sepadan', 'Longgarkan penapis atau kosongkan carian.'),
        ui.pager('garis-masa', query, r)) };
    });
  });

  App.route('peristiwa/:id', function (params, boot) {
    return App.api('getEvent', params.id).then(function (r) {
      var e = r.event, steps = e.full_summary.split(/\n+/).filter(Boolean);
      return { title: e.title_bm, node: h('article', {},
        h('p', { 'class': 'crumb' }, ui.link('garis-masa', {}, 'Garis Masa'), r.era ? [' / ', ui.link(App.url('garis-masa', { era: r.era.category_id }), {}, r.era.label_bm)] : null),
        h('div', { 'class': 'head' }, h('h1', {}, e.title_bm), ui.ar(e.title_ar, 'p'), h('p', { 'class': 'lead' }, e.short_summary), h('p', {}, r.category ? ui.tag(r.category.label_bm) : null, ui.status(e.verification_status))),
        ui.facts([['Tarikh', ui.date(e)], ['Catatan tarikh', e.date_note], ['Lokasi', e.location],
          ['Bab', ui.join(r.chapters.map(function (c) { return ui.link('bab/' + c.chapter_id, {}, c.chapter_number + '. ' + c.title_bm); }))]]),
        ui.pictures(boot, 'event_id', e.event_id),
        ui.teaser('Kisah Penuh', r.full_story, 'Baca Kisah Penuh'),
        ui.section('Pendapat tentang tarikh', e.date_variants.length ? h('ul', { 'class': 'lines' }, e.date_variants.map(function (v) { return h('li', {}, v.date, v.note ? h('span', { 'class': 'note' }, v.note) : null); })) : null),
        ui.section('Latar belakang', ui.paras(e.background)),
        ui.section('Urutan peristiwa', steps.length > 1 ? ui.lines(e.full_summary, 'ol') : ui.paras(e.full_summary)),
        ui.section('Kesudahan', ui.paras(e.outcome)), ui.section('Kepentingan', ui.paras(e.significance)),
        ui.section('Watak yang terlibat', r.participants.length ? ui.people(r.participants, function (p) { return h('span', { 'class': 'role' }, h('strong', {}, p.role), p.contribution ? ': ' + p.contribution : ''); }) : null),
        ui.section('Kisah sahabat berkaitan', r.stories.length ? ui.stories(r.stories) : null),
        ui.sources(r.sources),
        ui.around(r.previous && ['peristiwa/' + r.previous.event_id, r.previous.title_bm], r.next && ['peristiwa/' + r.next.event_id, r.next.title_bm])) };
    });
  });

  // ---- Watak ----
  App.route('watak', function (params, boot, query) {
    return App.api('listCharacters', query).then(function (r) {
      return { title: 'Watak', node: h('div', {}, ui.head('Watak'), h('p', { 'class': 'also' }, ui.link('kisah', {}, 'Kisah Sahabat (' + boot.counts.stories + ')')),
        ui.filters('watak', query, [ui.search(query.q, 'Cari nama atau gelaran'),
          ui.select('category', 'Kategori', [['', 'Semua']].concat(cats(boot, 'character')), query.category),
          ui.select('sort', 'Susunan', [['', 'Paling banyak peristiwa'], ['name', 'Nama A-Z'], ['name_desc', 'Nama Z-A'], ['mention', 'Sebutan terawal dalam kitab'], ['age', 'Umur: rendah ke tinggi'], ['age_desc', 'Umur: tinggi ke rendah']], query.sort)]),
        h('p', { 'class': 'total' }, r.total + ' individu'),
        r.total ? ui.people(r.items, function (c) { return h('span', { 'class': 'meta' }, c.event_count + ' peristiwa · Umur: ' + ui.age(c).toLowerCase()); }) : ui.empty('Tiada watak sepadan', 'Cuba ejaan lain atau longgarkan penapis.'),
        ui.pager('watak', query, r)) };
    });
  });

  App.route('watak/:id', function (params) {
    return App.api('getCharacter', params.id).then(function (r) {
      var c = r.character, m = r.first_mention, f = r.first_involvement;
      return { title: c.primary_name, node: h('article', {},
        h('p', { 'class': 'crumb' }, ui.link('watak', {}, 'Watak')),
        h('div', { 'class': 'head' }, h('h1', {}, c.primary_name), ui.ar(c.name_ar, 'p'), h('p', {}, r.categories.map(function (t) { return ui.tag(t.label_bm); }), ui.status(c.verification_status))),
        ui.facts([['Nama lain', c.alternative_names.split('|').filter(Boolean).join(', ')], ['Gelaran', c.titles], ['Kelahiran', c.birth_date], ['Kewafatan', c.death_date], ['Umur ketika wafat', ui.age(c)], ['Nasab', c.lineage],
          ['Sebutan pertama dalam kitab', m ? [ui.link('bab/' + m.chapter_id, {}, 'Bab ' + m.chapter_number + ', ' + m.title_bm), m.page_reference ? ' (hlm. ' + m.page_reference + ')' : ''] : null],
          ['Penglibatan sejarah terawal', f ? ui.link('peristiwa/' + f.event_id, {}, f.title_bm) : null]]),
        ui.section('Biografi', ui.paras(c.biography)), ui.teaser('Kisah', r.story, 'Baca kisah'), ui.section('Peranan dan sumbangan', ui.paras(c.contribution)),
        ui.section('Keluarga', r.family.length ? [h('p', {}, ui.link('salasilah/' + c.character_id, { 'class': 'btn' }, 'Lihat pokok salasilah')), familyList(r.family)] : null),
        ui.section('Peristiwa', r.events.length ? ui.events(r.events) : null),
        ui.section('Disebut dalam kisah', r.stories.length ? ui.stories(r.stories) : null),
        ui.sources(r.sources)) };
    });
  });

  function familyList(list) {
    var BASIS = { biological: '', marital: 'Perkahwinan', milk: 'Susuan', adoptive: 'Anak angkat', other: 'Lain-lain' };
    return h('ul', { 'class': 'family' }, list.map(function (p) {
      return h('li', {}, h('span', { 'class': 'rel' }, p.label), h('span', {}, ui.link('watak/' + p.character_id, {}, p.primary_name), ' ', BASIS[p.basis] && p.type !== 'spouse' ? ui.tag(BASIS[p.basis]) : null, ui.tag(ui.CERTAINTY[p.certainty], 'warn'), p.notes ? h('span', { 'class': 'note' }, p.notes) : null));
    }));
  }

  // ---- Kisah ----
  App.route('kisah', function (params, boot, query) {
    return App.api('listStories', query).then(function (r) {
      return { title: 'Kisah Sahabat', node: h('div', {}, h('p', { 'class': 'crumb' }, ui.link('watak', {}, 'Watak')),
        ui.head('Kisah Sahabat', 'Kisah ringkas dengan detik penting, pengajaran dan rujukan halaman.'),
        ui.filters('kisah', query, [ui.search(query.q, 'Cari nama atau isi kisah')]),
        h('p', { 'class': 'total' }, r.total + ' kisah'),
        r.total ? ui.stories(r.items) : ui.empty('Tiada kisah sepadan', 'Cuba nama atau kata lain.'),
        ui.pager('kisah', query, r)) };
    });
  });

  App.route('kisah/:id', function (params) {
    return App.api('getStory', params.id).then(function (r) {
      var s = r.story, event = r.event;
      if (event) ui.nav('garis-masa');
      return { title: s.title_bm, node: h('article', {},
        h('p', { 'class': 'crumb' }, event ? [ui.link('garis-masa', {}, 'Garis Masa'), ' / ', ui.link('peristiwa/' + event.event_id, {}, event.title_bm)] : [ui.link('kisah', {}, 'Kisah Sahabat'), ' / ', ui.link('watak/' + r.character.character_id, {}, r.character.primary_name)]),
        h('div', { 'class': 'head' }, h('h1', {}, s.title_bm), h('p', { 'class': 'meta' }, event ? ['Kisah Penuh · ', ui.date(event), ' · '] : null, s.minutes + ' minit bacaan'), h('p', {}, ui.status(s.verification_status))),
        s.quote ? h('blockquote', {}, s.quote) : null,
        h('div', { 'class': 'prose story' }, s.content_bm.split(/\n+/).filter(Boolean).map(function (p) { return p.slice(0, 3) === '## ' ? h('h2', {}, p.slice(3)) : h('p', {}, marks(p)); })),
        ui.section('Detik penting', s.key_moments ? ui.lines(s.key_moments, 'ol') : null),
        ui.section('Pengajaran', s.lessons ? points(s.lessons) : null),
        ui.section('Perbezaan antara kitab', s.source_differences ? ui.lines(s.source_differences) : null),
        ui.section('Bab berkaitan', r.chapters.length ? h('ul', { 'class': 'lines' }, r.chapters.map(function (c) { return h('li', {}, ui.link('bab/' + c.chapter_id, {}, c.chapter_number + '. ' + c.title_bm)); })) : null),
        ui.section('Peristiwa berkaitan', r.events.length ? ui.events(r.events) : null),
        ui.section('Watak dalam kisah ini', r.characters.length ? ui.people(r.characters) : null),
        ui.sources(r.sources)) };
    });
  });
  /** Setiap baris "Tajuk: huraian". */
  function points(text) {
    return h('ul', { 'class': 'lines' }, text.split(/\n+/).filter(Boolean).map(function (l) { var i = l.indexOf(': '); return i > 0 && i < 60 ? h('li', {}, h('strong', {}, l.slice(0, i)), l.slice(i)) : h('li', {}, l); }));
  }

  // ---- Salasilah ----
  App.route('salasilah/:id', function (params) {
    return App.api('getFamilyTree', params.id).then(function (r) {
      var me = r.people.find(function (p) { return p.character_id === r.focus; });
      return { title: 'Salasilah ' + me.primary_name, node: h('div', {},
        h('p', { 'class': 'crumb' }, ui.link('watak', {}, 'Watak'), ' / ', ui.link('watak/' + r.focus, {}, me.primary_name)),
        ui.head('Salasilah ' + me.primary_name, 'Hanya hubungan yang disebut dalam sumber dipaparkan. Pilih nama untuk membuka profil.'),
        r.family.length ? [familyTree(r), ui.section('Senarai hubungan', familyList(r.family))] : ui.empty('Tiada hubungan keluarga direkod', 'Kitab tidak menyebutnya, atau rekodnya belum diisi.')) };
    });
  });

  function familyTree(data) {
    var W = 164, H = 66, GX = 18, GY = 58, NS = 'http://www.w3.org/2000/svg', LINEAGE = ['parent', 'adoptive_parent'];
    var min = Math.min.apply(null, data.people.map(function (p) { return p.level; })), max = Math.max.apply(null, data.people.map(function (p) { return p.level; }));
    var from = Math.max(min, -1), to = Math.min(max, 1), box = h('div', { 'class': 'tree', tabindex: 0, role: 'group', 'aria-label': 'Pokok salasilah. Senarai penuh ada di bawah.' }), bar = h('div', { 'class': 'treebar' });
    function svg(tag, a) { var e = document.createElementNS(NS, tag); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; }

    function draw() {
      var rows = [], pos = {}, width = 0, k;
      for (k = from; k <= to; k++) rows.push(data.people.filter(function (p) { return p.level === k; }));
      // Baris fokus dahulu; baris lain disusun hampir dengan ibu bapa atau anak masing-masing.
      var order = rows.map(function (_, i) { return i; }).sort(function (a, b) { return Math.abs(a + from) - Math.abs(b + from); });
      order.forEach(function (i) {
        rows[i].forEach(function (p) {
          var near = data.edges.filter(function (e) { return LINEAGE.indexOf(e.type) >= 0 && (e.from === p.character_id || e.to === p.character_id); }).map(function (e) { return pos[e.from === p.character_id ? e.to : e.from]; }).filter(Boolean);
          p._x = near.length ? near.reduce(function (s, n) { return s + n.c; }, 0) / near.length : p.character_id === data.focus ? 0 : 1e6;
        });
        rows[i].sort(function (a, b) { return a._x - b._x; });
        var mid = (rows[i].length - 1) / 2, me = rows[i].filter(function (p) { return p.character_id === data.focus; })[0];
        if (me) { // tokoh utama di tengah: saudara di kiri, pasangan di kanan
          var wives = {}; data.edges.forEach(function (e) { if (e.type === 'spouse') { if (e.from === data.focus) wives[e.to] = true; if (e.to === data.focus) wives[e.from] = true; } });
          var rest = rows[i].filter(function (p) { return p !== me; }), left = rest.filter(function (p) { return !wives[p.character_id]; });
          rows[i] = left.concat(me, rest.filter(function (p) { return wives[p.character_id]; })); mid = left.length;
        }
        rows[i].forEach(function (p, n) { var c = (n - mid) * (W + GX); pos[p.character_id] = { c: c, y: i * (H + GY) }; width = Math.max(width, 2 * Math.abs(c) + W + GX); });
      });
      var height = rows.length * (H + GY) - GY, art = svg('svg', { width: width, height: height, 'aria-hidden': 'true' });
      data.edges.forEach(function (e) {
        var a = pos[e.from], b = pos[e.to];
        if (!a || !b) return;
        if (e.type === 'sibling' && data.edges.some(function (x) { return x.type === 'parent' && x.to === e.from && pos[x.from] && data.edges.some(function (y) { return y.type === 'parent' && y.from === x.from && y.to === e.to; }); })) return; // sudah jelas melalui ibu bapa
        var shift = { biological: 0, marital: 24, milk: 12, adoptive: -12, other: -24 }[e.basis] || 0, lift = { milk: 8, adoptive: -8, other: 14 }[e.basis] || 0;
        var ax = a.c + width / 2 + shift, bx = b.c + width / 2 + shift, d;
        if (a.y === b.y) { var top = a.y + H, dip = top + 16; d = 'M' + ax + ' ' + top + 'V' + dip + 'H' + bx + 'V' + top; }
        else { var hi = a.y < b.y ? a : b, lo = hi === a ? b : a, hx = hi.c + width / 2 + shift, lx = lo.c + width / 2 + shift, mid = lo.y - 20 - lift; d = 'M' + hx + ' ' + (hi.y + H) + 'V' + mid + 'H' + lx + 'V' + lo.y; }
        art.appendChild(svg('path', { d: d, 'class': 'edge ' + e.basis + (e.certainty === 'confirmed' ? '' : ' unsure') }));
      });
      var canvas = h('div', { 'class': 'canvas' }, art, [].concat.apply([], rows).map(function (p) {
        var el = ui.link('watak/' + p.character_id, { 'class': 'node' + (p.character_id === data.focus ? ' me' : '') }, h('span', {}, p.primary_name));
        el.style.left = pos[p.character_id].c + width / 2 - W / 2 + 'px'; el.style.top = pos[p.character_id].y + 'px'; el.style.width = W + 'px'; el.style.height = H + 'px';
        return el;
      }));
      canvas.style.width = width + 'px'; canvas.style.height = height + 18 + 'px';
      box.replaceChildren(canvas);
      function step(text, on, fn) { return on ? h('button', { type: 'button', 'class': 'btn ghost', onclick: function () { fn(); draw(); bar.querySelector('button').focus(); } }, text) : null; }
      bar.replaceChildren.apply(bar, [
        step('Tambah leluhur (' + (from - min) + ' generasi lagi)', from > min, function () { from--; }), step('Tambah keturunan (' + (max - to) + ' generasi lagi)', to < max, function () { to++; }),
        step('Kecilkan', from < Math.max(min, -1) || to > Math.min(max, 1), function () { from = Math.max(min, -1); to = Math.min(max, 1); })].filter(Boolean));
      requestAnimationFrame(function () { box.scrollLeft = (pos[data.focus].c + width / 2) - box.clientWidth / 2; });
    }
    draw();
    var used = {}; data.edges.forEach(function (e) { used[e.basis] = true; if (e.certainty !== 'confirmed') used.unsure = true; });
    var legend = [['biological', 'Darah'], ['marital', 'Perkahwinan'], ['milk', 'Susuan'], ['adoptive', 'Anak angkat'], ['other', 'Lain-lain'], ['unsure', 'Tidak pasti (garis putus)']].filter(function (l) { return used[l[0]]; });
    return h('div', {}, bar, box, h('ul', { 'class': 'legend' }, legend.map(function (l) { return h('li', {}, h('span', { 'class': 'key ' + l[0], 'aria-hidden': 'true' }), l[1]); })));
  }

  // ---- Sumber ----
  App.route('sumber', function () {
    return { title: 'Sumber dan kaedah', node: h('div', {}, ui.head('Sumber dan kaedah'), h('div', { 'class': 'prose' },
      h('p', {}, 'Rujukan utama ialah edisi Arab ', h('cite', {}, 'Al-Raheeq al-Makhtum'), ' (', h('span', { lang: 'ar', dir: 'rtl' }, 'الرحيق المختوم'), ') oleh Safiyyurrahman al-Mubarakfuri, terbitan Dar al-Fikr, Beirut, 2002.'),
      h('p', {}, 'Kisah sahabat dan sebahagian hubungan keluarga merujuk ', h('cite', {}, 'Suwar min Hayat al-Sahabah'), ' (', h('span', { lang: 'ar', dir: 'rtl' }, 'صور من حياة الصحابة'), ') oleh Abdul Rahman Ra\'fat al-Basha, terbitan Dar al-Adab al-Islami, Kaherah, 2013. Jika kedua-dua kitab berbeza, ', h('cite', {}, 'Al-Raheeq al-Makhtum'), ' didahulukan dan perbezaannya dicatat.'),
      h('p', {}, 'Butiran hidup sesetengah sahabat merujuk ', h('cite', {}, 'Al-Isabah fi Tamyiz al-Sahabah'), ' (', h('span', { lang: 'ar', dir: 'rtl' }, 'الإصابة في تمييز الصحابة'), ') oleh Ibn Hajar al-Asqalani, terbitan Dar al-Kutub al-Ilmiyyah, Beirut, 1415H. Riwayat yang dinilai lemah atau diperselisihkan ditanda dalam kisah.'),
      h('p', {}, 'Terjemahan Inggeris dan Melayu digunakan untuk semakan silang. Jika berbeza, teks Arab didahulukan dan perbezaan dicatat.'),
      h('h2', {}, 'Tarikh dan umur'),
      h('p', {}, 'Tarikh atau umur yang tidak pasti ditanda dengan jelas. Jika kitab memberi beberapa pendapat, semuanya disenaraikan. Maklumat yang tiada tidak diteka.'),
      h('h2', {}, 'Status semakan'),
      h('p', {}, h('strong', {}, 'Draf: '), 'belum disemak silang. ', h('strong', {}, 'Disemak silang: '), 'dibandingkan dengan sekurang-kurangnya satu terjemahan. ', h('strong', {}, 'Disahkan: '), 'diluluskan oleh penyemak manusia. ', h('strong', {}, 'Perlu semakan: '), 'ada perkara yang belum selesai.'))) };
  });
})();
App.start();
