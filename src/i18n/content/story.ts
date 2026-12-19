import type { BilingualMap } from '../types';

export const STORY_CONTENT = {
  // Intro cards
  'story.intro.0.small': {
    id: 'Otoritas Relay Alpen, Stasiun Sembilan',
    en: 'Alpine Relay Authority, Station Nine',
  },
  'story.intro.0.text': {
    id: 'Selama empat belas bulan, sebuah sinyal radio turun dari Hollin Ridge setiap malam pukul 03:17. Tidak ada orang lain yang bisa mendengarnya.',
    en: 'For fourteen months, a radio signal has come down off Hollin Ridge, every night, at 03:17. Nobody else can hear it.',
  },
  'story.intro.1.text': {
    id: 'Empat puluh satu orang bekerja di Institut di atas sana. Salah satunya adikku. Tak seorang pun menjawab telepon.',
    en: 'Forty-one people work at the Institute up there. One of them is my sister. None of them answer the telephone.',
  },
  'story.intro.2.small': {
    id: '9 Desember 1987, 02:51',
    en: '9 December 1987, 02:51',
  },
  'story.intro.2.text': {
    id: 'Jalan berakhir empat kilometer di belakang. Sisanya kutempuh dengan berjalan kaki.',
    en: 'The road ran out four kilometres back. I walked the rest.',
  },

  // Answer ending spoken lines
  'story.answerLine.0': {
    id: 'Ini Ilse Marek, di Hollin Ridge.',
    en: 'This is Ilse Marek, at Hollin Ridge.',
  },
  'story.answerLine.1': {
    id: 'Jika kau bisa mendengar ini, jangan datang.',
    en: "If you can hear this, don't come.",
  },
  'story.answerLine.2': {
    id: 'Hana sudah tiada. Mereka semua sudah tiada. Tidak ada yang bisa kaulakukan di sini.',
    en: "Hana's gone. They've all gone. There's nothing you can do here.",
  },
  'story.answerLine.3': {
    id: 'Tolong. Siapa pun dirimu. Jangan datang.',
    en: 'Please. Whoever you are. Do not come.',
  },

  // Endings
  'ending.silence.title': { id: 'Akhir: Keheningan', en: 'Ending: Silence' },
  'ending.silence.label': { id: 'Keheningan', en: 'Silence' },
  'ending.silence.0': {
    id: 'Pemancar berhenti pada pukul 03:17 tanggal 9 Desember 1987. Sejak saat itu tidak pernah terdengar lagi.',
    en: 'The transmitter stopped at 03:17 on 9 December 1987. It has not been heard since.',
  },
  'ending.silence.1': {
    id: 'Pada musim semi, seorang inspektur Otoritas memeriksa buku log di Stasiun Sembilan. Ada catatan empat belas bulan, semuanya ditulis dengan rapi, semuanya menggambarkan sebuah sinyal.',
    en: 'In the spring, an Authority inspector goes through the logbooks at Station Nine. There are fourteen months of entries, all in a careful hand, all describing a signal.',
  },
  'ending.silence.2': {
    id: 'Ia memeriksa pita rekamannya. Tidak ada apa pun di dalamnya.',
    en: 'He checks the tapes. They hold nothing at all.',
  },
  'ending.silence.3': {
    id: 'Ia menandai operator sebagai mangkir tanpa izin, lalu menutup berkasnya.',
    en: 'He marks the operator as absent without leave, and closes the file.',
  },

  'ending.answer.title': { id: 'Akhir: Jawaban', en: 'Ending: Answer' },
  'ending.answer.label': { id: 'Jawaban', en: 'Answer' },
  'ending.answer.0': {
    id: 'Hanya butuh empat menit untuk mengucapkannya. Selalu begitu.',
    en: 'It takes four minutes to say. It always did.',
  },
  'ending.answer.1': {
    id: 'Di sebuah menara relay empat puluh kilometer ke selatan, pada tanggal lima belas Oktober tahun sebelumnya, sebuah jarum bergerak.',
    en: 'On a relay tower forty kilometres south, on the fifteenth of October of the year before, a needle moves.',
  },
  'ending.answer.2': {
    id: 'Seorang wanita muda mendongak dari buku lognya dan mengernyit. Ia meraih headset-nya.',
    en: 'A young woman looks up from her logbook and frowns. She reaches for her headset.',
  },
  'ending.answer.3': {
    id: 'Di balik suaranya di saluran itu, seandainya saja ia bisa membersihkannya, terdengar suara seseorang berjalan menyusuri gedung panjang yang kosong dengan cahaya kecil, tanpa tergesa-gesa sama sekali.',
    en: 'Behind her voice on the line, if she could only clean it up, there is the sound of someone walking through a long, empty building with a small light, in no hurry at all.',
  },

  'ending.returnTitle': { id: 'Kembali ke Menu Utama', en: 'Return to Title' },
  'ending.time': { id: 'Waktu', en: 'Time' },
  'ending.documents': { id: 'Dokumen', en: 'Documents' },
  'ending.documentsValue': { id: '{found} dari {total}', en: '{found} of {total}' },
  'ending.ending': { id: 'Akhir', en: 'Ending' },
  'ending.skip': { id: 'Tekan tombol apa saja untuk melanjutkan', en: 'Press any key to continue' },

  // Dynamic story dialogue, triggers, and presenter lines
  'story.hush.protocol': {
    id: 'Suaranya menghilang. Protokol H. Berhenti. Merunduk. Jangan sentuh apa pun.',
    en: "The sound has gone. Protocol H. Stop. Get low. Don't touch anything.",
  },
  'story.hush.unprepared': {
    id: 'Semuanya mendadak senyap. Aku bahkan tidak bisa mendengar langkah sepatuku sendiri. Ada yang tidak beres. Tetap diam.',
    en: "Everything's gone quiet. I can't hear my own boots. Something's wrong. Keep still.",
  },
  'story.caught.wake': {
    id: '...Aku tadi tergeletak di lantai. Sudah berapa lama aku di lantai?',
    en: '...I was on the floor. How long was I on the floor?',
  },
  'story.bagFull': {
    id: 'Aku tidak bisa membawa lebih banyak lagi. Salah satu stasiun pos pneumatik bisa menampung barang.',
    en: "I can't carry any more. One of the pneumatic post stations could take something.",
  },
  'story.toast.pickedUp': { id: 'Diambil: {item}', en: 'Picked up: {item}' },
  'story.toast.addedJournal': { id: 'Ditambahkan ke jurnal', en: 'Added to journal' },
  'story.toast.mapAdded': { id: 'Denah lantai ditambahkan ke jurnalmu', en: 'Floor plan added to your journal' },

  // Trigger & puzzle reward lines
  'story.say.director_safe': {
    id: 'Terbuka. Kunci kuningan berat, tergeletak di atas selembar kertas. Kertas itu kosong.',
    en: 'It opens. A heavy brass key, sitting on a single sheet of paper. The sheet is blank.',
  },
  'story.say.electrical': {
    id: 'Itu dia. Seluruh sayap mulai menyala. Kunci magnetik ruang observasi seharusnya terbuka sekarang.',
    en: "There it is. The whole wing's coming up. The observation room's mag-lock should release now.",
  },
  'story.say.archive': {
    id: 'Sesuatu yang berat bergerak di balik dinding, dan pintunya terbuka.',
    en: 'Something heavy moves behind the wall, and the door gives.',
  },
  'story.say.central': {
    id: 'Di suatu tempat di ujung koridor, banyak gerendel besar baru saja terlepas bersamaan.',
    en: 'Somewhere at the end of the corridor, a great many bolts have just let go at once.',
  },
  'story.say.t_sealed': {
    id: 'Pintunya menutup sendiri. Penguncinya membeku. Baiklah, berarti jalannya ke depan.',
    en: "The doors have shut on their own. The release is frozen. All right, so it's forward, then.",
  },
  'story.say.t_radio_first': {
    id: 'Perangkat ini menangkapnya. Sinyal pembawanya kuat di sini. Apa pun yang mengirimkannya, ada di dalam gedung ini.',
    en: "The set's picking it up. The carrier is strong in here. Whatever's sending it, it's inside this building.",
  },
  'story.say.t_read_card_hint': {
    id: 'Seseorang meninggalkan mantelnya. Semua mantel ditinggalkan begitu saja.',
    en: 'Somebody left their coat behind. All the coats were left behind.',
  },
  'story.say.t_first_glimpse': {
    id: 'Di atas galeri. Tadi ada seseorang... Tidak ada siapa-siapa.',
    en: 'Up on the gallery. There was someone... There is no one.',
  },
  'story.say.t_corridor': {
    id: 'Hanya lampu darurat. Aku harus mencari tahu penyebabnya, dan di mana panelnya.',
    en: 'Emergency lights only. I need to find out why, and where the board is.',
  },
  'story.say.t_hatch_hint': {
    id: 'Ini palka rendah. Aku harus merunduk untuk melewatinya.',
    en: "It's a low hatch. I'll have to crouch to get through it.",
  },
  'story.say.t_hatch_hint_far_side': {
    id: 'Jadi ini jalan kembali ke sayap penelitian, kalau aku merunduk.',
    en: "So that's a way back through to the research wing, if I keep low.",
  },
  'story.say.t_electrical': {
    id: 'Panel 2. Sekring F3 sudah dicabut. Seharusnya ada catatan, atau semacamnya, seperti kebiasaan teknisi listrik.',
    en: 'Board 2. Fuse F3 has been pulled. There should be a note, or something, knowing electricians.',
  },
  'story.say.t_h1_after': {
    id: 'Sudah pergi. Apa pun itu, benda itu berjalan lewat begitu saja. Protokol H. Mereka menulis protokol khusus untuknya.',
    en: "It's gone. Whatever that was, it walked right through. Protocol H. They wrote a protocol for it.",
  },
  'story.say.t_observation_figure': {
    id: 'Ada seseorang berdiri di dalam ruang uji, di balik kaca.',
    en: "There's someone standing in the chamber, past the glass.",
  },
  'story.say.t_lab_dead': {
    id: 'Aku tidak bisa mendengar napasku sendiri di sini. Busanya menelan segalanya. Tidak ada suara yang memantul kembali.',
    en: "I can't hear my own breathing in here. The foam swallows everything. Nothing comes back.",
  },
  'story.say.t_h2_after': {
    id: 'Dia berhenti tepat di samping rak. Aku hampir bisa menyentuhnya. Aku tidak mendengar apa pun sama sekali.',
    en: 'She stopped right beside the rack. I could have touched her. I heard nothing at all.',
  },
  'story.say.t_security_room': {
    id: 'Separuh monitornya menyala. Siapa yang menjaga ruangan ini tetap hidup?',
    en: 'Half the monitors are running. Who kept this room alive?',
  },
  'story.say.t_waiting_return': {
    id: 'Di atas sini lebih dingin dari sebelumnya. Aku tidak ingat lobi ini sesepi ini.',
    en: "It's colder up here than it was. I don't remember the lobby being this quiet.",
  },
  'story.say.t_h3_after': {
    id: 'Jalan kembali lewat ruang tunggu. Segala sesuatu di luar sini sedang mendengarkan sekarang.',
    en: 'The way back is through the waiting area. Everything out here is listening now.',
  },
  'story.say.t_annex': {
    id: 'Empat puluh satu kursi. Empat puluh satu headset. Tidak ada satu orang pun di dalamnya.',
    en: 'Forty-one chairs. Forty-one headsets. Nobody in any of them.',
  },

  // Interactable inline say lines
  'story.say.rd_visitor_log': {
    id: 'Aku belum menandatangani apa pun. Aku bahkan belum melepas sarung tanganku.',
    en: "I haven't signed anything. I haven't even taken my gloves off.",
  },
  'story.say.sw_phone': {
    id: 'Saluran mati. Lalu, dari kejauhan di ujung sana: "...jika kau bisa mendengar ini..."',
    en: 'A dead line. Then, a long way down it: "...if you can hear this..."',
  },
  'story.say.pk_admin_key': {
    id: 'Kunci kuningan di dalam saku. "Admin. Harap kembalikan kepada R. Szabo."',
    en: 'A brass key in the pocket. "Admin. Please return to R. Szabo."',
  },
  'story.say.pk_ignition_key': {
    id: 'Kunci generator. Sekarang aku tinggal membawanya kembali ke bawah.',
    en: 'The generator key. Now all I have to do is get it back downstairs.',
  },
  'story.say.pk_security_card': {
    id: 'Berkas Hana. Kartu aksesnya masih terjepit di sana. Jadi mereka tidak pernah mengambilnya kembali.',
    en: "Hana's file. Her access card is still clipped to it. So they never got it back.",
  },
  'story.say.pk_storage_key': {
    id: 'Jas lab Dragan. Kunci baja berlilit pita merah, persis seperti yang dikatakan catatan Aune.',
    en: "Dragan's coat. A steel key wrapped in red tape, just like Aune's note said it would be.",
  },
  'story.say.rd_test44': {
    id: 'Empat belas bulan lalu. Cahaya di bawah pintu, lalu tidak ada apa-apa lagi.',
    en: 'Fourteen months ago. The light under the door, and then nothing at all.',
  },
  'story.say.tm_observation': {
    id: 'Konsol menyatakan pintu ruang uji telah dilepaskan. Liftnya ada di balik sana.',
    en: 'The console says the chamber door is released. The lift is through there.',
  },
  'story.say.pk_fuse': {
    id: 'Tiga puluh ampere. Pita hijau. Ini seharusnya cocok untuk F3.',
    en: 'Thirty amps. Green band. That should fit F3.',
  },
  'story.say.pk_lift_key': {
    id: 'Dia meninggalkannya untuk seseorang. "Untuk siapa pun yang datang."',
    en: 'She left it out for someone. "To whoever comes."',
  },
  'story.say.pk_research_notes': {
    id: 'Ini tulisan tangan Hana. Aku akan mengenalinya di mana pun.',
    en: "That's Hana's writing. I'd know it anywhere.",
  },
  'story.say.pz_archive': {
    id: 'Seri, nomor tes, dan waktu rekaman. Jadi aku perlu tahu rekaman yang mana.',
    en: 'Series, test number and time of recording. So I need to know which recording.',
  },
  'story.say.sw_coolant': {
    id: 'Katupnya berputar perlahan. Air berdentam melewati pipa dan mengalir ke timur.',
    en: 'It turns, slowly. Water knocks through the pipes and heads east.',
  },
  'story.say.sw_stairs_bolt': {
    id: 'Tergerendel di sisi ini. Tangganya mengarah naik ke ruang tunggu.',
    en: 'Bolted on this side. The stairs climb toward the waiting area.',
  },
  'story.say.pk_reel': {
    id: 'G / 44 / 0317. Tergeletak di luar seolah seseorang baru saja mengambilkannya untukku.',
    en: 'G / 44 / 0317. It was sitting out as if someone had just collected it for me.',
  },
  'story.say.pk_security_key': {
    id: 'Kendali keamanan. Bagus. Dan sekarang ruangan ini menjadi...',
    en: 'Security control. Good. And now the room has gone...',
  },
  'story.say.rd_director_final': {
    id: 'Kunci generator ada di atas, di brankasnya. Tanggal Tes 44, tanggal lebih dulu.',
    en: 'The generator key is upstairs, in his safe. The date of Test 44, day first.',
  },
  'story.say.sw_cut_power': {
    id: 'Berhenti. Untuk pertama kalinya dalam empat belas bulan, sinyal itu berhenti. Ada pintu di dinding barat.',
    en: "It stops. For the first time in fourteen months, it stops. There's a door in the west wall.",
  },
} satisfies BilingualMap;
