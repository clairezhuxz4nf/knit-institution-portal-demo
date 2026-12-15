import kitchenPhoto from "../assets/stories/kitchen.webp";
import storytellingPhoto from "../assets/stories/storytelling.webp";
import { storyText } from "./storyText";
import type { Campaign, Contributor, Organization, Place, Story } from "./types";

// SAMPLE DATA. Every person and story here is fictional, written for the
// demo. Places are real Oakland Chinatown streets and landmarks, with
// approximate map positions. The portal labels all of it as sample data.

export const organization: Organization = {
  name: "Oakland Chinatown Community Archive",
  shortName: "Chinatown Archive",
  spaceName: "Oakland Chinatown Stories",
  plan: "Community pilot",
  accessUntil: "2027-03-31",
  staff: [
    { name: "Program lead", email: "lead@example.org", role: "Owner" },
    { name: "Oral history fellow", email: "fellow@example.org", role: "Curator" },
    { name: "Board member", email: "board@example.org", role: "Viewer" },
  ],
};

export const places: Place[] = [
  { id: "webster-8th", name: "8th & Webster Streets", nameZh: "八街與韋布斯特街", lat: 37.79905, lng: -122.27195, note: "The busy heart of Chinatown's grocery and bakery blocks." },
  { id: "pacific-renaissance", name: "Pacific Renaissance Plaza", nameZh: "太平洋文藝復興廣場", lat: 37.80015, lng: -122.27140, note: "Plaza with shops, the Asian Branch Library, and homes above." },
  { id: "lincoln-square", name: "Lincoln Square Park", nameZh: "林肯廣場公園", lat: 37.79978, lng: -122.26860, note: "Playground and basketball courts where generations grew up." },
  { id: "lincoln-school", name: "Lincoln Elementary School", nameZh: "林肯小學", lat: 37.80060, lng: -122.26745, note: "Neighborhood school next to the park." },
  { id: "madison-square", name: "Madison Square Park", nameZh: "麥迪遜廣場公園", lat: 37.79820, lng: -122.26690, note: "Morning tai chi and weekend gatherings." },
  { id: "lake-merritt-bart", name: "Lake Merritt BART Station", nameZh: "梅里特湖捷運站", lat: 37.79748, lng: -122.26561, note: "The station block, where new construction displaced homes and shops." },
  { id: "harrison-8th", name: "Harrison & 8th Streets", nameZh: "夏里遜街與八街", lat: 37.79790, lng: -122.26985, note: "Family associations and long-time restaurants." },
  { id: "franklin-9th", name: "Franklin & 9th Streets", nameZh: "富蘭克林街與九街", lat: 37.80095, lng: -122.27290, note: "Herb shops and jewelers along Franklin." },
  { id: "streetfest-9th", name: "9th Street, Streetfest blocks", nameZh: "九街，華埠街會", lat: 37.79985, lng: -122.27015, note: "Where the summer Streetfest fills the street." },
  { id: "alice-7th", name: "Alice & 7th Streets", nameZh: "愛麗絲街與七街", lat: 37.79700, lng: -122.26880, note: "Older flats near the station construction." },
];

export const campaigns: Campaign[] = [
  {
    id: "station-block",
    title: "Stories from the Station Block",
    titleZh: "車站街區的故事",
    description: "Memories from the homes and shops around Lake Merritt BART before the new building. Stories will be linked from QR codes on the building wall.",
    startsAt: "2026-10-01",
    endsAt: "2027-02-28",
    joinCode: "482917",
    prompts: [
      "What was on your block before the construction?",
      "Tell us about a neighbor you still think about.",
      "What did you carry with you when you moved?",
    ],
    goal: 40,
  },
  {
    id: "shopfronts",
    title: "Chinatown Shopfronts",
    titleZh: "唐人街老店",
    description: "The small businesses that built the neighborhood: bakeries, herb shops, groceries, laundries, and the families behind the counter.",
    startsAt: "2026-04-01",
    endsAt: "2026-09-30",
    joinCode: "635204",
    prompts: [
      "What was the first shop you remember walking into?",
      "Who worked behind the counter, and what did they teach you?",
      "What did the shop smell like?",
    ],
    goal: 30,
  },
  {
    id: "new-year-2027",
    title: "Lunar New Year Memories",
    titleZh: "農曆新年回憶",
    description: "Lion dances, firecrackers on Webster, and the food on the table. Opens in January for the Year of the Goat.",
    startsAt: "2027-01-15",
    endsAt: "2027-03-15",
    joinCode: "719346",
    prompts: [
      "How did your family get ready for the New Year?",
      "What did you eat on New Year's Eve?",
    ],
    goal: 25,
  },
];

