// SAMPLE DATA. The full text of each sample story, as Knit's Story writer
// would shape it from the recording: told in the contributor's own voice,
// in English and in Chinese. Every person and event here is fictional.

export interface StoryText {
  body: string[];
  bodyZh: string[];
}

export const storyText: Record<string, StoryText> = {
  s1: {
    body: [
      "My uncle's bakery on Webster opened at four in the morning, and so did I. I was nineteen, newly arrived, and my mother said that if I was going to live under his roof I was going to work under it too. The street was still dark when I came down the back stairs. The only light on the whole block was ours, and the only sound was the big oven ticking as it warmed.",
      "My job was the egg tarts. My uncle made the pastry the night before and left it to rest under damp cloths, and I folded it, pressed it into the little tins with my thumbs, and filled each one with custard from a teapot. He said a good tart has a crust that shatters and a custard that trembles. Mine trembled too much the first month. He threw them out without a word, and I learned faster from that than from any lesson.",
      "By five thirty there was a line outside. Most of the men worked at the shipyard, and they caught a bus that stopped at the corner at six. They bought two tarts and a pineapple bun, sometimes a cup of coffee in a paper cup, and ate standing up while they waited. I knew them by their orders before I knew their names. One man always paid with exact coins stacked in a little tower on the counter. When he stopped coming, my uncle asked around and learned he had hurt his back, so we sent a box of buns to his room every Saturday until he was well.",
      "I worked there eleven years, until I married and had my first daughter. The bakery is gone now; there is a phone shop where the oven used to be. But when my granddaughter, who is recording this for me, bakes egg tarts at home, I still press the pastry into the tins for her with my thumbs. My hands remember even when the street does not.",
    ],
    bodyZh: [
      "舅父在韋布斯特街開的餅店，每天清晨四點開門，我也四點開工。那年我十九歲，剛到美國不久，阿媽說既然住在舅父家，就要在舅父的店裡幫手。我從後樓梯下來的時候，條街仲黑麻麻，整個街口只有我們一家亮著燈，只聽見大焗爐慢慢熱起來時「滴滴答答」的聲音。",
      "我負責做蛋撻。舅父前一晚把酥皮做好，蓋上濕布放著，我就把酥皮摺好，用拇指一個一個壓進小鐵模，再用茶壺把蛋漿倒進去。舅父說，好的蛋撻，皮要一咬就碎，蛋要一碰就顫。頭一個月我做的蛋太稀，顫得太厲害，舅父一句話都不說就全部倒掉。我從那些倒掉的蛋撻學到的，比任何教導都多。",
      "五點半門口就有人排隊。大部分是在船廠做工的男人，六點鐘在街角搭巴士。他們買兩個蛋撻、一個菠蘿包，有時加一杯紙杯咖啡，站著邊吃邊等車。我先記住他們要什麼，後來才記住他們的名字。有一位先生每次都把剛好的硬幣疊成一座小塔放在櫃枱上。後來他忽然不來了，舅父四處打聽，才知道他傷了腰，於是我們每個星期六都送一盒麵包到他住的房間，直到他好起來為止。",
      "我在那裡做了十一年，直到結婚、生了大女兒。那間餅店早就沒有了，以前放焗爐的地方現在是一間手機店。但我的孫女，就是幫我錄這個故事的孫女，在家裡焗蛋撻的時候，我還是會用拇指幫她把酥皮壓進鐵模裡。條街忘記了，我的手還記得。",
    ],
  },
  s2: {
    body: [
      "In the summer of 1963 I was twelve, and Lincoln Square was the whole world. The courts were cracked concrete with chain nets that rang when the ball went through, and every evening in July we were out there until the lights went off. You did not just walk on and play. The older guys ran the court, and you had to earn your way in.",
      "Earning your way in meant chasing balls for a week. It meant standing on the side while they played full court, and running after every ball that bounced into Harrison Street before a car could flatten it. If you were lucky, somebody turned an ankle and they needed a fifth. I got my first real game that way, and I was so nervous I passed the ball every time it touched my hands. One of the big guys, Wilbur, finally told me in Cantonese that if I passed one more time he would sit me down for good. So I shot. I missed. But the next time I made it, and he slapped my back so hard I nearly fell over.",
      "There was a coach at the rec center, a quiet man who wore the same gray sweatshirt every day. He watched us from the bench by the fence and never said much. At the end of that summer he asked my father whether I could stay after school for practice. My father did not understand why anyone would play a game on purpose when there was homework, but the coach came to our apartment and talked to him over tea, and somehow my father said yes.",
      "That coach got me onto the high school team. I was not the best player, but I was the one who never stopped running, because Lincoln Square had taught me that. I still walk past the courts when I come to Chinatown for dim sum. The nets are nylon now and the lights stay on later. The kids there are better than we ever were, and they still make the little ones chase the balls.",
    ],
    bodyZh: [
      "一九六三年的夏天，我十二歲，林肯廣場就是我的全世界。球場是裂開的水泥地，籃網是鐵鏈做的，球一進網就「噹」一聲響。七月的每一個晚上，我們都在那裡打到熄燈為止。但你不能隨便走上去就打，球場是大哥哥們的地盤，你要靠自己爭取上場的資格。",
      "所謂爭取，就是先撿一個星期的球。他們打全場的時候，你就站在旁邊，球一彈出夏里遜街，你就要趕在汽車壓扁它之前追回來。運氣好的話，有人扭傷了腳，他們缺一個人，你就能補上。我第一場正式的比賽就是這樣來的。我緊張得每次一拿到球就馬上傳出去。後來一位叫偉伯的大哥哥用廣東話跟我說，再傳一次就叫我永遠坐在場邊。於是我投籃了，沒有進。但下一次進了，他拍我的背拍得太大力，我差點跌倒。",
      "康樂中心有一位教練，很少說話，每天都穿同一件灰色的運動衫。他坐在鐵絲網旁邊的長椅上看我們打球，從來不多說什麼。那個夏天結束的時候，他問我父親可不可以讓我放學後留下來練球。父親不明白，明明有功課要做，為什麼有人會特意去玩一個遊戲。但教練親自來到我們家，跟父親一邊飲茶一邊傾，不知怎的，父親竟然答應了。",
      "就是那位教練帶我進了高中校隊。我不是隊裡最好的球員，但我是那個永遠不停跑的人，因為林肯廣場教會了我。現在我每次回唐人街飲茶，都會經過那個球場。籃網已經換成尼龍的了，燈也開得比以前晚。那裡的孩子打得比我們當年好得多，但他們還是叫最小的那幾個去撿球。",
    ],
  },
  s3: {
    body: [
      "My father's herb shop was on Franklin, two doors from the corner, and it smelled like the inside of an old wooden box. When I was a young woman in the 1950s I sat behind the counter every afternoon, and I can still close my eyes and smell dried tangerine peel, licorice root, and something bitter that I never learned the name of.",
      "The walls were drawers, floor to ceiling, hundreds of them, each with a name brushed on a paper label. My father could find any drawer without looking. When a customer brought a prescription from the doctor upstairs, he read it once, folded it, and began pulling drawers open with one hand while the other held the brass scale. He weighed everything by the qian, a little at a time, tapping the pan with one finger until the beam was level. He said the scale was honest only if the man holding it was honest.",
      "Most of our customers were from Toishan, like us. They came for medicine, but they stayed to talk. An old man would sit on the stool by the window and ask my father whether he had heard anything from Sanhe or Duanfen, which village had flooded, whose son had sent money home, whose letter had not arrived. My father knew everyone's village and everyone's news. Sometimes I think the shop was more of a post office than a pharmacy. People read their letters aloud there because they could not read them alone.",
      "I learned the herbs from him, but I did not take over the shop. When he retired, the drawers were sold to a man from San Francisco. I kept only the brass scale, and it sits on my shelf now. The oral history fellow who is recording me asked if I could still use it. I put a coin on the pan for her and tapped it until it was level. My father would have said I was too slow.",
    ],
    bodyZh: [
      "我父親的藥材舖在富蘭克林街，離街角兩個門口，舖裡的氣味就像一個舊木箱的裡面。五十年代我還是個年輕女子，每天下午都坐在櫃枱後面。到現在我閉上眼睛，還聞得到陳皮、甘草，還有一種苦苦的、我一直不知道叫什麼名字的味道。",
      "整面牆都是抽屜，從地板一直到天花，幾百個，每一個都貼著用毛筆寫的紙條。父親不用看就能找到任何一個抽屜。客人拿著樓上醫師開的藥方進來，他看一遍就摺好，一隻手拉開抽屜，另一隻手拿著銅秤。他一錢一錢地秤，用一隻手指輕輕敲秤盤，直到秤桿平了為止。他說，秤是否公道，要看拿秤的人是否公道。",
      "我們的客人大多和我們一樣是台山人。他們來抓藥，但抓完藥都會留下來傾偈。有位老伯總是坐在窗邊的小凳上，問父親有沒有三合或者端芬的消息：哪條村淹了水，誰的兒子寄了錢回鄉，誰的信還沒有到。父親知道每個人的鄉下，也知道每個人的消息。有時我覺得那間舖頭與其說是藥材舖，不如說是郵局。很多人在那裡把家書讀出來，因為他們自己一個人讀不了。",
      "我跟父親學會了認藥材，但沒有接手那間舖。他退休的時候，那些抽屜賣給了一個從三藩市來的人。我只留下那把銅秤，現在就放在我家的架子上。幫我錄音的口述歷史研究員問我還會不會用，我就放一個硬幣在秤盤上，輕輕敲到秤桿平了給她看。如果父親在，一定會說我太慢了。",
    ],
  },
  s4: {
    body: [
      "Every Saturday morning, from first grade until I was fourteen, my mother drove me to Chinese school instead of letting me watch cartoons. I resented it for years. My English-speaking friends got to sleep in, and I got to sit in a classroom near the plaza on 9th Street copying characters until my hand cramped.",
      "I hated the brush calligraphy most of all. My characters always bled through the paper. The teacher, Mrs. Lau, would hold my sheet up to the window so the light came through the blots and say nothing, which was worse than yelling. My cousin was good at it, and his pages got pinned to the wall. Mine got folded into very small squares and hidden in my backpack.",
      "But Chinese school is where I met the guys I still eat dim sum with. There were four of us who sat in the back row, and at the break we would run down to the bakery for a bun and run back before the bell. We traded comics, we made up nicknames for the teachers, and once we got sent to the principal together for laughing during a dictation test. Thirty years later we have a group chat that is mostly photos of our kids and arguments about the Warriors, and we still meet on Sundays at the same restaurant on Webster.",
      "Now I have two kids of my own, and every Saturday I drive them to Chinese school in the plaza. They complain exactly the way I did. My daughter says nobody she knows speaks Chinese, and I tell her that her grandmother does, and that someday she will want to understand what her grandmother is saying about her. I do not know if that works. It did not work on me at her age. But sitting in the car waiting for them, I find I do not mind it. My characters still bleed through the paper. I sometimes practice anyway.",
    ],
    bodyZh: [
      "從一年級到十四歲，每個星期六早上，阿媽都不准我看卡通，而是開車送我去中文學校。那幾年我一直很不服氣。我那些講英文的朋友可以睡懶覺，我卻要坐在九街廣場附近的課室裡，抄寫中文字抄到手都抽筋。",
      "我最討厭的是毛筆字。我寫的字總是滲穿紙背。劉老師會把我的紙舉到窗前，讓陽光透過那些墨漬照進來，一句話都不說，這比罵我更難受。我表哥寫得很好，他的作品常常被貼在牆上；我的則被摺成很小很小的方塊，藏在書包裡。",
      "但我就是在中文學校認識了那班到現在還一起飲茶的朋友。我們四個坐在最後一排，小息時跑去餅店買個麵包，趕在鐘聲響前跑回來。我們交換漫畫，給老師改花名，有一次默書時一起笑出聲，被一同送去校長室。三十年後，我們有一個群組，裡面多數是孩子的照片和關於勇士隊的爭論，而且我們每個星期日還在韋布斯特街同一間酒樓見面。",
      "現在我自己也有兩個孩子，每個星期六我開車送他們去廣場的中文學校。他們抱怨的樣子跟我當年一模一樣。女兒說她認識的人沒有一個講中文，我告訴她嫲嫲講，而且總有一天她會想聽懂嫲嫲在說她什麼。我不知道這番話有沒有用，在她這個年紀，這番話對我也沒用。但坐在車裡等他們下課的時候，我發覺自己並不介意。我寫的字還是會滲穿紙背，但有時我還是會練一練。",
    ],
  },
  s5: {
    body: [
      "For thirty years my wife and I ran a roast meat shop on Harrison Street. Every morning at six the ducks had to be hanging in the window. That was the rule. If the window was empty at six, people would think we were closed, or worse, that something had happened to us.",
      "I got up at three. The pork bellies went in first, because they take the longest, and then the ducks and the soy sauce chickens. There were twelve steel hooks across the top of the window, and I can still tell you which hook was for what. The roast pork with the crackling skin hung on the left, where the morning sun hit it, because the skin shone like glass and people stopped on the sidewalk to look. My wife said I spent more time arranging the window than I spent talking to her. She was not wrong.",
      "By seven I was out with the deliveries. Almost every restaurant on the street bought from us: whole ducks for the banquet halls, char siu for the noodle shops, crispy pork for the dim sum places. I carried them in a wooden box on the back of a bicycle at first, and later in a van with no air conditioning. Many of the owners paid at the end of the month, some at the end of two months. We never wrote much down. We knew who owed what, and they knew we knew. In thirty years only one man never paid, and his restaurant closed the same year, so I did not hold it against him.",
      "When we retired, a young couple took over the shop for a few years, and then it became a tea shop. I walk past sometimes. The window is full of plastic cups now. I do not mind change, but I miss that window. Some mornings I still wake up at three and lie in bed listening for the oven.",
    ],
    bodyZh: [
      "我和太太在夏里遜街開了三十年燒臘舖。每天早上六點，燒鴨一定要掛在櫥窗裡，這是規矩。如果六點鐘櫥窗還是空的，人家會以為我們今天不開門，甚至以為我們出了什麼事。",
      "我每天凌晨三點起床。先放燒腩進爐，因為最花時間，然後是燒鴨和豉油雞。櫥窗頂上掛著十二個鐵鈎，到現在我還說得出哪個鈎掛什麼。脆皮燒肉掛在最左邊，早上的太陽剛好照到那裡，豬皮亮得像玻璃一樣，行人經過都會停下來看。太太說我花在擺櫥窗的時間，比跟她講話的時間還多。她說得一點也沒錯。",
      "七點鐘我就出去送貨。街上差不多每一間酒樓都跟我們入貨：酒席要整隻燒鴨，粉麵舖要叉燒，點心樓要燒肉。最初我用單車後面綁一個木箱送，後來換了一架沒有冷氣的貨車。很多老闆月尾才找數，有些兩個月才找一次。我們從來不怎麼記帳，誰欠多少，我們心裡有數，他們也知道我們心裡有數。三十年來只有一個人沒有找數，他的酒樓同一年就倒閉了，所以我也沒有怪他。",
      "我們退休後，一對年輕夫婦接手做了幾年，之後那裡變成了一間茶飲店。我有時會經過，櫥窗裡現在擺滿了膠杯。我不介意改變，但我懷念那個櫥窗。有些早上，我還是會凌晨三點醒來，躺在床上，好像在聽焗爐的聲音。",
    ],
  },
  s6: {
    body: [
      "My mother did tai chi at Madison Square Park every morning for twenty years before I ever joined her. I always said I was too busy. Then I retired in 2016, and the first Monday I had nothing to do, she knocked on my door at a quarter to seven and said, \"Now you are not busy.\" I have been going ever since.",
      "The group meets at seven, rain or shine, under the trees by the pavilion. There are about fifteen regulars, most of them older than me, and one radio. The radio belongs to Mr. Chan, who is ninety-one, and he carries it from his apartment every morning in a cloth bag. It plays the same cassette of music it has played for as long as anyone can remember. When the tape got stretched a few years ago and the music went slow and wobbly, we did the whole routine slow and wobbly for a week until his grandson found a new copy.",
      "What surprised me was not the tai chi. It was how the group takes care of itself. Everyone knows everyone's routine. If someone does not show up two mornings in a row, somebody walks over to their apartment. That's just how it works here. Last winter Mrs. Ho missed two days, and two of the ladies went to her building and found she had fallen and could not reach the phone. She was in the hospital for a week, and the whole group sent soup in shifts.",
      "My mother is eighty-nine now and does the routine sitting on the bench, moving only her arms. Nobody says anything about it. The radio still plays, and when we finish we stand around and talk about grandchildren, doctors, and which bakery has the best buns this month. I used to think the park was a place you passed through on the way to somewhere else. Now I think it is one of the reasons this neighborhood still feels like a neighborhood.",
    ],
    bodyZh: [
      "我加入之前，阿媽已經在麥迪遜廣場公園打了二十年太極。我總是說自己太忙。到了二〇一六年我退休，第一個什麼事都不用做的星期一，阿媽早上六點三刻來敲我的門，說：「現在你不忙了吧。」從那天起我就一直去。",
      "我們七點鐘集合，無論晴天還是下雨，地點就在涼亭旁邊的樹下。常客大約十五個，多數比我年紀大，只有一部收音機。收音機是九十一歲的陳伯的，他每天早上用一個布袋從家裡提過來，播的永遠是同一盒錄音帶，大家都記不清播了多少年。幾年前那盒帶拉長了，音樂變得又慢又走音，我們就跟著又慢又走音地打了一個星期，直到他的孫子找來一盒新的。",
      "令我意外的不是太極本身，而是大家怎樣互相照顧。每個人都知道每個人的習慣。如果有人連續兩個早上沒有來，就一定有人走去他家看看。這裡就是這樣。去年冬天何太連續兩天沒來，兩位太太去她的大廈找她，發現她跌倒了，夠不著電話。她住了一個星期醫院，整組人輪流給她送湯。",
      "阿媽今年八十九歲了，現在坐在長椅上打，只動雙手。沒有人說什麼。收音機依然在播，打完之後大家站著聊孫兒、聊醫生，聊這個月哪間餅店的麵包最好吃。我以前以為公園只是去別處時經過的地方；現在我覺得，它正是這個社區仍然像一個社區的原因之一。",
    ],
  },
  s7: {
    body: [
      "I came to Oakland from Guangzhou in 2008, when I was eighteen. My aunt had a room for me and a promise that she knew someone who needed help. That someone was the owner of a grocery on 8th Street, a man from Hong Kong who looked at me for about five seconds and said I could start tomorrow at seven.",
      "When I first arrived I could not say a single sentence in English, and my Cantonese was the Cantonese of a Guangzhou student, which the old customers thought was very funny. I stocked shelves, unloaded the trucks in the alley, and stacked bok choy into pyramids on the sidewalk tables. The owner taught me Cantonese the way the street speaks it, the slang, the jokes, how to bargain without insulting anyone. The customers taught me English, mostly by pointing. A woman who worked at the hospital came in every Tuesday and made me say the name of everything in her basket before she paid. Bitter melon. Tofu. Ginger. Oyster sauce. After a year I could speak a little of both.",
      "The work was hard. In summer the back room was like an oven, and in winter my hands were red from the cold water we used to wash the vegetables. But the owner fed me lunch every day, rice with whatever was not going to sell, and on Lunar New Year he gave me a red envelope like I was his nephew. When I told him I wanted to go to community college at night, he changed my hours so I could leave at four.",
      "I work in an office downtown now, and I speak English every day. But when I go back to 8th Street, the shop is still there, run by his son, and the son still calls me by the nickname his father gave me. I always buy the bok choy, and I always check whether the pyramid is straight. Usually it is not, so I fix it.",
    ],
    bodyZh: [
      "二〇〇八年，我十八歲，從廣州來到奧克蘭。姑媽給了我一個房間，還說她認識一個需要人手的人。那個人是八街一間雜貨店的老闆，香港人，他看了我大概五秒鐘，就說我明天七點可以開工。",
      "剛來的時候，我一句英文都不會說，我的廣東話是廣州學生的廣東話，老街坊們都覺得很好笑。我負責上貨、在後巷卸貨車，把白菜在門口的檯上堆成金字塔。老闆教我街坊講的廣東話：俚語、笑話，還有怎樣講價又不得罪人。客人就教我英文，多數是靠指著東西教。有一位在醫院工作的太太，每個星期二都來，付錢之前一定要我把她籃子裡每樣東西的英文名字講出來：苦瓜、豆腐、薑、蠔油。一年下來，兩種語言我都學會了一點。",
      "工作很辛苦。夏天後面的倉庫像焗爐一樣熱，冬天洗菜用的冷水把我的手凍得通紅。但老闆每天都請我吃午飯，白飯配那些快要賣不出去的菜；農曆新年他給我利是，當我是他的姪子一樣。我跟他說想晚上去讀社區大學，他就幫我改了更，讓我四點可以走。",
      "我現在在市中心的辦公室工作，每天都講英文。但每次回到八街，那間店還在，現在由他的兒子打理，他兒子還是用他父親給我改的花名叫我。我每次都買白菜，也每次都看看那座金字塔堆得正不正。通常都不正，於是我就幫他擺好。",
    ],
  },
  s8: {
    body: [
      "We came in 1952, my father, my mother and I. I was twelve. My older brother had to stay behind with my grandmother because of the papers, and for three years I set a place for him at the table in my mind. The first place my father took us, before we even found a room, was the family association hall on Harrison Street.",
      "New people always went to the association first. There was an old man at the desk downstairs who kept a notebook of every room for rent and every job that needed hands: dishwashing, sewing, laundry, the canneries in summer. He knew which landlords were fair and which ones would cheat you. Within a week my father had work at a restaurant kitchen, and we had two rooms on the third floor of a building on 8th Street, with a shared bathroom down the hall.",
      "Upstairs at the association there were always mahjong tables going. You could hear the tiles clattering from the street. The men played and smoked and argued about politics and home, and the children ran around underneath the tables, and nobody told us to be quiet. On Sundays the women cooked in the back kitchen, and on festival days there were long tables of food and the old men gave red envelopes to every child with the right surname, whether they knew you or not.",
      "When my brother finally arrived in 1955, the association held a banquet for him. I remember my mother crying the whole time and my father pretending he had something in his eye. My brother was fifteen and very thin and did not know anyone, and every uncle in the room stood up and toasted him. My son, who is recording this for me, has heard this story many times. But I want it written down, because the hall is quieter now and the young people do not know what it was for.",
    ],
    bodyZh: [
      "我們一九五二年來美國，爸爸、媽媽和我，那年我十二歲。哥哥因為證件的問題，要留在鄉下跟嫲嫲住。那三年裡，我心裡總是在飯桌上為他留一個位。我們到埗之後，還沒有找到住的地方，爸爸第一個帶我們去的地方，就是夏里遜街的宗親會館。",
      "新來的人第一站一定是會館。樓下的桌子後面坐著一位老伯，他有一本簿子，記下了每一間出租的房和每一份請人的工：洗碗、車衣、洗衣館，夏天還有罐頭廠。他知道哪個業主公道，哪個業主會呃你。不到一個星期，爸爸就在一間酒樓的廚房找到工作，我們也在八街一幢樓的三樓租到兩個房間，廁所要跟走廊上的人共用。",
      "會館樓上總是有幾枱麻雀在打，在街上都聽到洗牌的聲音。男人們一邊打牌一邊抽煙，爭論政治和家鄉的事，孩子們在枱底下跑來跑去，從來沒有人叫我們安靜。星期日女人們在後面的廚房煮飯；到了節日，長枱上擺滿食物，老人家給每一個同姓的孩子派利是，認不認識你都照派。",
      "一九五五年，哥哥終於來了，會館為他擺了一場酒席。我記得媽媽從頭哭到尾，爸爸假裝眼睛入了沙。哥哥那年十五歲，瘦瘦的，一個人都不認識，但全場每一位叔伯都站起來向他敬酒。幫我錄音的兒子已經聽過這個故事很多遍了，但我想把它寫下來，因為現在會館靜了很多，年輕人已經不知道它從前是做什麼用的。",
    ],
  },
  s9: {
    body: [
      "Everybody remembers the year it rained on Streetfest. It was supposed to be sunny. The forecast said sunny, the organizers said sunny, and we had spent two days putting up booths along 9th Street. Then around eleven in the morning the sky turned the color of a wok lid and it just opened up.",
      "I was volunteering at the information booth that year, which meant I had a clipboard, a folding table, and a box of paper maps that turned to pulp in about four minutes. People ran in every direction. The vendors grabbed whatever they could carry, the fish ball skewers and the jade bracelets and the stacks of calendars, and dragged it all under the covered walkway at the plaza. For a while it was chaos. Then somebody started selling umbrellas from a cart, and somebody else started selling hot soy milk, and the whole festival just squeezed itself under one roof and kept going.",
      "The lion dance was scheduled for two o'clock, and nobody thought it would happen. But at two o'clock the drums started. The lion came down the middle of 9th Street in the pouring rain, two young guys from the kung fu school underneath it, and by the end the lion's head was so full of water it was dripping out of its mouth. The drums kept going. Nobody went home. People came out from under the walkway and stood in the rain to watch, and when the lion jumped up to take the lettuce hanging from the second floor, the cheer was the loudest sound I have ever heard on that street.",
      "I have been to every Streetfest since, and most of them were sunny and perfectly nice. I do not remember them as well. Every year somebody at the booth says, \"Remember the rain year?\" and everybody does.",
    ],
    bodyZh: [
      "每個人都記得華埠街會落大雨的那一年。本來應該是晴天的，天氣預報說晴天，主辦單位也說晴天，我們花了兩天時間在九街沿路搭好攤位。誰知道早上十一點左右，天空變成鑊蓋一樣的顏色，然後大雨就傾盆而下。",
      "那年我在詢問處做義工，手上有一個文件夾、一張摺枱，還有一盒紙本地圖，不到四分鐘就全部濕成紙漿。大家四散奔逃，攤販們能拿多少就拿多少：魚蛋串、玉鐲、一疊疊的月曆，全部拖到廣場有蓋的走廊下面。有一陣子亂成一團。後來有人推著車賣雨傘，又有人開始賣熱豆漿，整個街會就這樣擠到同一個屋簷下，繼續熱鬧下去。",
      "舞獅原定下午兩點，沒有人以為還會舉行。但兩點正，鑼鼓聲響起來了。獅子在滂沱大雨中從九街正中間走過來，獅頭下面是兩個國術館的年輕人。到最後獅頭裡面積滿了水，從獅子的嘴巴滴出來。鑼鼓沒有停，也沒有人回家。大家從走廊底下走出來，站在雨中看。獅子跳起來採二樓掛下來的生菜時，那一下歡呼聲，是我在那條街上聽過最響的聲音。",
      "之後的每一屆街會我都有去，大部分都是晴天，都很好，但我反而記得不太清楚。每年在攤位上總有人問：「記不記得落雨那一年？」每個人都記得。",
    ],
  },
  s10: {
    body: [
      "Our flat on 7th Street had three rooms and a kitchen we shared with the family next door. My parents moved in in 1981, when I was six, and they lived there for forty years. I grew up thinking every building had two families cooking in one kitchen, and that every kitchen had two rice cookers side by side on the counter, one with a blue lid and one with a red one.",
      "The Leungs next door had three kids, and with me and my sister that made five of us in two flats. We did homework at the kitchen table, and whichever mother was cooking checked our math. Mrs. Leung was better at math than my mom, so we always tried to time it for her shift. On hot nights the doors stayed open and the whole floor sounded like one big apartment: the TV from the Wongs, mahjong from the end of the hall, somebody's radio playing Cantonese opera.",
      "In 2021 a letter came saying the building would be sold and taken down for the new construction by the station. My mother kept that letter in the drawer with our passports. She read it every night for a month, like it might say something different if she read it enough times. My father did not read it at all. He just started fixing things: the hinge on the cabinet, the leak under the sink, the crack in the window frame. I asked him why, if they were tearing it down. He said he did not want to leave it broken.",
      "My parents live in an apartment in San Leandro now. It has its own kitchen, and only one rice cooker. My mother says it is too quiet. When the campaign put up the QR codes on the new building, I scanned the one closest to where our window used to be, and I recorded this standing on the sidewalk. I wanted the story to live at the address, even if we don't.",
    ],
    bodyZh: [
      "我們在七街的單位有三個房間，廚房跟隔壁那家人共用。爸媽一九八一年搬進去，那年我六歲，他們在那裡住了四十年。我從小以為每幢樓都是兩家人在同一個廚房煮飯，每個廚房的檯面上都並排放著兩個電飯煲，一個藍色蓋，一個紅色蓋。",
      "隔壁梁家有三個孩子，加上我和妹妹，兩個單位一共五個孩子。我們在廚房的飯桌上做功課，哪位媽媽在煮飯，就由哪位媽媽幫我們檢查數學。梁太的數學比我媽好，所以我們總是算準時間等她煮飯時才做。熱天的晚上，各家的門都開著，整層樓聽起來就像一個大單位：黃家的電視聲、走廊盡頭的麻雀聲，還有不知誰家收音機在播粵劇。",
      "二〇二一年來了一封信，說這幢樓會被賣掉，拆掉來建車站旁邊的新大樓。媽媽把那封信和我們的護照一起放在抽屜裡，一個月裡每晚都拿出來讀一遍，好像讀多幾次，信上的字就會變。爸爸一次都沒有讀，他只是開始修東西：櫃門的鉸、洗手盆下面的漏水、窗框上的裂縫。我問他既然都要拆了，為什麼還要修。他說他不想留下一個壞了的地方。",
      "爸媽現在住在聖利安住的一個單位，有自己的廚房，只有一個電飯煲。媽媽說太靜了。這個活動在新大樓貼出二維碼之後，我掃了最接近我們舊窗口的那一個，就站在行人路上錄下這個故事。就算我們已經不住在那裡，我也想讓這個故事留在那個地址。",
    ],
  },
  s11: {
    body: [
      "I ran the corner store by the station block for twenty-five years. It was a small place: cigarettes, lottery tickets, instant noodles, soy sauce, bottled water, the newspaper in Chinese and in English, and a fridge of soft drinks that hummed so loudly you had to raise your voice near it. I opened at seven and closed at nine, every day except the first day of the New Year.",
      "Most of my customers were old people from the buildings around me. They came every day, not because they needed something every day but because it was somewhere to go. Mrs. Fong bought one orange at a time so she would have a reason to come back tomorrow. I kept a stool by the counter for whoever wanted to sit, and I knew whose daughter was in Sacramento and whose son had not called.",
      "When the construction started, the workers became my customers too. At first I did not like them, because they were the ones taking our street apart. But they came in every morning for coffee and egg sandwiches, and they were polite, and one of them, a young man from Fresno, asked me to teach him how to say thank you in Toishanese. He said it wrong every day for a year. On my last week he brought me a card signed by the whole crew.",
      "On the last day I did not cry. I packed up all the goods, gave the noodles and the water to the people in my building, wiped down the counter one last time, locked the door, and walked home. Then I cried. My daughter wanted me to come live with her in Daly City, and now I do. It is very nice there and very quiet. Sometimes I take the train back and stand where the store was. The fridge was right there. You could hear it from the sidewalk.",
    ],
    bodyZh: [
      "我在車站街區開了二十五年士多。地方很小：香煙、彩票、即食麵、豉油、樽裝水、中文和英文報紙，還有一個汽水雪櫃，嗡嗡聲大到你站在旁邊說話都要提高聲音。我每天早上七點開門，晚上九點關門，除了年初一，一年到晚都開。",
      "我的客人大多是附近幾幢樓的老人家。他們每天都來，不是因為每天都要買東西，而是因為那是一個可以去的地方。方太每次只買一個橙，這樣明天就有理由再來。我在櫃枱旁邊放了一張凳，誰想坐就坐。我知道誰的女兒在沙加緬度，誰的兒子很久沒有打電話來。",
      "工程開始之後，那些建築工人也變成了我的客人。起初我不喜歡他們，因為就是他們在拆我們的街。但他們每天早上來買咖啡和雞蛋三文治，很有禮貌。其中一個從佛雷斯諾來的年輕人，叫我教他用台山話講「多謝」。他講錯了整整一年。我最後一個星期，他拿來一張全組工人都簽了名的卡。",
      "最後那一天我沒有哭。我把所有貨物執好，即食麵和水送給我那幢樓的街坊，最後抹一次櫃枱，鎖門，行返屋企，然後才哭。女兒想我搬去戴利市跟她住，現在我就住在那裡。那裡很好，也很靜。有時我會坐火車回來，站在士多以前的位置。雪櫃就在那裡，以前你在行人路上都聽得到它的聲音。",
    ],
  },
  s12: {
    body: [
      "When my parents left 7th Street, they had forty years of things to decide about and about three weeks to decide. Most of it they gave away. The furniture went to a church, the clothes went to my cousins, the dishes went to the neighbors who were moving to a smaller place. What came with them to San Leandro fit in the back of my car and one rented van, and I think about that list a lot.",
      "First, the rice cooker. Not the new one my sister bought them for Christmas, which is still in its box, but the old one with the red lid and the cracked handle, the one they bought the year they moved in. My mother said the new one makes the rice too soft. Second, the ancestor tablet from the shelf above the kitchen door, which my father wrapped in a red cloth and carried on his lap in the front seat the whole way, both hands on it, like he was holding a sleeping baby.",
      "Third, my father's tools. He was a machinist for thirty years, and his tools were in a green metal box that weighed about as much as I did as a kid. He has not used most of them in a decade, but he packed them first, before the clothes. Fourth, and this is the one everyone in the family laughs about, a jar of preserved lemons that had been sitting on the windowsill since before I was born. The lemons were older than me. My dad wrapped the jar in three towels and would not let anyone else carry it.",
      "The jar is on the windowsill in San Leandro now. The light there comes from a different direction, and my mother says the lemons will taste different. I asked her if she is ever going to open it. She said, \"When someone is sick.\" That is what they were always for. A spoonful in hot water for a sore throat. Forty years, and nobody was ever sick enough.",
    ],
    bodyZh: [
      "爸媽離開七街的時候，有四十年的東西要決定去留，卻只有三個星期時間。大部分都送了人：傢俬給了教會，衣服給了表兄弟姊妹，碗碟給了要搬去更小地方的鄰居。最後跟他們去聖利安住的，只裝滿了我的車尾箱和一架租來的貨車。我常常想起那張清單。",
      "第一，電飯煲。不是妹妹聖誕節送給他們的那個新的，那個到現在還在盒子裡，而是那個紅色蓋、手柄有裂痕的舊電飯煲，他們搬進來那年買的。媽媽說新的那個煮出來的飯太軟。第二，廚房門頂架上的祖先牌位。爸爸用一塊紅布包好，整段路都把它放在前座的大腿上，兩隻手扶著，好像抱著一個熟睡的嬰兒。",
      "第三，爸爸的工具。他做了三十年機械技工，工具放在一個綠色的鐵箱裡，重量差不多等於我小時候的體重。大部分工具他已經十年沒用過了，但他最先收拾的就是它們，比衣服還早。第四，也是全家人都拿來說笑的那一樣：窗台上一罐鹹檸檬，從我出生前就放在那裡。那些檸檬比我年紀還大。爸爸用三條毛巾把那個罐包起來，不准任何人幫他拿。",
      "那罐檸檬現在放在聖利安住的窗台上。那裡的陽光從另一個方向照進來，媽媽說檸檬的味道會不一樣。我問她到底會不會打開它。她說：「有人病的時候。」那罐檸檬一直都是為了這個：喉嚨痛的時候，舀一匙放在熱水裡。四十年了，從來沒有人病到要用它。",
    ],
  },
  s13: {
    body: [
      "I was the family translator by second grade. Bank, doctor, landlord, all of it. My grandparents raised me while my parents worked double shifts, and their English was mostly numbers and the names of bus stops. So when the landlord came about the heater, or the pharmacist asked about allergies, I stood between the grown-ups and said each sentence twice, once in each direction.",
      "I did not always know the words. I remember trying to explain the word \"deductible\" to my grandmother at the dentist's office when I was eight, and I said it was a kind of tax for teeth, which is honestly not that far off. I got very good at reading faces, because when you do not know a word you can still tell whether the person is worried. The doctors talked to me like I was an adult. Then I went back to Lincoln Elementary and was a kid again.",
      "Recess at Lincoln was the best part of every day. Our school was right next to the park, and at recess we were allowed to play on the edge of it, and it felt like the whole neighborhood was ours. We played a version of tag that had rules nobody outside our grade understood. The lunch ladies spoke Cantonese and slipped us extra orange slices. My grandmother waited at the gate every afternoon at three with a bun in a paper bag, and she never once was late.",
      "After school I went to the program in the park, where college students helped us with homework and taught us to play chess. One of them told me that translating for my family was a real skill, not just a chore, and I had never thought of it like that. Now I am the college student. I volunteer at the same after-school program twice a week, and some of the kids are translators too. I tell them what she told me.",
    ],
    bodyZh: [
      "我二年級就做了全家的翻譯。銀行、醫生、業主，全部都由我來。爸媽都要做兩份工，是爺爺嫲嫲把我帶大的，他們的英文大多只是數字和巴士站的名字。所以業主上門說暖爐的事，或者藥劑師問有沒有敏感，我就站在大人中間，每句話都要講兩次，一來一回。",
      "我不是每個字都懂。我記得八歲那年在牙醫診所，要向嫲嫲解釋「自付額」是什麼，我說那是一種「牙齒稅」，老實說也差不太遠。我學會了看人的臉色，因為就算你不懂某個字，你也看得出對方是不是在擔心。醫生跟我說話的語氣就像跟大人說話一樣。然後我回到林肯小學，又變回一個小孩。",
      "林肯小學的小息是每天最開心的時候。學校就在公園旁邊，小息時我們可以在公園邊上玩，感覺整個社區都是我們的。我們玩一種捉人遊戲，規矩只有我們那一級的人才懂。飯堂的阿姨講廣東話，會偷偷多給我們幾片橙。每天下午三點，嫲嫲都拿著一個紙袋裝的麵包在校門口等我，她一次都沒有遲到過。",
      "放學後我去公園的課後班，有大學生幫我們做功課，教我們下國際象棋。其中一位跟我說，替家人翻譯是一種真正的本領，不只是一件苦差，我從來沒有這樣想過。現在輪到我做大學生了。我每星期兩次在同一個課後班做義工，有些孩子也是家裡的翻譯。我把她當年跟我說的話告訴他們。",
    ],
  },
  s14: {
    body: [
      "We lived across the hall from the Tse family for nineteen years, in a building on the station block that is not there anymore. When we moved in, in 1989, my wife was pregnant with our second child and I was working nights at a restaurant in San Francisco. Mrs. Tse knocked on our door the first week with a plate of turnip cake and said, in a voice that did not leave room for discussion, that if we ever needed someone to watch the kids, she was home.",
      "We needed it almost every day. My wife worked mornings, I worked nights, and there was always a gap in the middle of the afternoon. Our kids would cross the hall after school and stay at the Tses' until one of us came home. Mrs. Tse fed them, made them do homework, and taught my daughter to fold dumplings. My son called her Second Mother until he was ten. I do not think we ever paid her. I do not think she would have taken it.",
      "In that building, whoever was sick, there would be a pot of soup outside their door. Nobody had to say anything; everybody knew. When my wife had pneumonia, there was soup for two weeks, a different soup every day, and we never found out who made half of them. When Mr. Tse had his surgery, my wife made the soup. That is how it was. You did not keep accounts.",
      "The building was sold in 2008, and everyone scattered. We went to the Laurel district, the Tses went somewhere in Richmond, and we lost touch, which still makes me ashamed. Then last year my daughter found Mrs. Tse's granddaughter through the internet. We went to visit. Mrs. Tse is ninety-three now and does not remember much, but when my daughter sat down next to her and started folding dumplings, she reached over and fixed the pleats without a word.",
    ],
    bodyZh: [
      "我們和謝家做了十九年對門鄰居，那幢樓在車站街區，現在已經不在了。一九八九年我們搬進去的時候，太太懷著第二個孩子，我在三藩市一間酒樓做夜班。第一個星期，謝太就拿著一碟蘿蔔糕來敲門，用一種不容商量的語氣說，如果我們需要有人看孩子，她都在家。",
      "我們幾乎每天都需要。太太做早班，我做夜班，下午中間總有一段時間沒人在家。孩子放學後就過對面，在謝家待到我們其中一個回來。謝太餵他們吃飯，督促他們做功課，還教我女兒包餃子。我兒子到十歲前都叫她「二媽」。我們好像從來沒有給過她錢，我想她也不會收。",
      "在那幢樓，邊個病咗，門口就會有一煲湯，唔使講，大家都知。太太患肺炎那次，兩個星期每天都有湯，每天都不同，其中一半我們到現在都不知道是誰煲的。謝生做手術的時候，就輪到我太太煲湯。那時就是這樣，大家不計數的。",
      "二〇〇八年那幢樓賣了，大家四散。我們搬去勞雷爾區，謝家搬去列治文，之後就失去了聯絡，到現在想起來我還覺得慚愧。直到去年，女兒在網上找到了謝太的孫女。我們去探望她。謝太今年九十三歲，很多事都不記得了。但女兒坐在她旁邊開始包餃子的時候，她伸手過來，一句話都沒說，就幫女兒把餃子的摺捏好。",
    ],
  },
  s15: {
    body: [
      "Every autumn for twenty years, I baked mooncakes for every family in my building on Alice Street. Thirty-something households, four mooncakes each. I started a week before the Mid-Autumn Festival and baked until midnight every night, and my whole apartment smelled of lotus seed paste and egg yolk until Christmas.",
      "It started by accident. The first year I lived there, I made a small batch for my own family in the oven in the basement laundry room, which was the only oven big enough for my molds. The smell went up the stairwell, and by the time I carried the trays back up, three neighbors were standing in the hall asking what it was. So the next year I made more. And the next year more. By the end I had a list taped inside my cupboard: which family liked salted yolk, which ones wanted no yolk, which grandmother could only eat the soft ones with no seeds.",
      "The best part was delivering them. I put each set of four in a red box and went door to door on the night of the festival. People invited me in for tea, so by the top floor I had drunk about twenty cups and could not sleep until dawn. Children who were small when I started grew up and brought their own children to the door to say thank you to Grandma Fong.",
      "Then the building was sold to new owners, and one autumn there was a notice on the laundry room door saying the oven was for tenant laundry purposes only and should not be used for cooking. I read it twice. I did not argue; I did not know how. That year I bought mooncakes from the bakery on Webster and put them in my red boxes, and I think everyone knew, but nobody said anything. My granddaughter says we should bake them together this year in her kitchen. Four for every family. We are going to need a lot more boxes.",
    ],
    bodyZh: [
      "二十年來，每年秋天，我都為愛麗絲街那幢大廈的每一戶人家焗月餅。三十幾伙人，每伙送四個。我在中秋節前一個星期開始焗，每晚焗到半夜，整個單位的蓮蓉和鹹蛋黃味一直留到聖誕節。",
      "這件事開始得很偶然。搬進去的第一年，我在地庫洗衣房的焗爐給自己家人焗了一小批，因為只有那個焗爐夠大放得下我的餅模。香味沿著樓梯一直飄上去，我捧著焗盤回到樓上時，已經有三個鄰居站在走廊問我焗什麼。所以第二年我焗多一點，第三年再多一點。到最後，我在櫃門裡面貼了一張清單：哪一家喜歡雙黃，哪一家不要蛋黃，哪一位婆婆只能吃軟身、沒有瓜子仁的。",
      "最開心的是送月餅。我把每四個月餅放進一個紅盒，中秋節晚上逐家逐戶去送。每家都請我進去飲茶，所以送到頂樓時，我已經飲了差不多二十杯茶，結果一直到天光都睡不著。我剛開始送月餅時還很小的孩子，後來長大了，又帶著他們自己的孩子來門口跟「方婆婆」說多謝。",
      "後來大廈賣給了新業主。有一年秋天，洗衣房門上貼了一張通告，說焗爐只供住戶洗衣用途，不得用來煮食。我讀了兩遍，沒有爭辯，也不知道怎樣爭辯。那年我在韋布斯特街的餅店買了月餅，放進我的紅盒裡。我想大家都知道，但沒有人說什麼。孫女說今年我們應該一起在她家的廚房焗。每家四個，我們要準備多很多紅盒才夠。",
    ],
  },
  s16: {
    body: [
      "My first paycheck came from delivering Chinese newspapers before school. I was eleven, and the route belonged to my older cousin, who passed it down to me when he got a job at the hardware store. It paid twelve dollars a week, which in 1989 felt like I owned a small country.",
      "The papers came in a bundle at the corner of 8th and Webster at five thirty, tied with plastic string that cut into your fingers. I had a canvas bag my mother sewed for me with my name on the strap in Chinese, and I folded each paper into thirds and walked the route the same way every morning: down Webster, across to Harrison, back up Franklin, and finish at the bakery, where the owner gave me a pineapple bun if any were broken. There were always broken ones. I am not sure they were really broken.",
      "Most of my customers were shops. I left the paper inside the door of the herb shop, the jeweler, the barber, the grocery, the noodle shop. The shop owners tipped in candy instead of money. The herb shop guy always gave me those haw flakes, the little pink discs in paper rolls, and by the end of the year I had a shoebox full of them under my bed. The barber gave me White Rabbit candies and told me to study hard so I would not end up cutting hair, and then laughed every time like it was a new joke.",
      "And then there was the dog on Harrison. It lived behind a gate at the laundry, a little brown dog with a very big opinion of itself, and it barked at me every single morning for two years. It never once got out, but I ran that block every time anyway. My kids think this is the funniest part of the story. When we walk down Harrison now, they still bark at the gate for me.",
    ],
    bodyZh: [
      "我人生第一份薪水，是上學前派中文報紙賺來的。那年我十一歲，派報路線本來是表哥的，他去了五金舖打工，就把路線交給我。一個星期十二元，在一九八九年，我覺得自己好像擁有一個小國家。",
      "每天早上五點半，報紙一大綑放在八街和韋布斯特街的街角，用膠繩綁著，勒得手指很痛。阿媽給我縫了一個帆布袋，帶子上用中文繡了我的名字。我把每份報紙摺成三摺，每天走同一條路線：沿韋布斯特街落去，橫過夏里遜街，再沿富蘭克林街上來，最後在餅店收工。如果有烘爛了的菠蘿包，老闆就送我一個。每天都有烘爛的，我到現在都不肯定它們是不是真的爛了。",
      "我的客人大部分是商舖。我把報紙放在藥材舖、金舖、理髮舖、雜貨店、粉麵舖的門口裡面。店主們用糖果代替小費。藥材舖的老闆總是給我山楂餅，就是用紙包成一條條的粉紅色小圓片，到年底我床底下有一整個鞋盒都是山楂餅。理髮師給我大白兔糖，叫我要用心讀書，不然將來就要像他一樣剪頭髮，然後每次都哈哈大笑，好像第一次講這個笑話一樣。",
      "還有夏里遜街那隻狗。牠住在洗衣館的鐵閘後面，是一隻自以為很威風的啡色小狗，兩年來每天早上都對著我吠。牠一次都沒有走出來過，但我每次經過那一段還是用跑的。我的孩子覺得這是整個故事最好笑的部分。現在我們一起走過夏里遜街，他們還會替我對著那道閘吠回去。",
    ],
  },
  s17: {
    body: [
      "I was seventeen in 1973 when my father took me to the jewelry shop on Franklin Street and told the owner I would work hard and talk little. The second part was not true, but the owner took me anyway. For the first six months I swept the floor, polished the glass cases, and watched.",
      "The heart of the shop was a small gold scale in a glass box, so sensitive that you had to close the box before you weighed anything or your breath would move the needle. Gold was sold by weight, and the owner weighed every piece in front of the customer and wrote the number on a red card. He said the customer must always see the needle. Trust was the real thing we sold, and the gold just came with it.",
      "Most of our big sales were wedding sets. A mother would come in with her daughter a few months before the wedding to choose the dragon and phoenix bangles, the necklace, the earrings, the rings. They would sit for an hour drinking tea, trying everything on, arguing gently about the price. The mother usually cried a little. The daughter usually pretended not to notice. When I finally was allowed to weigh a wedding set myself, my hands shook so much the owner had to hold my wrist.",
      "What I remember most is that the families came back. A woman who bought a pair of dragon and phoenix bangles in 1974 came back in 1998 with her daughter, who was getting married, and the owner remembered which case the first pair came from. Then the granddaughter. I left the shop to open my own business with my wife, but I used to stop by, and the owner, who was very old by then, would call me over and say, \"Look, the third generation.\" The shop closed in 2015. I still have the red card from the first set I ever weighed.",
    ],
    bodyZh: [
      "一九七三年，我十七歲，父親帶我去富蘭克林街的金舖，跟老闆說我會勤力做事、少講說話。後半句不是真的，但老闆還是收了我。頭六個月，我只是掃地、抹玻璃櫃，然後在一旁看。",
      "金舖的心臟是一把放在玻璃箱裡的小金秤，靈敏到秤東西之前一定要關好箱門，否則你呼一口氣，指針都會動。金是按重量賣的，老闆每一件都當著客人的面秤，把數字寫在一張紅卡上。他說一定要讓客人看見指針。我們真正賣的是信用，金只是附帶的。",
      "我們最大的生意是嫁妝。婚禮前幾個月，母親會帶著女兒來揀龍鳳鈪、頸鏈、耳環和戒指。她們會坐上一個鐘頭，一邊飲茶一邊逐件試戴，溫溫和和地講價。母親通常會哭一點，女兒通常會假裝看不見。後來我終於可以自己秤一整套嫁妝，雙手抖得很厲害，老闆要扶著我的手腕。",
      "我記得最清楚的，是那些家庭會回來。一位一九七四年買了一對龍鳳鈪的太太，一九九八年帶著準備出嫁的女兒回來，老闆還記得第一對是從哪個櫃拿出來的。後來又輪到孫女。我後來離開金舖，跟太太自己做生意，但常常回去探望。那時老闆已經很老了，他會叫我過去說：「你看，第三代了。」金舖在二〇一五年結業。我第一次秤的那套嫁妝的紅卡，到現在還在我身邊。",
    ],
  },
  s18: {
    body: [
      "On Sundays when I was a girl, after church and before dinner, my parents and I walked from Chinatown to Lake Merritt. It was the only day of the week my father did not work, and he liked to walk slowly, with his hands behind his back, nodding at everyone. My mother carried a paper bag of stale bread from the bakery for the ducks.",
      "We always went the same way. Down 8th Street, then a turn, and then we cut through the alley behind the bakery, which came out near where the station is. The alley was narrow and smelled of flour and wet cardboard, and there was a cat that lived on top of the garbage bins and let only my mother pet it. At the other end you could already see the trees by the lake, and I would run the last part to get to the water first.",
      "At the lake my father sat on a bench and read the Chinese newspaper while my mother and I fed the ducks. She had rules. Small pieces only. Never throw the bread at the geese, because they would chase you. Save some for the ducks at the far end, because they were shy and never got any. After an hour we walked back the same way, and my father bought each of us a cup of hot soy milk from a stall on Webster that is not there anymore.",
      "I still walk to the lake on Sundays. My father has passed and my mother walks with a cane now, so we drive. But sometimes I walk the old route alone, and last month I found that the alley behind the bakery is a fence now, with signs about the construction and a picture of the new building on it. I stood there for a while. Then I walked around the long way. It takes six minutes longer. I recorded this so someone would know the shortcut was there.",
    ],
    bodyZh: [
      "小時候，每個星期日上完教會、還未吃晚飯之前，爸媽都會帶我從唐人街散步到梅里特湖。那是爸爸一個星期裡唯一不用上班的一天，他喜歡慢慢地走，雙手放在背後，跟每一個遇到的人點頭。媽媽提著一個紙袋，裡面是從餅店拿來的隔夜麵包，用來餵鴨子。",
      "我們每次都走同一條路。沿著八街走下去，轉個彎，然後穿過餅店後面的小巷，出口就在現在車站附近。那條巷很窄，有一股麵粉和濕紙皮的味道，有一隻貓住在垃圾桶上面，只讓媽媽摸牠。在巷子的另一頭已經看得見湖邊的樹，我總是跑完最後一段，要第一個到水邊。",
      "到了湖邊，爸爸坐在長椅上看中文報紙，我和媽媽去餵鴨子。媽媽有她的規矩：只可以掰小塊；絕對不要把麵包丟給鵝，不然牠們會追你；要留一些給最遠那邊的鴨子，因為牠們怕醜，總是吃不到。一個鐘頭後我們沿原路回去，爸爸會在韋布斯特街的一個小檔給我們每人買一杯熱豆漿，那個小檔現在已經沒有了。",
      "我現在每個星期日還是會去湖邊。爸爸已經過身了，媽媽現在要扶拐杖，所以我們開車去。但有時我會一個人走那條舊路。上個月我發現餅店後面那條小巷已經變成了一道圍欄，上面掛著工程的告示和新大樓的圖片。我在那裡站了一會兒，然後繞遠路走過去，要多走六分鐘。我錄下這個故事，是想讓人知道那裡曾經有一條捷徑。",
    ],
  },
};