export const contributors: Contributor[] = [
  { id: "c1", name: "May Ling Fong", nameZh: "方美玲", ageRange: "80s", language: "Cantonese", joinedVia: "Recorded by volunteer", joinedAt: "2026-04-12", recordedBy: "Granddaughter" },
  { id: "c2", name: "Henry Gee", nameZh: "朱漢利", ageRange: "70s", language: "English", joinedVia: "QR code", joinedAt: "2026-04-20" },
  { id: "c3", name: "Sau Chun Lee", nameZh: "李秀珍", ageRange: "90s", language: "Toishanese", joinedVia: "Recorded by volunteer", joinedAt: "2026-05-03", recordedBy: "Oral history fellow" },
  { id: "c4", name: "Daniel Wong", nameZh: "黃志明", ageRange: "40s", language: "English", joinedVia: "Join code", joinedAt: "2026-05-18" },
  { id: "c5", name: "Kam Wah Chu", nameZh: "朱錦華", ageRange: "70s", language: "Cantonese", joinedVia: "QR code", joinedAt: "2026-06-02" },
  { id: "c6", name: "Linda Tam", nameZh: "譚美琳", ageRange: "60s", language: "English", joinedVia: "Join code", joinedAt: "2026-06-21" },
  { id: "c7", name: "Wei Zhang", nameZh: "張偉", ageRange: "30s", language: "Mandarin", joinedVia: "Join code", joinedAt: "2026-07-09" },
  { id: "c8", name: "Bo Ying Louie", nameZh: "雷寶英", ageRange: "80s", language: "Cantonese", joinedVia: "Recorded by volunteer", joinedAt: "2026-08-15", recordedBy: "Son" },
  { id: "c9", name: "Gary Yee", nameZh: "余家偉", ageRange: "50s", language: "English", joinedVia: "QR code", joinedAt: "2026-10-04" },
  { id: "c10", name: "Ah Lin Mah", nameZh: "馬亞蓮", ageRange: "80s", language: "Toishanese", joinedVia: "Recorded by volunteer", joinedAt: "2026-10-19", recordedBy: "Oral history fellow" },
  { id: "c11", name: "Jenny Hom", nameZh: "譚珍妮", ageRange: "20s", language: "English", joinedVia: "QR code", joinedAt: "2026-11-02" },
  { id: "c12", name: "Kwok Leung Ng", nameZh: "吳國良", ageRange: "70s", language: "Cantonese", joinedVia: "Join code", joinedAt: "2026-11-20" },
];

const storyRecords: Array<Omit<Story, "body" | "bodyZh" | "photo">> = [
  {
    id: "s1", title: "The bakery that opened at four", titleZh: "清晨四點開門的餅店",
    summary: "May Ling remembers working before dawn at her uncle's bakery on Webster, folding egg tarts while the street was still dark, and the regulars who lined up before the bus to the shipyard.",
    summaryZh: "美玲回憶在舅父韋布斯特街的餅店天未光就開工，摺蛋撻，還有趕去船廠前排隊的熟客。",
    excerpt: "我哋四點鐘就要開爐，條街仲黑麻麻，啲熟客企喺門口等第一盤蛋撻……",
    language: "Cantonese", contributorId: "c1", placeId: "webster-8th", era: "1960s",
    themes: ["Small businesses", "Food", "Work & labor"], campaignId: "shopfronts",
    recordedAt: "2026-04-14", durationSeconds: 412, sharing: "community", review: "featured",
  },
  {
    id: "s2", title: "Pickup games at Lincoln Square", titleZh: "林肯廣場的街頭籃球",
    summary: "Henry describes the summer basketball games at Lincoln Square in the 1960s, the older boys who ran the court, and how a coach from the rec center got him into high school ball.",
    summaryZh: "漢利講述六十年代夏天在林肯廣場打籃球，大哥哥們主宰球場，康樂中心的教練帶他進了高中校隊。",
    excerpt: "Every evening in July we'd be out there until the lights went off. The older guys ran the court, and you had to earn your way in...",
    language: "English", contributorId: "c2", placeId: "lincoln-square", era: "1960s",
    themes: ["School & youth", "Festivals & community"], campaignId: "shopfronts",
    recordedAt: "2026-04-22", durationSeconds: 538, sharing: "community", review: "approved",
  },
  {
    id: "s3", title: "Herbs measured by hand", titleZh: "用手秤藥材",
    summary: "Sau Chun recalls the herb shop on Franklin where her father weighed roots and bark on a brass scale, and the customers who came for remedies and stayed to talk about home villages.",
    summaryZh: "秀珍記得父親在富蘭克林街的藥材舖用銅秤秤藥材，客人來抓藥，也坐下來講家鄉的事。",
    excerpt: "老豆用把銅秤，一錢一錢咁秤，啲客嚟執藥，坐低就傾成個鐘鄉下嘅事……",
    language: "Toishanese", contributorId: "c3", placeId: "franklin-9th", era: "1950s",
    themes: ["Small businesses", "Family & home"], campaignId: "shopfronts",
    recordedAt: "2026-05-05", durationSeconds: 655, sharing: "archive", review: "approved",
  },
  {
    id: "s4", title: "Saturday Chinese school", titleZh: "星期六中文學校",
    summary: "Daniel talks about Saturday Chinese school in the plaza in the 1990s: brush calligraphy he hated, the friends he made, and why he now drives his own kids to the same classes.",
    summaryZh: "志明談九十年代在廣場上的星期六中文學校：討厭的毛筆字、認識的朋友，以及為何現在也送自己的孩子去上課。",
    excerpt: "I hated the brush calligraphy. My characters always bled through the paper. But that's where I met the guys I still eat dim sum with...",
    language: "English", contributorId: "c4", placeId: "pacific-renaissance", era: "1990s",
    themes: ["School & youth", "Family & home"], campaignId: "shopfronts",
    recordedAt: "2026-05-20", durationSeconds: 489, sharing: "community", review: "approved",
  },
  {
    id: "s5", title: "Roast duck in the window", titleZh: "窗前的燒鴨",
    summary: "Kam Wah describes running a roast meat shop on Harrison for thirty years: the hooks in the window, the early deliveries, and the restaurant owners who bought on credit.",
    summaryZh: "錦華講述在夏里遜街經營燒臘舖三十年：櫥窗的鐵鈎、清早送貨，以及賒數的酒樓老闆。",
    excerpt: "朝早六點啲鴨就要掛出嚟，條街嘅酒樓都係我哋嘅客，好多都係月尾先找數……",
    language: "Cantonese", contributorId: "c5", placeId: "harrison-8th", era: "1980s",
    themes: ["Small businesses", "Food", "Work & labor"], campaignId: "shopfronts",
    recordedAt: "2026-06-04", durationSeconds: 721, sharing: "community", review: "featured",
  },
  {
    id: "s6", title: "Tai chi at Madison Square", titleZh: "麥迪遜廣場的太極",
    summary: "Linda joined her mother's morning tai chi group after retiring, and describes the regulars, the radio they share, and how the group checks on members who stop coming.",
    summaryZh: "美琳退休後加入母親的晨早太極班，講述班上的常客、大家共用的收音機，以及大家如何關心缺席的成員。",
    excerpt: "If someone doesn't show up two mornings in a row, somebody walks over to their apartment. That's just how it works here...",
    language: "English", contributorId: "c6", placeId: "madison-square", era: "2010s",
    themes: ["Festivals & community", "Family & home"], campaignId: "shopfronts",
    recordedAt: "2026-06-23", durationSeconds: 366, sharing: "community", review: "approved",
  },
  {
    id: "s7", title: "First job at the grocery", titleZh: "在雜貨店的第一份工",
    summary: "Wei arrived from Guangzhou in 2008 and found his first job stocking shelves at a grocery on 8th Street. He talks about learning Cantonese from the owner and English from customers.",
    summaryZh: "張偉二〇〇八年從廣州來到奧克蘭，第一份工是在八街雜貨店上貨，跟老闆學廣東話，跟顧客學英文。",
    excerpt: "我刚来的时候一句英文都不会说，老板教我广东话，客人教我英文，一年下来两样都学了一点……",
    language: "Mandarin", contributorId: "c7", placeId: "webster-8th", era: "2000s",
    themes: ["Work & labor", "Small businesses"], campaignId: "shopfronts",
    recordedAt: "2026-07-11", durationSeconds: 447, sharing: "community", review: "new",
  },
  {
    id: "s8", title: "The family association hall", titleZh: "宗親會館",
    summary: "Bo Ying remembers the family association hall where newcomers got help finding rooms and jobs, the mahjong tables upstairs, and the banquet when her brother arrived.",
    summaryZh: "寶英記得宗親會館幫新移民找房找工，樓上的麻將枱，以及哥哥抵埗時擺的酒席。",
    excerpt: "新嚟嘅人第一站就係會館，有人幫手搵房，搵工，樓上成日都有人打麻雀……",
    language: "Cantonese", contributorId: "c8", placeId: "harrison-8th", era: "1950s",
    themes: ["Festivals & community", "Family & home"], campaignId: "shopfronts",
    recordedAt: "2026-08-17", durationSeconds: 598, sharing: "archive", review: "approved",
  },
  {
    id: "s9", title: "Streetfest in the rain", titleZh: "雨中的華埠街會",
    summary: "Henry recalls the year rain hit the Streetfest, when vendors moved under the plaza and the lion dance went on anyway, soaked, to the loudest cheers he ever heard.",
    summaryZh: "漢利回憶街會遇上大雨的那一年，攤販搬進廣場，舞獅照樣上場，全身濕透，換來他聽過最響的喝彩。",
    excerpt: "The drums kept going even when the lion's head was full of water. Nobody went home...",
    language: "English", contributorId: "c2", placeId: "streetfest-9th", era: "1990s",
    themes: ["Festivals & community"], campaignId: "shopfronts",
    recordedAt: "2026-08-30", durationSeconds: 302, sharing: "community", review: "approved",
  },
  {
    id: "s10", title: "Our flat on 7th Street", titleZh: "七街的舊屋",
    summary: "Gary describes the three-room flat on 7th Street where his family lived for forty years, the neighbors who shared a kitchen, and the letter that said the building would come down.",
    summaryZh: "家偉描述一家人在七街住了四十年的三房單位、共用廚房的鄰居，以及那封通知大樓要拆的信。",
    excerpt: "My mom kept that letter in the drawer with our passports. She read it every night for a month...",
    language: "English", contributorId: "c9", placeId: "alice-7th", era: "2020s",
    themes: ["Displacement & change", "Family & home"], campaignId: "station-block",
    recordedAt: "2026-10-06", durationSeconds: 633, sharing: "community", review: "featured",
  },
  {
    id: "s11", title: "The corner store by the station", titleZh: "車站旁的士多",
    summary: "Ah Lin ran a small corner store by the station block for twenty-five years. She talks about the construction workers who became customers, and closing the shop for the last time.",
    summaryZh: "亞蓮在車站街區開了二十五年士多，講述那些變成熟客的建築工人，以及最後一次關門的情形。",
    excerpt: "最後嗰日我冇哭，執好晒啲貨，鎖門，行返屋企先至喊……",
    language: "Toishanese", contributorId: "c10", placeId: "lake-merritt-bart", era: "2020s",
    themes: ["Displacement & change", "Small businesses"], campaignId: "station-block",
    recordedAt: "2026-10-21", durationSeconds: 540, sharing: "community", review: "approved",
  },
  {
    id: "s12", title: "What we took when we moved", titleZh: "搬家時帶走的東西",
    summary: "Gary lists what his parents packed when they left 7th Street: a rice cooker, the ancestor tablet, his father's tools, and a jar of preserved lemons from the window.",
    summaryZh: "家偉列出父母離開七街時帶走的東西：電飯煲、祖先牌位、父親的工具，還有窗邊那罐鹹檸檬。",
    excerpt: "The lemons were older than me. My dad wrapped the jar in three towels...",
    language: "English", contributorId: "c9", placeId: "alice-7th", era: "2020s",
    themes: ["Displacement & change", "Family & home", "Food"], campaignId: "station-block",
    recordedAt: "2026-10-29", durationSeconds: 284, sharing: "community", review: "new",
  },
  {
    id: "s13", title: "Recess at Lincoln", titleZh: "林肯小學的小息",
    summary: "Jenny talks about growing up translating for her grandparents, recess at Lincoln Elementary, and the after-school program in the park that she now volunteers for.",
    summaryZh: "珍妮講述從小為祖父母翻譯、林肯小學的小息，以及她現在當義工的公園課後班。",
    excerpt: "I was the family translator by second grade. Bank, doctor, landlord, all of it...",
    language: "English", contributorId: "c11", placeId: "lincoln-school", era: "2010s",
    themes: ["School & youth", "Family & home"], campaignId: "station-block",
    recordedAt: "2026-11-04", durationSeconds: 391, sharing: "community", review: "approved",
  },
  {
    id: "s14", title: "Neighbors across the hall", titleZh: "對門的鄰居",
    summary: "Kwok Leung remembers the family across the hall who looked after his children, the soup that appeared at the door when someone was sick, and finding them again after the move.",
    summaryZh: "國良記得對門那家人幫忙照顧他的孩子，有人生病時門口總會出現一煲湯，以及搬家後重新找到他們。",
    excerpt: "邊個病咗，門口就會有一煲湯，唔使講，大家都知……",
    language: "Cantonese", contributorId: "c12", placeId: "lake-merritt-bart", era: "1990s",
    themes: ["Displacement & change", "Family & home"], campaignId: "station-block",
    recordedAt: "2026-11-21", durationSeconds: 470, sharing: "archive", review: "new",
  },
  {
    id: "s15", title: "Mooncakes for the whole building", titleZh: "全幢大廈的月餅",
    summary: "May Ling tells how she baked mooncakes for every family in her building each autumn, and the year the building's new owners asked her to stop using the shared oven.",
    summaryZh: "美玲講述每年秋天為大廈每戶人家焗月餅，以及新業主要求她停用公用焗爐的那一年。",
    excerpt: "成幢樓三十幾伙，我每伙送四個，焗到半夜……",
    language: "Cantonese", contributorId: "c1", placeId: "alice-7th", era: "2000s",
    themes: ["Food", "Festivals & community", "Displacement & change"], campaignId: "station-block",
    recordedAt: "2026-11-25", durationSeconds: 512, sharing: "community", review: "new",
  },
  {
    id: "s16", title: "Delivering newspapers on Webster", titleZh: "在韋布斯特街派報紙",
    summary: "Daniel's first paycheck came from delivering Chinese newspapers before school. He describes the route, the shop owners who tipped in candy, and the dog on Harrison Street.",
    summaryZh: "志明第一份薪水來自上學前派中文報紙，講述派報路線、用糖果當小費的店主，以及夏里遜街那隻狗。",
    excerpt: "The herb shop guy always gave me those haw flakes. The dog on Harrison never liked me...",
    language: "English", contributorId: "c4", placeId: "webster-8th", era: "1980s",
    themes: ["Work & labor", "School & youth"], campaignId: "station-block",
    recordedAt: "2026-12-01", durationSeconds: 345, sharing: "community", review: "new",
  },
  {
    id: "s17", title: "The jeweler's apprentice", titleZh: "金舖學徒",
    summary: "Kam Wah apprenticed at a jewelry shop on Franklin as a teenager, learning to weigh gold for wedding sets, and remembers the families who came back for every generation's wedding.",
    summaryZh: "錦華少年時在富蘭克林街的金舖當學徒，學秤嫁妝金器，記得一代又一代回來為婚事買金的家庭。",
    excerpt: "一對龍鳳鈪，阿媽買完，個女結婚又返嚟買，跟住個孫……",
    language: "Cantonese", contributorId: "c5", placeId: "franklin-9th", era: "1970s",
    themes: ["Small businesses", "Work & labor", "Family & home"], campaignId: "shopfronts",
    recordedAt: "2026-09-12", durationSeconds: 488, sharing: "community", review: "approved",
  },
  {
    id: "s18", title: "Walking to the lake", titleZh: "散步去湖邊",
    summary: "Linda describes Sunday walks from Chinatown to Lake Merritt with her parents, feeding the ducks, and how the route changed as the station construction closed the old shortcut.",
    summaryZh: "美琳描述小時候星期日跟父母從唐人街散步到梅里特湖餵鴨，以及車站工程封閉舊捷徑後路線的改變。",
    excerpt: "We always cut through the alley behind the bakery. That alley is a fence now...",
    language: "English", contributorId: "c6", placeId: "lake-merritt-bart", era: "1970s",
    themes: ["Family & home", "Displacement & change"], campaignId: "station-block",
    recordedAt: "2026-12-08", durationSeconds: 297, sharing: "community", review: "new",
  },
];

// Every sample story gets a placeholder illustration (food stories get the
// kitchen scene) and its full text from storyText.ts.
export const stories: Story[] = storyRecords.map((story) => ({
  ...story,
  photo: story.themes.includes("Food") ? kitchenPhoto : storytellingPhoto,
  ...(storyText[story.id] ?? { body: [story.summary], bodyZh: [story.summaryZh] }),
}));
