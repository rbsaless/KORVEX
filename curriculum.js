// KORVEX · curriculum data: units (CUR), writing tasks (G) and model answers (MOD).
// ---------- BASICS CURRICULUM ----------
// Line: korean|romanization|meaning|example|example meaning. "# title|tip" starts a unit.
// Every example sentence uses only words taught earlier (or the word itself).
const CUR=`
@ Level 1 · Basics: say who you are and what things are|The 76 words and patterns everything else is built on.
# Me, you, us|Start with the people in the room. Korean has a polite "I" (저) and a casual one (나).
안녕하세요|annyeonghaseyo|hello (polite)
저|jeo|I (polite)
나|na|I (casual)
너|neo|you (casual)
우리|uri|we, our
사람|saram|person
친구|chingu|friend|우리 친구|our friend
이름|ireum|name|친구 이름|the friend's name
# This is…|Korean puts the verb last: "I friend am". The little word 는/은 marks what you are talking about.
예요|yeyo|is (after a vowel)|친구예요|(It) is a friend
이에요|ieyo|is (after a consonant)|사람이에요|(It) is a person
는|neun|topic marker (after a vowel)|저는 친구예요|I am a friend
은|eun|topic marker (after a consonant)|사람은 우리 친구예요|The person is our friend
# Things around you
물|mul|water
책|chaek|book|친구 책|a friend's book
집|jip|home, house|우리 집|our home
이것|igeot|this (thing)|이것은 책이에요|This is a book
그것|geugeot|that (thing)|그것은 물이에요|That is water
이거|igeo|this (spoken)|이거 물이에요|This is water
뭐|mwo|what|이것은 뭐예요|What is this?
네|ne|yes|네, 책이에요|Yes, it's a book
아니요|aniyo|no|아니요, 물이에요|No, it's water
# Not, this, that|이/가 marks who or what the sentence is about to do or be. 이 after a consonant, 가 after a vowel.
아니에요|anieyo|is not
가|ga|subject marker (after a vowel)|저는 친구가 아니에요|I'm not a friend
이|i|this + noun · subject marker (after a consonant)|이 책은 물이 아니에요|This book is not water
그|geu|that + noun|그 사람은 친구예요|That person is a friend
# Having
있어요|isseoyo|there is, to have, to be (at)|저는 친구가 있어요|I have a friend
없어요|eopseoyo|there isn't, to not have|물이 없어요|There's no water
# Eat, drink, see|을/를 marks what you eat, drink or see. 을 after a consonant, 를 after a vowel.
밥|bap|rice, a meal
먹어요|meogeoyo|to eat|밥 먹어요|I eat a meal
마셔요|masyeoyo|to drink|물 마셔요|I drink water
을|eul|object marker (after a consonant)|밥을 먹어요|I eat a meal
봐요|bwayo|to see, to watch, to look at|책 봐요|I look at a book
를|reul|object marker (after a vowel)|친구를 봐요|I see a friend
해요|haeyo|to do, to make|밥을 해요|I cook a meal
# Places|에 points to where you go or are. 에서 is where you do something.
학교|hakgyo|school|우리 학교|our school
회사|hoesa|company, work|그 회사|that company
에|e|to, at (a place or time)|집에 있어요|I'm at home
가요|gayo|to go|학교에 가요|I go to school
와요|wayo|to come|친구가 와요|A friend is coming
어디|eodi|where|어디에 가요|Where are you going?
여기|yeogi|here|여기에 있어요|I'm here
거기|geogi|there|거기에 책이 있어요|There is a book there
에서|eseo|at (where an action happens), from|학교에서 밥을 먹어요|I eat at school
# Time
오늘|oneul|today|오늘 학교에 가요|I go to school today
내일|naeil|tomorrow|내일 친구가 와요|A friend is coming tomorrow
지금|jigeum|now|지금 집에 있어요|I'm at home now
시간|sigan|time|시간이 없어요|I have no time
또|tto|again|내일 또 와요|I'll come again tomorrow
언제|eonje|when|언제 와요|When are you coming?
+학교에 가요|I go to school
+오늘 학교에 가요|I go to school today
+오늘 학교에 또 가요|I go to school again today
+내일 또 학교에 가요|Tomorrow I go to school again
# How things are
좋아요|joayo|good, to like|이 책이 좋아요|I like this book
싫어요|sirheoyo|to dislike|저는 물이 싫어요|I don't like water
많아요|manayo|to be a lot, many|시간이 많아요|I have a lot of time
맛있어요|masisseoyo|tasty|이 밥은 맛있어요|This meal is tasty
예뻐요|yeppeoyo|pretty|그 사람은 예뻐요|That person is pretty
아주|aju|very|이 집은 아주 좋아요|This home is very nice
정말|jeongmal|really|정말 맛있어요|It's really tasty
너무|neomu|too, so much|너무 많아요|There's too much
# Together and same|같은 goes before a noun (같은 학교 = the same school). 같아요 ends a sentence.
도|do|also, too|저도 친구가 있어요|I have a friend too
하고|hago|and, with|친구하고 밥을 먹어요|I eat with a friend
같이|gachi|together|친구하고 같이 가요|I go together with a friend
같은|gateun|same, like|같은 학교에 가요|I go to the same school
같아요|gatayo|to be the same, to seem|이것하고 그것은 같아요|This and that are the same
다|da|all|다 좋아요|It's all good
+밥을 먹어요|I eat a meal
+친구하고 밥을 먹어요|I eat a meal with a friend
+친구하고 같이 밥을 먹어요|I eat a meal together with a friend
+오늘 친구하고 같이 밥을 먹어요|Today I eat a meal together with a friend
# Small words, big difference|안 and 못 go right before the verb. 꼭 means "for sure".
꼭|kkok|definitely, without fail|내일 꼭 와요|Be sure to come tomorrow
안|an|not (before a verb)|오늘은 안 가요|I'm not going today
못|mot|cannot|오늘은 못 가요|I can't go today
잘|jal|well|잘 먹어요|I eat well
좀|jom|a little, please|물 좀 마셔요|I drink a little water
주세요|juseyo|please give me|물 좀 주세요|Please give me some water
알아요|arayo|to know|저는 알아요|I know
몰라요|mollayo|to not know|저는 그 사람을 몰라요|I don't know that person
맞아요|majayo|that's right|네, 맞아요|Yes, that's right
괜찮아요|gwaenchanayo|it's okay|저는 괜찮아요|I'm okay
# Words from the heart
미안해요|mianhaeyo|I'm sorry|정말 미안해요|I'm really sorry
고마워요|gomawoyo|thank you|정말 고마워요|Thank you so much
사랑해요|saranghaeyo|to love|저는 너를 사랑해요|I love you
~저는 너를 사랑해요|I love you
~너는 정말 예뻐요|You are really pretty
~우리는 같이 있어요|We are together
~정말 고마워요|Thank you so much
@ Level 2 · Everyday: handle daily situations|The 20% of Korean that covers most daily speech: questions, past, want, can, will and the words that link sentences.
# Questions and reactions|In Korean you can ask just by raising your voice: 가요? = Are you going?
누구|nugu|who|그 사람은 누구예요|Who is that person?
왜|wae|why|왜 안 가요|Why aren't you going?
어떻게|eotteoke|how|어떻게 가요|How do you go?
무슨|museun|what kind of|무슨 책이에요|What book is it?
진짜|jinjja|really (spoken)|진짜 좋아요|It's really good
그래요|geuraeyo|is that so? · yes, it is|네, 그래요|Yes, it is
+친구가 와요|A friend is coming
+내일 친구가 와요|A friend is coming tomorrow
+내일 친구가 우리 집에 와요|A friend is coming to our home tomorrow
# People and things
엄마|eomma|mom|엄마는 집에 있어요|Mom is at home
아빠|appa|dad|아빠는 회사에 가요|Dad goes to work
가족|gajok|family|우리 가족은 다 좋아요|My whole family is well
아이|ai|child|저는 아이가 있어요|I have a child
돈|don|money|돈이 없어요|I have no money
일|il|work, a task|일이 많아요|I have a lot of work
말|mal|word, speech|말이 맞아요|What you say is right
마음|maeum|heart, mind|마음이 좋아요|I feel good
이야기|iyagi|story, talk|친구 이야기|a friend's story
+엄마는 집에 있어요|Mom is at home
+엄마는 오늘 집에 있어요|Mom is at home today
+엄마는 오늘 아이하고 집에 있어요|Mom is at home with the child today
# Past tense|Add 었/았 before 어요: 먹어요 → 먹었어요. These forms tell what already happened.
어제|eoje|yesterday
갔어요|gasseoyo|went|어제 학교에 갔어요|I went to school yesterday
왔어요|wasseoyo|came|친구가 왔어요|A friend came
먹었어요|meogeosseoyo|ate|밥을 먹었어요|I ate a meal
했어요|haesseoyo|did|일을 했어요|I worked
봤어요|bwasseoyo|saw, watched|친구를 봤어요|I saw a friend
있었어요|isseosseoyo|was, had|집에 있었어요|I was at home
없었어요|eopseosseoyo|wasn't, had none|시간이 없었어요|I had no time
좋았어요|joasseoyo|was good|어제 정말 좋았어요|Yesterday was really good
맛있었어요|masisseosseoyo|was tasty|밥이 정말 맛있었어요|The meal was really tasty
+학교에 갔어요|I went to school
+어제 학교에 갔어요|I went to school yesterday
+어제 친구하고 학교에 갔어요|Yesterday I went to school with a friend
+어제 친구하고 같이 학교에 갔어요|Yesterday I went to school together with a friend
~어제 친구가 우리 집에 왔어요|Yesterday a friend came to our home
~우리는 같이 밥을 먹었어요|We ate a meal together
~밥이 정말 맛있었어요|The meal was really tasty
~어제는 정말 좋았어요|Yesterday was really good
# Want, can, will|Three endings that say far more: …고 싶어요 (want to), …ㄹ 수 있어요 (can), …ㄹ 거예요 (will).
먹고|meokgo|eat (+ 고 싶어요 form)
싶어요|sipeoyo|to want (verb + 고 싶어요)|밥을 먹고 싶어요|I want to eat a meal
가고|gago|go (+ 고 싶어요 form)|학교에 가고 싶어요|I want to go to school
보고|bogo|see (+ 고 싶어요 form)|너를 보고 싶어요|I want to see you (I miss you)
갈|gal|go (+ 수 / 거예요 form)
할|hal|do (+ 수 / 거예요 form)
올|ol|come (+ 수 / 거예요 form)
수|su|way · "can" in …ㄹ 수 있어요|할 수 있어요|I can do it
거예요|geoyeyo|will · probably (after …ㄹ)|내일 갈 거예요|I will go tomorrow
먹을|meogeul|eat (+ 수 / 거예요 form)|친구하고 밥을 먹을 거예요|I'll eat with a friend
+가고 싶어요|I want to go
+학교에 가고 싶어요|I want to go to school
+오늘은 학교에 가고 싶어요|Today I want to go to school
+오늘은 친구하고 학교에 가고 싶어요|Today I want to go to school with a friend
~내일은 시간이 있어요|Tomorrow I have time
~친구가 올 거예요|A friend will come
~우리는 같이 밥을 먹을 거예요|We will eat together
~저는 정말 좋아요|I'm really happy
# Linking sentences|These small words glue short sentences into a story.
그리고|geurigo|and (then)|밥을 먹어요. 그리고 물을 마셔요|I eat a meal. And I drink water
하지만|hajiman|but|가고 싶어요. 하지만 시간이 없어요|I want to go. But I have no time
그런데|geureonde|but · by the way|그런데 어디에 가요|By the way, where are you going?
그래서|geuraeseo|so, therefore|시간이 없어요. 그래서 못 가요|I have no time. So I can't go
때문에|ttaemune|because of|시간 때문에 못 가요|I can't go because of time
만|man|only|물만 마셔요|I only drink water
더|deo|more|더 먹고 싶어요|I want to eat more
많이|mani|a lot|많이 먹어요|I eat a lot
조금|jogeum|a little|조금 먹어요|I eat a little
+시간이 없어요|I have no time
+시간이 없어요. 그래서 못 가요|I have no time. So I can't go
+가고 싶어요. 하지만 시간이 없어요. 그래서 못 가요|I want to go. But I have no time. So I can't go
~어제 친구가 우리 집에 왔어요. 그리고 같이 밥을 먹었어요|Yesterday a friend came to our home. And we ate together
~많이 먹었어요. 하지만 더 먹고 싶어요|I ate a lot. But I want to eat more
~그런데 시간이 없어요. 그래서 오늘은 집에 있어요|But I have no time. So I stay home today
# Counting people and things|Korean puts a counter between the number and the verb: 친구 두 명 = two friends.
한|han|one (before a counter)
두|du|two (before a counter)
명|myeong|people (counter)|친구가 한 명 있어요|I have one friend
개|gae|things (counter)|책이 두 개 있어요|There are two books
번|beon|times (counter)|한 번 더 먹어요|I eat one more time
몇|myeot|how many|친구가 몇 명 있어요|How many friends do you have?
+책이 있어요|There is a book
+책이 두 개 있어요|There are two books
+우리 집에 책이 두 개 있어요|There are two books in our home
# Everyday verbs|You know the pattern now: these end in 요 and drop straight into your sentences.
말해요|malhaeyo|to speak, to say|친구가 말해요|A friend speaks
생각해요|saenggakhaeyo|to think|저는 친구를 생각해요|I think of a friend
일해요|ilhaeyo|to work|회사에서 일해요|I work at the company
만나요|mannayo|to meet|친구를 만나요|I meet a friend
사요|sayo|to buy|책을 사요|I buy a book
살아요|sarayo|to live|여기에서 살아요|I live here
기다려요|gidaryeoyo|to wait|친구를 기다려요|I wait for a friend
들어요|deureoyo|to listen, to hear|친구 말을 들어요|I listen to a friend
+만나요|I meet
+친구를 만나요|I meet a friend
+내일 친구를 만나요|Tomorrow I meet a friend
+내일 학교에서 친구를 만나요|Tomorrow I meet a friend at school
~저는 여기에서 살아요|I live here
~회사에서 일해요|I work at the company
~내일은 친구를 만나요|Tomorrow I meet a friend
~친구하고 같이 밥을 먹어요|I eat together with the friend
# Please, don't, hurry|세요 makes a polite request (오세요 = please come). 지 마세요 means "don't".
가세요|gaseyo|please go|학교에 가세요|Please go to school
오세요|oseyo|please come|여기에 오세요|Please come here
보세요|boseyo|please look|이 책을 보세요|Please look at this book
드세요|deuseyo|please eat, please drink|밥을 드세요|Please eat
기다리세요|gidariseyo|please wait|여기에서 기다리세요|Please wait here
빨리|ppalli|quickly|빨리 오세요|Please come quickly
제발|jejal|please (begging)|제발 오세요|Please, come
가지|gaji|go (+ 지 마세요 form)
하지|haji|do (+ 지 마세요 form)
걱정|geokjeong|worry|걱정이 많아요|I worry a lot
마세요|maseyo|don't (after verb + 지)|가지 마세요|Don't go
걱정하지|geokjeonghaji|worry (+ 지 마세요 form)|걱정하지 마세요|Don't worry
+오세요|Please come
+여기에 오세요|Please come here
+빨리 여기에 오세요|Please come here quickly
+제발 빨리 여기에 오세요|Please, come here quickly
~제발 가지 마세요|Please don't go
~걱정하지 마세요|Don't worry
~저는 여기에서 기다려요|I'll wait here
~빨리 오세요|Please come quickly
# Timing words|Little time words make a sentence sound natural.
먼저|meonjeo|first|먼저 먹어요|I eat first
나중에|najunge|later|나중에 와요|I'll come later
아직|ajik|still, not yet|아직 안 먹었어요|I haven't eaten yet
이미|imi|already|이미 먹었어요|I already ate
항상|hangsang|always|항상 집에 있어요|I'm always at home
가끔|gakkeum|sometimes|가끔 친구를 만나요|I sometimes meet a friend
계속|gyesok|continuously, keep…|계속 기다려요|I keep waiting
바로|baro|right away|바로 가요|I go right away
+먼저 먹어요|I eat first
+먼저 밥을 먹어요|I eat a meal first
+먼저 밥을 먹어요. 나중에 와요|I eat first. I'll come later
~저는 먼저 밥을 먹었어요|I ate first
~아직 친구가 안 와요|My friend still isn't here
~그래서 계속 기다려요|So I keep waiting
~나중에 같이 가요|Later we'll go together
# How are you?
아파요|apayo|to be sick, to hurt|저는 아파요|I'm sick
힘들어요|himdeureoyo|hard, exhausting|일이 힘들어요|The work is hard
바빠요|bappayo|busy|오늘은 바빠요|I'm busy today
피곤해요|pigonhaeyo|tired|저는 너무 피곤해요|I'm so tired
행복해요|haengbokhaeyo|happy|우리는 행복해요|We are happy
기뻐요|gippeoyo|glad|정말 기뻐요|I'm really glad
슬퍼요|seulpeoyo|sad|저는 너무 슬퍼요|I'm so sad
어려워요|eoryeowoyo|difficult|이 책은 어려워요|This book is difficult
쉬워요|swiwoyo|easy|이 일은 쉬워요|This work is easy
재미있어요|jaemiisseoyo|fun, interesting|이 이야기는 재미있어요|This story is fun
+저는 피곤해요|I'm tired
+저는 너무 피곤해요|I'm so tired
+일이 많아요. 그래서 저는 너무 피곤해요|There's a lot of work. So I'm so tired
~오늘은 일이 많아요|I have a lot of work today
~저는 너무 피곤해요|I'm so tired
~하지만 친구가 와요|But a friend is coming
~그래서 괜찮아요|So it's okay
# Sounding natural|These little words are everywhere in dramas.
그냥|geunyang|just, simply|그냥 집에 있어요|I'm just at home
아마|ama|maybe|아마 내일 와요|Maybe they come tomorrow
그럼|geureom|then, in that case|그럼 내일 와요|Then come tomorrow
그래도|geuraedo|even so, still|그래도 가고 싶어요|Even so, I want to go
이렇게|ireoke|like this|이렇게 먹어요|I eat like this
그렇게|geureoke|like that, so|그렇게 많이 먹어요|You eat that much
아니|ani|no, hey (casual)|아니, 안 가요|No, I'm not going
그래|geurae|okay, I see (casual)|그래, 좋아요|Okay, sounds good
응|eung|yeah (casual)|응, 맞아요|Yeah, that's right
~어디에 가요|Where are you going?
~그냥 집에 있어요|I'm just staying home
~그럼 같이 밥을 먹어요|Then let's eat together
~그래요, 좋아요|Okay, sounds good
@ Level 3 · Express: tell your day and your feelings|Longer texts: tell your day, give reasons, share how you feel. Every line is built from words you already own.
# My day|Now you can describe a whole day. Each line adds one more piece to the story.
아침|achim|morning|아침에 물을 마셔요|I drink water in the morning
저녁|jeonyeok|evening|저녁에 집에 가요|I go home in the evening
밤|bam|night|밤에는 집에 있어요|At night I'm at home
매일|maeil|every day|매일 학교에 가요|I go to school every day
주말|jumal|weekend|주말에 친구를 만나요|I meet a friend on the weekend
커피|keopi|coffee|커피를 마셔요|I drink coffee
영화|yeonghwa|movie|영화를 봐요|I watch a movie
+아침에 커피를 마셔요|I drink coffee in the morning
+매일 아침에 커피를 마셔요|I drink coffee every morning
+저는 매일 아침에 커피를 마셔요|I drink coffee every morning
+저는 매일 아침에 회사에서 커피를 마셔요|Every morning I drink coffee at work
~저는 매일 아침에 커피를 마셔요|I drink coffee every morning
~그리고 회사에 가요|And I go to work
~저녁에는 집에서 밥을 먹어요|In the evening I eat at home
~주말에는 친구를 만나요|On weekends I meet a friend
~같이 영화를 봐요|We watch a movie together
# Feelings and reasons|Say what you feel and why: join a feeling and its reason with 그래서 or 때문에.
이유|iyu|reason|이유가 뭐예요|What's the reason?
믿어요|mideoyo|to trust, to believe|저는 너를 믿어요|I trust you
기억해요|gieokhaeyo|to remember|저는 다 기억해요|I remember it all
약속|yaksok|promise, appointment|약속이 있어요|I have an appointment
거짓말|geojitmal|lie|거짓말이 아니에요|It's not a lie
화나요|hwanayo|to be angry|저는 너무 화나요|I'm so angry
+저는 슬퍼요|I'm sad
+저는 너무 슬퍼요|I'm so sad
+친구가 거짓말을 했어요. 그래서 저는 너무 슬퍼요|A friend lied. So I'm so sad
~어제 친구가 거짓말을 했어요|Yesterday a friend lied
~그래서 저는 너무 슬퍼요|So I'm so sad
~하지만 친구는 정말 미안해요|But my friend is really sorry
~저는 친구를 믿어요|I trust my friend

@ Level 4 · Series: understand how characters really talk|Drama dialogue is casual, fast and full of small endings. These units teach the patterns you hear in almost every scene.
# Casual speech 1|Friends and family drop the polite 요. Characters in series speak like this most of the time.
먹어|meogeo|eat (casual)|너 밥 먹어?|Are you eating?
있어|isseo|have, be there (casual)|나 친구 있어|I have a friend
없어|eopseo|don't have (casual)|나 책 없어|I don't have a book
좋아|joa|good, I like it (casual)|이거 좋아|I like this
싫어|sireo|I don't like it|나 그거 싫어|I don't like that
알아|ara|I know (casual)|나 알아|I know
몰라|molla|I don't know (casual)|나 몰라|I don't know
맞아|maja|that's right|맞아, 친구야|That's right, he's a friend
아니야|aniya|no, it isn't|아니야, 이거 책 아니야|No, this isn't a book
# Casual speech 2|More casual endings: is, do, did, let's, want to.
이야|iya|is (casual, after a consonant)|이거 책이야|This is a book
했어|haesseo|did (casual)|뭐 했어?|What did you do?
먹었어|meogeosseo|ate (casual)|밥 먹었어|I ate
가자|gaja|let's go|우리 집에 가자|Let's go home
먹자|meokja|let's eat|우리 밥 먹자|Let's eat
줘|jwo|give me (casual)|물 줘|Give me water
봐|bwa|look, watch (casual)|이거 봐|Look at this
하지 마|haji ma|don't do it|그거 하지 마|Don't do that
싶어|sipeo|want to (casual)|집에 가고 싶어|I want to go home
# Who you talk to|Korean changes with who you speak to. Titles show the relationship between characters.
반말|banmal|casual speech
존댓말|jondaenmal|polite, respectful speech
님|nim|honorific title|선생님|teacher
계세요|gyeseyo|be, stay (honorific)|집에 계세요|(He/She) is at home
오빠|oppa|older brother or older male (said by a woman)|오빠, 어디 가?|Oppa, where are you going?
형|hyeong|older brother (said by a man)|형, 밥 먹었어?|Hyeong, did you eat?
언니|eonni|older sister (said by a woman)|언니, 이거 좋아|Unnie, I like this
누나|nuna|older sister (said by a man)|누나, 밥 먹자|Nuna, let's eat
# Longer sentences|These endings join ideas. They appear in nearly every scene and change the meaning.
-는데|-neunde|and, but (sets the scene)|집에 가는데 친구가 있어요|I'm going home, and a friend is there
-(으)면|-(eu)myeon|if, when|집에 가면 밥 먹어요|When I go home, I eat
-거든요|-geodeunyo|you see (gives the reason)|친구가 거짓말을 했거든요|A friend lied, you see
-잖아요|-janayo|you know (as you know)|친구잖아요|He's a friend, you know
-(으)ㄹ까요?|-(eu)lkkayo|shall we? I wonder|우리 밥 먹을까요?|Shall we eat?
-지만|-jiman|but|좋지만 비싸요|It's good but expensive
-(으)ㄹ 때|-(eu)l ttae|when (at the time that)|집에 갈 때 친구를 봐요|When I go home, I see a friend
-고|-go|and (then)|밥 먹고 물 마셔요|I eat and drink water
# Reactions and slang|Short words everyone says. You can't guess them from context, so learn them now.
대박|daebak|wow, awesome|대박!|Wow!
헐|heol|OMG (shock)|헐, 진짜?|OMG, really?
어떡해|eotteokhae|what do I do?!|어떡해, 나 몰라|What do I do?! I don't know
괜찮아|gwaenchana|it's okay|괜찮아, 친구야|It's okay, friend
미안해|mianhae|sorry (casual)|친구야, 미안해|Friend, I'm sorry
고마워|gomawo|thanks (casual)|친구야, 고마워|Thanks, friend
어머|eomeo|oh my|어머, 진짜?|Oh my, really?
아이고|aigo|oh dear|아이고, 나 몰라|Oh dear, I don't know
뭐야|mwoya|what is it?! what the…?|이거 뭐야?|What is this?
# Opinions and reasons|Say what you think and why.
왜냐하면|waenyahamyeon|because (starts a reason)|왜냐하면 친구가 거짓말을 했어요|Because a friend lied
제 생각에는|je saenggageneun|in my opinion|제 생각에는 이거 좋아요|In my opinion, this is good
# Telling what happened|Order words that make a story easy to follow, in series and in writing.
그다음에|geudaeume|and then|그다음에 집에 가요|And then I go home
마지막으로|majimageuro|finally|마지막으로 친구를 봐요|Finally I see a friend
그때|geuttae|at that time|그때 저는 집에 있었어요|At that time I was at home
갑자기|gapjagi|suddenly|갑자기 친구가 왔어요|Suddenly a friend came
결국|gyeolguk|in the end|결국 집에 갔어요|In the end I went home

@ Library · Daily life words (optional)|Pareto tier 1: greetings, family, time, numbers, food, home, body, shopping, work. Learn these first and start writing.
# Phrases · The basics|New topic: The basics.|the basics
안녕하세요!|annyeonghaseyo|Hello!/Hi!
좋은 아침이에요.|joeun achimieyo|Good morning.
네.|ne|Yes.
아니요.|aniyo|No.
모르겠어요.|moreugesseoyo|I don’t know.
네, 부탁합니다.|ne, butakamnida|Yes, please.
안녕히 주무세요.|annyeonghi jumuseyo|Good night.
또 만나요.|tto mannayo|See you soon.
감사합니다.|gamsahamnida|Thank you.
아니요, 괜찮습니다.|aniyo, gwaenchansseumnida|No, thanks.
실례합니다.|sillyehamnida|Excuse me.
네?|ne|Sorry?
내일 만나요.|naeil mannayo|See you tomorrow.
좋은 하루 보내세요!|joeun haru bonaeseyo|Have a good day!
죄송합니다.|joesonghamnida|I’m sorry.
알았어요!|arasseoyo|OK!
천만에요.|cheonmaneyo|You’re welcome.
이해가 안 돼요.|ihaega an dwaeyo|I don’t understand.
# The basics|More from this topic.|the basics
부탁합니다|butakamnida|please
# Phrases · About you|New topic: About you.|about you
나이가 어떻게 되세요?|naiga eotteoke doeseyo|How old are you?
생일이 언제예요?|saengniri eonjeyeyo|When is your birthday?
... 살이에요.|... sarieyo|I’m … years old.
... 에서 태어났어요.|... eseo taeeonasseoyo|I was born in...
어디 사세요?|eodi saseyo|Where do you live?
어디에서 오셨어요?|eodieseo osyeosseoyo|Where are you from?
... 에서 왔어요.|... eseo wasseoyo|I’m from...
... 에 살아요.|... e sarayo|I live in...
저는 ...이에요.|jeoneun ...ieyo|I’m...
결혼했어요/ 솔로예요?|gyeolhonhaesseoyo/ solloyeyo|Are you married/single?
결혼했어요.|gyeolhonhaesseoyo|I’m married.
배우자가 있어요.|baeujaga isseoyo|I have a partner.
솔로예요.|solloyeyo|I’m single.
이혼했어요.|ihonhaesseoyo|I’m divorced.
사별했어요.|sabyeolhaesseoyo|I’m widowed.
아이가 있어요?|aiga isseoyo|Do you have any children?
아이가 ... 있어요.|aiga ... isseoyo|I have ... children.
아이가 없어요.|aiga eopseoyo|I don’t have any children.
# About you|More from this topic.|about you
영국 사람|yeongguk saram|British|이것은 영국 사람이에요.|This is “British”.
스코틀랜드 사람|seukoteullaendeu saram|Scottish|이것은 스코틀랜드 사람이에요.|This is “Scottish”.
잉글랜드 사람|inggeullaendeu saram|English|이것은 잉글랜드 사람이에요.|This is “English”.
아일랜드 사람|aillaendeu saram|Irish|이것은 아일랜드 사람이에요.|This is “Irish”.
웨일스 사람|weilseu saram|Welsh|이것은 웨일스 사람이에요.|This is “Welsh”.
# Phrases · Family and friends|New topic: Family and friends.|family and friends
여기는 제 ... 이에요/예요.|yeogineun je ... ieyo/yeyo|This is my...
이들은 제 ... 이에요/예요.|ideureun je ... ieyo/yeyo|These are my...
# Family and friends (1/4)|More from this topic.|family and friends
남편|nampyeon|husband|이것은 남편이에요.|This is “husband”.
아내|anae|wife|이것은 아내예요.|This is “wife”.
남자 친구|namja chingu|boyfriend|이것은 남자 친구예요.|This is “boyfriend”.
여자 친구|yeoja chingu|girlfriend|이것은 여자 친구예요.|This is “girlfriend”.
배우자|baeuja|partner|이것은 배우자예요.|This is “partner”.
약혼자/약혼녀|yakonja/yakonnyeo|fiancé/fiancée
아들|adeul|son|이것은 아들이에요.|This is “son”.
딸|ttal|daughter|이것은 딸이에요.|This is “daughter”.
# Family and friends (2/4)|More from this topic.|family and friends
부모님|bumonim|parents|이것은 부모님이에요.|This is “parents”.
어머니|eomeoni|mother|이것은 어머니예요.|This is “mother”.
아버지|abeoji|father|이것은 아버지예요.|This is “father”.
남동생|namdongsaeng|younger brother|이것은 남동생이에요.|This is “younger brother”.
여동생|yeodongsaeng|younger sister|이것은 여동생이에요.|This is “younger sister”.
형/오빠|hyeong/oppa|older brother
누나/언니|nuna/eonni|older sister
할아버지|harabeoji|grandfather|이것은 할아버지예요.|This is “grandfather”.
# Family and friends (3/4)|More from this topic.|family and friends
할머니|halmeoni|grandmother|이것은 할머니예요.|This is “grandmother”.
손녀|sonnyeo|granddaughter|이것은 손녀예요.|This is “granddaughter”.
손자|sonja|grandson|이것은 손자예요.|This is “grandson”.
며느리|myeoneuri|daughter-in-law|이것은 며느리예요.|This is “daughter-in-law”.
사위|sawi|son-in-law|이것은 사위예요.|This is “son-in-law”.
새어머니|saeeomeoni|stepmother|이것은 새어머니예요.|This is “stepmother”.
새아버지|saeabeoji|stepfather|이것은 새아버지예요.|This is “stepfather”.
의붓아들|uibusadeul|stepson|이것은 의붓아들이에요.|This is “stepson”.
# Family and friends (4/4)|More from this topic.|family and friends
의붓딸|uibutttal|stepdaughter|이것은 의붓딸이에요.|This is “stepdaughter”.
시어머니|sieomeoni|mother-in-law ( husband’s mother )
장모님|jangmonim|mother-in-law ( wife’s mother )
시아버지|siabeoji|father-in-law ( husband’s father )
장인어른|jangineoreun|father-in-law ( wife’s father
# Phrases · Time|New topic: Time.|time
몇 시예요?|myeot siyeyo|What time is it?
아홉시예요.|ahopsiyeyo|It’s nine o’clock.
아홉시 십오분이에요.|ahopsi sibobunieyo|It’s quarter past nine.
아홉시 반이에요.|ahopsi banieyo|It’s half past nine.
열시 십오분 전이에요.|yeolsi sibobun jeonieyo|It’s quarter to ten.
오전 열시예요.|ojeon yeolsiyeyo|It’s 10 a.m.
오후 다섯시예요.|ohu daseotsiyeyo|It’s 5 p.m.
십칠시 삼십분이에요.|sipchilsi samsipbunieyo|It’s 17:30.
언제...?|eonje...|When...?
육십초 안에...|yuksipcho ane...|... in 60 seconds.
이분 안에...|ibun ane...|... in two minutes.
한시간 안에...|hansigan ane...|... in an hour.
십오분 안에...|sibobun ane...|... in quarter of an hour.
# Time|More from this topic.|time
점심|jeomsim|afternoon|이것은 점심이에요.|This is “afternoon”.
정오|jeongo|midday|이것은 정오예요.|This is “midday”.
자정|jajeong|midnight|이것은 자정이에요.|This is “midnight”.
사무실|samusil|office|이것은 사무실이에요.|This is “office”.
식당|sikdang|restaurant|이것은 식당이에요.|This is “restaurant”.
가게|gage|shop|이것은 가게예요.|This is “shop”.
# Phrases · Days, months, and seasons|New topic: Days, months, and seasons.|days, months, and seasons
삼십분 안에...|samsipbun ane...|... in half an hour.
무슨 요일이에요?|museun yoirieyo|What day is it?
오늘이 며칠이에요?|oneuri myeochirieyo|What is today’s date?
# Days, months, and seasons (1/6)|More from this topic.|days, months, and seasons
월요일|woryoil|Monday|이것은 월요일이에요.|This is “Monday”.
화요일|hwayoil|Tuesday|이것은 화요일이에요.|This is “Tuesday”.
일월|irwol|January|이것은 일월이에요.|This is “January”.
이월|iwol|February|이것은 이월이에요.|This is “February”.
삼월|samwol|March|이것은 삼월이에요.|This is “March”.
수요일|suyoil|Wednesday|이것은 수요일이에요.|This is “Wednesday”.
목요일|mogyoil|Thursday|이것은 목요일이에요.|This is “Thursday”.
사월|sawol|April|이것은 사월이에요.|This is “April”.
# Days, months, and seasons (2/6)|More from this topic.|days, months, and seasons
오월|owol|May|이것은 오월이에요.|This is “May”.
유월|yuwol|June|이것은 유월이에요.|This is “June”.
일찍|iljjik|early|이것은 일찍이에요.|This is “early”.
늦게|neutge|late|이것은 늦게예요.|This is “late”.
금요일|geumyoil|Friday|이것은 금요일이에요.|This is “Friday”.
토요일|toyoil|Saturday|이것은 토요일이에요.|This is “Saturday”.
칠월|chirwol|July|이것은 칠월이에요.|This is “July”.
팔월|parwol|August|이것은 팔월이에요.|This is “August”.
# Days, months, and seasons (3/6)|More from this topic.|days, months, and seasons
구월|guwol|September|이것은 구월이에요.|This is “September”.
곧|got|soon|이것은 곧이에요.|This is “soon”.
일요일|iryoil|Sunday|이것은 일요일이에요.|This is “Sunday”.
시월|siwol|October|이것은 시월이에요.|This is “October”.
십일월|sibirwol|November|이것은 십일월이에요.|This is “November”.
십이월|sibiwol|December|이것은 십이월이에요.|This is “December”.
주|ju|week|이것은 주예요.|This is “week”.
보름|boreum|fortnight|이것은 보름이에요.|This is “fortnight”.
# Days, months, and seasons (4/6)|More from this topic.|days, months, and seasons
월|wol|month|이것은 월이에요.|This is “month”.
년|nyeon|year|이것은 년이에요.|This is “year”.
십년|simnyeon|decade|이것은 십년이에요.|This is “decade”.
매주|maeju|weekly|이것은 매주예요.|This is “weekly”.
격주로|gyeokjuro|fortnightly|이것은 격주로예요.|This is “fortnightly”.
매달|maedal|monthly|이것은 매달이에요.|This is “monthly”.
매년|maenyeon|yearly|이것은 매년이에요.|This is “yearly”.
오늘 밤|oneul bam|tonight|이것은 오늘 밤이에요.|This is “tonight”.
# Days, months, and seasons (5/6)|More from this topic.|days, months, and seasons
월요일에|woryoire|on Mondays|이것은 월요일에예요.|This is “on Mondays”.
일요일마다|iryoilmada|every Sunday
지난 목요일|jinan mogyoil|last Thursday|이것은 지난 목요일이에요.|This is “last Thursday”.
다음 금요일|daeum geumyoil|next Friday|이것은 다음 금요일이에요.|This is “next Friday”.
지지난 주|jijinan ju|the week before|이것은 지지난 주예요.|This is “the week before”.
다다음 주|dadaeum ju|the week after|이것은 다다음 주예요.|This is “the week after”.
이월에|iwore|in February|이것은 이월에예요.|This is “in February”.
2018년에|icheonsippallyeone|in 2018
# Days, months, and seasons (6/6)|More from this topic.|days, months, and seasons
80년대에|palsimnyeondaee|in the ’80s
봄|bom|spring|이것은 봄이에요.|This is “spring”.
여름|yeoreum|summer|이것은 여름이에요.|This is “summer”.
모레|more|the day after tomorrow
그저께|geujeokke|the day before yesterday
# Phrases · Weather|New topic: Weather.|weather
날씨가 어때요?|nalssiga eottaeyo|How’s the weather?
오늘/내일 일기예보가 어때요?|oneul/naeil ilgiyeboga eottaeyo|What’s the forecast for today/tomorrow?
비가 내릴까요?|biga naerilkkayo|Is it going to rain?
날씨가 정말 좋아요!|nalssiga jeongmal joayo|What a lovely day!
날씨가 정말 나빠요!|nalssiga jeongmal nappayo|What awful weather!
날이 맑아요.|nari malgayo|It’s sunny.
날이 흐려요.|nari heuryeoyo|It’s cloudy.
안개가 꼈어요.|angaega kkyeosseoyo|It’s misty.
안개가 짙게 꼈어요/ 비바람이 몰아쳐요.|angaega jitge kkyeosseoyo/ bibarami morachyeoyo|It’s foggy/stormy.
너무 추워요.|neomu chuwoyo|It’s freezing.
비가/눈이 와요.|biga/nuni wayo|It’s raining/snowing.
바람이 불어요.|barami bureoyo|It’s windy.
날씨가...|nalssiga...|It is...
# Weather (1/2)|More from this topic.|weather
얼음|eoreum|ice|이것은 얼음이에요.|This is “ice”.
강풍|gangpung|gale|이것은 강풍이에요.|This is “gale”.
천둥|cheondung|thunder|이것은 천둥이에요.|This is “thunder”.
번개|beongae|lightning|이것은 번개예요.|This is “lightning”.
가을|gaeul|autumn|이것은 가을이에요.|This is “autumn”.
겨울|gyeoul|winter|이것은 겨울이에요.|This is “winter”.
봄에|bome|in spring|이것은 봄에예요.|This is “in spring”.
겨울에|gyeoure|in winter|이것은 겨울에예요.|This is “in winter”.
# Weather (2/2)|More from this topic.|weather
더워요|deowoyo|hot
따뜻해요|ttatteutaeyo|warm
선선해요|seonseonhaeyo|cool
비가 와요|biga wayo|wet
습해요|seupaeyo|humid
포근해요|pogeunhaeyo|mild
우박|ubak|hail|이것은 우박이에요.|This is “hail”.
# Phrases · General health and wellbeing|New topic: General health and wellbeing.|general health and wellbeing
잘 지내세요?|jal jinaeseyo|How are you?
어떻게 지내요?|eotteoke jinaeyo|How’s it going?
저는 잘 지내요. 고마워요. 어떻게 지내요?|jeoneun jal jinaeyo. gomawoyo. eotteoke jinaeyo|Very well, thanks, and you?
대단해요!|daedanhaeyo|Great!
그저 그래요.|geujeo geuraeyo|So-so.
잘 지내요.|jal jinaeyo|I’m fine.
피곤해요.|pigonhaeyo|I’m tired.
배 고파요/목 말라요.|bae gopayo/mok mallayo|/ I’m hungry/thirsty.
추워요.|chuwoyo|I’m cold.
더워요.|deowoyo|I’m warm.
저는...|jeoneun...|I feel... / I am...
# General health and wellbeing|More from this topic.|general health and wellbeing
조카|joka|nephew|이것은 조카예요.|This is “nephew”.
조카딸|jokattal|niece|이것은 조카딸이에요.|This is “niece”.
사촌|sachon|cousin|이것은 사촌이에요.|This is “cousin”.
대가족|daegajok|extended family|이것은 대가족이에요.|This is “extended family”.
아기|agi|baby|이것은 아기예요.|This is “baby”.
십대|sipdae|teenager|이것은 십대예요.|This is “teenager”.
신나요|sinnayo|excited
놀랐어요|nollasseoyo|surprised
짜증나요|jjajeungnayo|annoyed
# Phrases · Work|New topic: Work.|work
어디에서 일 하세요?|eodieseo il haseyo|Where do you work?
어떤 일 하세요?|eotteon il haseyo|What do you do?
직업이 뭐예요?|jigeobi mwoyeyo|What’s your occupation?
일해요/공부해요?|ilhaeyo/gongbuhaeyo|Do you work/study?
자영업을 해요.|jayeongeobeul haeyo|I’m self-employed.
무직이에요.|mujigieyo|I’m unemployed.
대학교에 다녀요.|daehakgyoe danyeoyo|I’m at university.
은퇴했어요.|euntoehaesseoyo|I’m retired.
여행 다녀요.|yeohaeng danyeoyo|I’m travelling.
집에서 일해요|jibeseo ilhaeyo|I work from home.
시간제로/ 전일제로 일해요.|siganjero/jeoniljero ilhaeyo|I work part-/full-time.
저는 ... 이에요/ 예요.|jeoneun ... ieyo/yeyo|I’m a/an...
... 에서 일해요.|... eseo ilhaeyo|I work at/in...
# Work (1/5)|More from this topic.|work
걱정돼요|geokjeongdwaeyo|worried
무서워요|museowoyo|afraid
지루해요|jiruhaeyo|bored
건강해요|geonganghaeyo|well
몸이 아파요|momi apayo|unwell
좋아졌어요|joajyeosseoyo|better
더 안 좋아요|deo an joayo|worse
건설 노동자|geonseol nodongja|builder|이것은 건설 노동자예요.|This is “builder”.
# Work (2/5)|More from this topic.|work
주방장|jubangjang|chef|이것은 주방장이에요.|This is “chef”.
공무원|gongmuwon|civil servant|이것은 공무원이에요.|This is “civil servant”.
청소부|cheongsobu|cleaner|이것은 청소부예요.|This is “cleaner”.
치과 의사|chigwa uisa|dentist|이것은 치과 의사예요.|This is “dentist”.
의사|uisa|doctor|이것은 의사예요.|This is “doctor”.
기사|gisa|driver|이것은 기사예요.|This is “driver”.
전기기술자|jeongigisulja|electrician|이것은 전기기술자예요.|This is “electrician”.
기술자|gisulja|engineer|이것은 기술자예요.|This is “engineer”.
# Work (3/5)|More from this topic.|work
농부|nongbu|farmer|이것은 농부예요.|This is “farmer”.
소방관|sobanggwan|firefighter|이것은 소방관이에요.|This is “firefighter”.
어부|eobu|fisherman|이것은 어부예요.|This is “fisherman”.
IT 기술자|IT gisulja|IT worker
소목장이|somokjangi|joiner|이것은 소목장이예요.|This is “joiner”.
기자|gija|journalist|이것은 기자예요.|This is “journalist”.
변호사|byeonhosa|lawyer|이것은 변호사예요.|This is “lawyer”.
정비공|jeongbigong|mechanic|이것은 정비공이에요.|This is “mechanic”.
# Work (4/5)|More from this topic.|work
간호사|ganhosa|nurse|이것은 간호사예요.|This is “nurse”.
회사원|hoesawon|office worker|이것은 회사원이에요.|This is “office worker”.
배관공|baegwangong|plumber|이것은 배관공이에요.|This is “plumber”.
경찰관|gyeongchalgwan|police officer|이것은 경찰관이에요.|This is “police officer”.
선원|seonwon|sailor|이것은 선원이에요.|This is “sailor”.
판매원|panmaewon|salesperson|이것은 판매원이에요.|This is “salesperson”.
과학자|gwahakja|scientist|이것은 과학자예요.|This is “scientist”.
군인|gunin|soldier|이것은 군인이에요.|This is “soldier”.
# Work (5/5)|More from this topic.|work
선생님|seonsaengnim|teacher|이것은 선생님이에요.|This is “teacher”.
수의사|suuisa|vet|이것은 수의사예요.|This is “vet”.
종업원|jongeobwon|waiter/waitress
사업|saeop|business|이것은 사업이에요.|This is “business”.
공장|gongjang|factory|이것은 공장이에요.|This is “factory”.
정부|jeongbu|government|이것은 정부예요.|This is “government”.
병원|byeongwon|hospital|이것은 병원이에요.|This is “hospital”.
호텔|hotel|hotel|이것은 호텔이에요.|This is “hotel”.
# Breakfast (1/2)|New topic: Breakfast.|breakfast
빵과 버터|ppanggwa beoteo|bread and butter|이것은 빵과 버터예요.|This is “bread and butter”.
빵과 잼|ppanggwa jaem|bread and jam|이것은 빵과 잼이에요.|This is “bread and jam”.
바르다|bareuda|to spread
아침식사를 하다|achimsiksareul hada|to have breakfast
아침식사를 거르다|achimsiksareul georeuda|to skip breakfast
시리얼|sirieol|cereal|이것은 시리얼이에요.|This is “cereal”.
초코잼|chokojaem|chocolate spread|이것은 초코잼이에요.|This is “chocolate spread”.
녹차|nokcha|green tea|이것은 녹차예요.|This is “green tea”.
# Breakfast (2/2)|More from this topic.|breakfast
오렌지 주스|orenji juseu|orange juice|이것은 오렌지 주스예요.|This is “orange juice”.
땅콩버터|ttangkongbeoteo|peanut butter|이것은 땅콩버터예요.|This is “peanut butter”.
죽|juk|rice porridge|이것은 죽이에요.|This is “rice porridge”.
차|cha|tea|이것은 차예요.|This is “tea”.
# Lunch and dinner (1/5)|New topic: Lunch and dinner.|lunch and dinner
점심식사|jeomsimsiksa|lunch|이것은 점심식사예요.|This is “lunch”.
국수|guksu|noodle soup|이것은 국수예요.|This is “noodle soup”.
삼겹살|samgyeopsal|barbecued pork belly|이것은 삼겹살이에요.|This is “barbecued pork belly”.
갈비찜|galbijjim|braised beef ribs|이것은 갈비찜이에요.|This is “braised beef ribs”.
토스트|toseuteu|toast|이것은 토스트예요.|This is “toast”.
저녁식사|jeonyeoksiksa|dinner|이것은 저녁식사예요.|This is “dinner”.
찜닭|jjimdak|braised chicken|이것은 찜닭이에요.|This is “braised chicken”.
보쌈|bossam|braised pork|이것은 보쌈이에요.|This is “braised pork”.
# Lunch and dinner (2/5)|More from this topic.|lunch and dinner
반찬|banchan|side dish|이것은 반찬이에요.|This is “side dish”.
국|guk|soup|이것은 국이에요.|This is “soup”.
점심/저녁 식사를 하다|jeomsim/jeonyeok siksareul hada|to have lunch/dinner
떡국|tteokguk|rice cake soup|이것은 떡국이에요.|This is “rice cake soup”.
냉면|naengmyeon|cold noodles|이것은 냉면이에요.|This is “cold noodles”.
만두|mandu|dumplings|이것은 만두예요.|This is “dumplings”.
삼계탕|samgyetang|ginseng chicken soup|이것은 삼계탕이에요.|This is “ginseng chicken soup”.
불고기|bulgogi|grilled beef|이것은 불고기예요.|This is “grilled beef”.
# Lunch and dinner (3/5)|More from this topic.|lunch and dinner
생선구이|saengseongui|grilled fish|이것은 생선구이예요.|This is “grilled fish”.
김치|kimchi|kimchi|이것은 김치예요.|This is “kimchi”.
곶감|gotgam|dried persimmon|이것은 곶감이에요.|This is “dried persimmon”.
약과|yakgwa|honey cookie|이것은 약과예요.|This is “honey cookie”.
김치찌개|gimchijjigae|kimchi stew|이것은 김치찌개예요.|This is “kimchi stew”.
돈가스|dongaseu|pork cutlet|이것은 돈가스예요.|This is “pork cutlet”.
부침개|buchimgae|savoury pancake|이것은 부침개예요.|This is “savoury pancake”.
해물탕|haemultang|seafood soup|이것은 해물탕이에요.|This is “seafood soup”.
# Lunch and dinner (4/5)|More from this topic.|lunch and dinner
허니브레드|heonibeuredeu|honey toast|이것은 허니브레드예요.|This is “honey toast”.
나물|namul|seasonal vegetables|이것은 나물이에요.|This is “seasonal vegetables”.
육회|yukoe|seasoned raw beef|이것은 육회예요.|This is “seasoned raw beef”.
닭갈비|dakgalbi|spicy stir-fried chicken|이것은 닭갈비예요.|This is “spicy stir-fried chicken”.
낚지볶음|nakjibokkeum|spicy stir-fried octopus|이것은 낚지볶음이에요.|This is “spicy stir-fried octopus”.
계란찜|gyeranjjim|steamed egg|이것은 계란찜이에요.|This is “steamed egg”.
잡채|japchae|stir-fried glass noodles|이것은 잡채예요.|This is “stir-fried glass noodles”.
호떡|hotteok|sweet pancake|이것은 호떡이에요.|This is “sweet pancake”.
# Lunch and dinner (5/5)|More from this topic.|lunch and dinner
강정|gangjeong|sweet rice puff|이것은 강정이에요.|This is “sweet rice puff”.
호두과자|hodugwaja|walnut ball cake|이것은 호두과자예요.|This is “walnut ball cake”.
된장찌개|doenjangjjigae|fermented soybean paste stew
양념치킨|yangnyeomchikin|fried chicken with spicy sauce
찹쌀도넛|chapssaldoneot|glutinous rice ball doughnuts
간장게장|ganjanggejang|marinated crab with soy sauce
비빔밥|bibimbap|rice with vegetables and meat
팥빙수|patbingsu|red bean shaved ice dessert
# Eating out (1/2)|New topic: Eating out.|eating out
세트 메뉴|seteu menyu|set menu|이것은 세트 메뉴예요.|This is “set menu”.
오늘의 특별 요리|oneurui teukbyeol yori|daily specials|이것은 오늘의 특별 요리예요.|This is “daily specials”.
서비스 요금|seobiseu yogeum|service charge|이것은 서비스 요금이에요.|This is “service charge”.
바|ba|bar|이것은 바예요.|This is “bar”.
맥주잔|maekjujan|beer mug|이것은 맥주잔이에요.|This is “beer mug”.
계산서|gyesanseo|bill|이것은 계산서예요.|This is “bill”.
의자|uija|chair|이것은 의자예요.|This is “chair”.
채식주의자|chaesikjuuija|vegetarian|이것은 채식주의자예요.|This is “vegetarian”.
# Eating out (2/2)|More from this topic.|eating out
비건|bigeon|vegan|이것은 비건이에요.|This is “vegan”.
방석|bangseok|floor cushion|이것은 방석이에요.|This is “floor cushion”.
메뉴판|menyupan|menu|이것은 메뉴판이에요.|This is “menu”.
물수건|mulsugeon|moist towel|이것은 물수건이에요.|This is “moist towel”.
테이블|teibeul|table|이것은 테이블이에요.|This is “table”.
주문하다|jumunhada|to order
서빙받다|seobingbatda|to be served
테이블보|teibeulbo|tablecloth|이것은 테이블보예요.|This is “tablecloth”.
불판|bulpan|table grill|이것은 불판이에요.|This is “table grill”.
집게|jipge|tongs|이것은 집게예요.|This is “tongs”.
소금과 후추|sogeumgwa huchu|salt and pepper|이것은 소금과 후추예요.|This is “salt and pepper”.
# Supermarket (1/6)|New topic: Supermarket.|supermarket
배달 서비스|baedal seobiseu|delivery service|이것은 배달 서비스예요.|This is “delivery service”.
상점 직원|sangjeom jigwon|shop assistant|이것은 상점 직원이에요.|This is “shop assistant”.
식료품|singnyopum|groceries|이것은 식료품이에요.|This is “groceries”.
수입식품점|suipsikpumjeom|delicatessen|이것은 수입식품점이에요.|This is “delicatessen”.
즉석식품|jeukseoksikpum|ready meal|이것은 즉석식품이에요.|This is “ready meal”.
과자|gwaja|biscuits|이것은 과자예요.|This is “biscuits”.
병|byeong|bottle/jar
상자|sangja|box|이것은 상자예요.|This is “box”.
# Supermarket (2/6)|More from this topic.|supermarket
골판지 상자|golpanji sangja|carton|이것은 골판지 상자예요.|This is “carton”.
멀티팩|meoltipaek|multipack|이것은 멀티팩이에요.|This is “multipack”.
묶음|mukkeum|packet|이것은 묶음이에요.|This is “packet”.
통|tong|tin|이것은 통이에요.|This is “tin”.
저울|jeoul|scales|이것은 저울이에요.|This is “scales”.
꿀|kkul|honey|이것은 꿀이에요.|This is “honey”.
신선한|sinseonhan|fresh|이것은 신선한이에요.|This is “fresh”.
냉동|naengdong|frozen|이것은 냉동이에요.|This is “frozen”.
# Supermarket (3/6)|More from this topic.|supermarket
통조림|tongjorim|tinned|이것은 통조림이에요.|This is “tinned”.
유제품|yujepum|dairy|이것은 유제품이에요.|This is “dairy”.
저지방|jeojibang|low-fat|이것은 저지방이에요.|This is “low-fat”.
저칼로리|jeokallori|low-calorie|이것은 저칼로리예요.|This is “low-calorie”.
쇼핑카트|syopingkateu|trolley|이것은 쇼핑카트예요.|This is “trolley”.
인스턴트 커피|inseuteonteu keopi|instant coffee|이것은 인스턴트 커피예요.|This is “instant coffee”.
잼|jaem|jam|이것은 잼이에요.|This is “jam”.
케첩|kecheop|ketchup|이것은 케첩이에요.|This is “ketchup”.
# Supermarket (4/6)|More from this topic.|supermarket
면|myeon|noodles|이것은 면이에요.|This is “noodles”.
올리브 오일|ollibeu oil|olive oil|이것은 올리브 오일이에요.|This is “olive oil”.
후추|huchu|pepper|이것은 후추예요.|This is “pepper”.
초콜릿|chokollit|chocolate|이것은 초콜릿이에요.|This is “chocolate”.
감자칩|gamjachip|crisps|이것은 감자칩이에요.|This is “crisps”.
맥주|maekju|beer|이것은 맥주예요.|This is “beer”.
탄산음료|tansaneumyo|fizzy drink|이것은 탄산음료예요.|This is “fizzy drink”.
고추장|gochujang|red chilli paste|이것은 고추장이에요.|This is “red chilli paste”.
# Supermarket (5/6)|More from this topic.|supermarket
쌀|ssal|rice|이것은 쌀이에요.|This is “rice”.
소금|sogeum|salt|이것은 소금이에요.|This is “salt”.
참기름|chamgireum|sesame oil|이것은 참기름이에요.|This is “sesame oil”.
된장|doenjang|soybean paste|이것은 된장이에요.|This is “soybean paste”.
견과류|gyeongwaryu|nuts|이것은 견과류예요.|This is “nuts”.
팝콘|papkon|popcorn|이것은 팝콘이에요.|This is “popcorn”.
과일주스|gwailjuseu|fruit juice|이것은 과일주스예요.|This is “fruit juice”.
증류주|jeungnyuju|spirits|이것은 증류주예요.|This is “spirits”.
# Supermarket (6/6)|More from this topic.|supermarket
간장|ganjang|soy sauce|이것은 간장이에요.|This is “soy sauce”.
설탕|seoltang|sugar|이것은 설탕이에요.|This is “sugar”.
티백|tibaek|teabags|이것은 티백이에요.|This is “teabags”.
식초|sikcho|vinegar|이것은 식초예요.|This is “vinegar”.
떡|tteok|rice cake|이것은 떡이에요.|This is “rice cake”.
단것|dangeot|sweets|이것은 단것이에요.|This is “sweets”.
와인|wain|wine|이것은 와인이에요.|This is “wine”.
# Fruit and vegetables (1/8)|New topic: Fruit and vegetables.|fruit and vegetables
식료품점|singnyopumjeom|grocer’s|이것은 식료품점이에요.|This is “grocer’s”.
뿌리 야채|ppuri yachae|root vegetable|이것은 뿌리 야채예요.|This is “root vegetable”.
주스|juseu|juice|이것은 주스예요.|This is “juice”.
잎|ip|leaf|이것은 잎이에요.|This is “leaf”.
껍질|kkeopjil|peel/rind/skin
씨|ssi|pip/seed/stone
한 쪽|han jjok|segment|이것은 한 쪽이에요.|This is “segment”.
속|sok|core|이것은 속이에요.|This is “core”.
# Fruit and vegetables (2/8)|More from this topic.|fruit and vegetables
날것|nalgeot|raw|이것은 날것이에요.|This is “raw”.
썩은|sseogeun|rotten|이것은 썩은이에요.|This is “rotten”.
사과|sagwa|apple|이것은 사과예요.|This is “apple”.
살구|salgu|apricot|이것은 살구예요.|This is “apricot”.
블루베리|beulluberi|blueberry|이것은 블루베리예요.|This is “blueberry”.
멜론|mellon|cantaloupe|이것은 멜론이에요.|This is “cantaloupe”.
익은|igeun|ripe|이것은 익은이에요.|This is “ripe”.
덜 익은|deol igeun|unripe|이것은 덜 익은이에요.|This is “unripe”.
# Fruit and vegetables (3/8)|More from this topic.|fruit and vegetables
씨 없는|ssi eomneun|seedless|이것은 씨 없는이에요.|This is “seedless”.
썰다|sseolda|to chop
깍둑썰기를 하다|kkakduksseolgireul hada|to dice
체리|cheri|cherry|이것은 체리예요.|This is “cherry”.
포도|podo|grape|이것은 포도예요.|This is “grape”.
자몽|jamong|grapefruit|이것은 자몽이에요.|This is “grapefruit”.
대추|daechu|jujube|이것은 대추예요.|This is “jujube”.
키위|kiwi|kiwi fruit|이것은 키위예요.|This is “kiwi fruit”.
# Fruit and vegetables (4/8)|More from this topic.|fruit and vegetables
갈다|galda|to grate
즙을 내다|jeubeul naeda|to juice
껍질을 벗기다|kkeopjireul beotgida|to peel
씻다|ssitda|to wash
참외|chamoe|Korean melon|이것은 참외예요.|This is “Korean melon”.
레몬|remon|lemon|이것은 레몬이에요.|This is “lemon”.
리치|richi|lychee|이것은 리치예요.|This is “lychee”.
망고|manggo|mango|이것은 망고예요.|This is “mango”.
# Fruit and vegetables (5/8)|More from this topic.|fruit and vegetables
오디|odi|mulberry|이것은 오디예요.|This is “mulberry”.
오렌지|orenji|orange|이것은 오렌지예요.|This is “orange”.
복숭아|boksunga|peach|이것은 복숭아예요.|This is “peach”.
감|gam|persimmon|이것은 감이에요.|This is “persimmon”.
아스파라거스|aseuparageoseu|asparagus|이것은 아스파라거스예요.|This is “asparagus”.
죽순|juksun|bamboo shoots|이것은 죽순이에요.|This is “bamboo shoots”.
브로콜리|beurokolli|broccoli|이것은 브로콜리예요.|This is “broccoli”.
양배추|yangbaechu|cabbage|이것은 양배추예요.|This is “cabbage”.
# Fruit and vegetables (6/8)|More from this topic.|fruit and vegetables
당근|danggeun|carrot|이것은 당근이에요.|This is “carrot”.
콜리플라워|kollipeullawo|cauliflower|이것은 콜리플라워예요.|This is “cauliflower”.
파인애플|painaepeul|pineapple|이것은 파인애플이에요.|This is “pineapple”.
자두|jadu|plum|이것은 자두예요.|This is “plum”.
석류|seongnyu|pomegranate|이것은 석류예요.|This is “pomegranate”.
셀러리|selleori|celery|이것은 셀러리예요.|This is “celery”.
고추|gochu|chilli|이것은 고추예요.|This is “chilli”.
배추|baechu|Chinese cabbage|이것은 배추예요.|This is “Chinese cabbage”.
# Fruit and vegetables (7/8)|More from this topic.|fruit and vegetables
주키니호박|jukinihobak|courgette|이것은 주키니호박이에요.|This is “courgette”.
오이|oi|cucumber|이것은 오이예요.|This is “cucumber”.
마늘|maneul|garlic|이것은 마늘이에요.|This is “garlic”.
생강|saenggang|ginger|이것은 생강이에요.|This is “ginger”.
딸기|ttalgi|strawberry|이것은 딸기예요.|This is “strawberry”.
귤|gyul|tangerine|이것은 귤이에요.|This is “tangerine”.
수박|subak|watermelon|이것은 수박이에요.|This is “watermelon”.
양상추|yangsangchu|lettuce|이것은 양상추예요.|This is “lettuce”.
# Fruit and vegetables (8/8)|More from this topic.|fruit and vegetables
연근|yeongeun|lotus root|이것은 연근이에요.|This is “lotus root”.
무|mu|mooli|이것은 무예요.|This is “mooli”.
버섯|beoseot|mushroom|이것은 버섯이에요.|This is “mushroom”.
양파|yangpa|onion|이것은 양파예요.|This is “onion”.
청경채|cheonggyeongchae|pak choi|이것은 청경채예요.|This is “pak choi”.
깻잎|kkaennip|perilla leaves|이것은 깻잎이에요.|This is “perilla leaves”.
감자|gamja|potato|이것은 감자예요.|This is “potato”.
파프리카|papeurika|red pepper|이것은 파프리카예요.|This is “red pepper”.
# The house (1/4)|New topic: The house.|the house
방|bang|room|이것은 방이에요.|This is “room”.
천장|cheonjang|ceiling|이것은 천장이에요.|This is “ceiling”.
벽|byeok|wall|이것은 벽이에요.|This is “wall”.
바닥|badak|floor|이것은 바닥이에요.|This is “floor”.
건전지|geonjeonji|battery|이것은 건전지예요.|This is “battery”.
플러그|peulleogeu|plug|이것은 플러그예요.|This is “plug”.
보일러|boilleo|boiler|이것은 보일러예요.|This is “boiler”.
천장 선풍기|cheonjang seonpunggi|ceiling fan|이것은 천장 선풍기예요.|This is “ceiling fan”.
# The house (2/4)|More from this topic.|the house
누전 차단기|nujeon chadangi|fusebox|이것은 누전 차단기예요.|This is “fusebox”.
어댑터|eodaepteo|adaptor|이것은 어댑터예요.|This is “adaptor”.
콘센트|konsenteu|socket|이것은 콘센트예요.|This is “socket”.
멀티탭|meoltitaep|extension cable|이것은 멀티탭이에요.|This is “extension cable”.
중앙난방|jungangnanbang|central heating|이것은 중앙난방이에요.|This is “central heating”.
난방기|nanbanggi|heater|이것은 난방기예요.|This is “heater”.
계량기|gyeryanggi|meter|이것은 계량기예요.|This is “meter”.
라디에이터|radieiteo|radiator|이것은 라디에이터예요.|This is “radiator”.
# The house (3/4)|More from this topic.|the house
위성 안테나|wiseong antena|satellite dish|이것은 위성 안테나예요.|This is “satellite dish”.
뒷문|dwinmun|back door|이것은 뒷문이에요.|This is “back door”.
채광창|chaegwangchang|skylight|이것은 채광창이에요.|This is “skylight”.
전구|jeongu|light bulb|이것은 전구예요.|This is “light bulb”.
고치다|gochida|to fix
꾸미다|kkumida|to decorate
보안경보기|boangyeongbogi|security alarm|이것은 보안경보기예요.|This is “security alarm”.
화재경보기|hwajaegyeongbogi|smoke alarm|이것은 화재경보기예요.|This is “smoke alarm”.
# The house (4/4)|More from this topic.|the house
온도 조절기|ondo jojeolgi|thermostat|이것은 온도 조절기예요.|This is “thermostat”.
굴뚝|gulttuk|chimney|이것은 굴뚝이에요.|This is “chimney”.
안테나|antena|aerial|이것은 안테나예요.|This is “aerial”.
홈통|homtong|gutter|이것은 홈통이에요.|This is “gutter”.
# The kitchen (1/6)|New topic: The kitchen.|the kitchen
아일랜드 식탁|aillaendeu siktak|kitchen island|이것은 아일랜드 식탁이에요.|This is “kitchen island”.
전기레인지|jeongireinji|(electric) cooker
가스레인지|gaseureinji|gas cooker|이것은 가스레인지예요.|This is “gas cooker”.
포일|poil|aluminium foil|이것은 포일이에요.|This is “aluminium foil”.
티브이 장식장|tibeui jangsikjang|TV stand|이것은 티브이 장식장이에요.|This is “TV stand”.
마룻바닥|marutbadak|wooden floor|이것은 마룻바닥이에요.|This is “wooden floor”.
소파|sopa|sofa|이것은 소파예요.|This is “sofa”.
요리하다|yorihada|to cook
# The kitchen (2/6)|More from this topic.|the kitchen
끓이다|kkeurida|to boil
튀기다|twigida|to fry
랩|raep|clingfilm|이것은 랩이에요.|This is “clingfilm”.
블라인드|beullaindeu|Venetian blind|이것은 블라인드예요.|This is “Venetian blind”.
러그|reogeu|rug|이것은 러그예요.|This is “rug”.
실내용 화초|sillaeyong hwacho|house plant|이것은 실내용 화초예요.|This is “house plant”.
볶다|bokda|to stir-fry
찌다|jjida|to steam
# The kitchen (3/6)|More from this topic.|the kitchen
설거지하다|seolgeojihada|to wash up
키친타월|kichintawol|kitchen roll|이것은 키친타월이에요.|This is “kitchen roll”.
냄비|naembi|casserole dish|이것은 냄비예요.|This is “casserole dish”.
도마|doma|chopping board|이것은 도마예요.|This is “chopping board”.
소쿠리|sokuri|colander|이것은 소쿠리예요.|This is “colander”.
후드|hudeu|cooker hood|이것은 후드예요.|This is “cooker hood”.
전기밥솥|jeongibapsot|electric rice cooker|이것은 전기밥솥이에요.|This is “electric rice cooker”.
푸드 프로세서|pudeu peuroseseo|food processor|이것은 푸드 프로세서예요.|This is “food processor”.
# The kitchen (4/6)|More from this topic.|the kitchen
프라이팬|peuraipaen|frying pan|이것은 프라이팬이에요.|This is “frying pan”.
강판|gangpan|grater|이것은 강판이에요.|This is “grater”.
주전자|jujeonja|kettle|이것은 주전자예요.|This is “kettle”.
부엌칼|bueokkal|kitchen knife|이것은 부엌칼이에요.|This is “kitchen knife”.
주방용 저울|jubangyong jeoul|kitchen scales|이것은 주방용 저울이에요.|This is “kitchen scales”.
국자|gukja|ladle|이것은 국자예요.|This is “ladle”.
계량컵|gyeryangkeop|measuring jug|이것은 계량컵이에요.|This is “measuring jug”.
페달 휴지통|pedal hyujitong|pedal bin|이것은 페달 휴지통이에요.|This is “pedal bin”.
# The kitchen (5/6)|More from this topic.|the kitchen
감자칼|gamjakal|peeler|이것은 감자칼이에요.|This is “peeler”.
절굿공이와 절구|jeolgutgongiwa jeolgu|pestle and mortar|이것은 절굿공이와 절구예요.|This is “pestle and mortar”.
밀대|mildae|rolling pin|이것은 밀대예요.|This is “rolling pin”.
소스냄비|soseunaembi|saucepan|이것은 소스냄비예요.|This is “saucepan”.
체|che|sieve|이것은 체예요.|This is “sieve”.
뒤집개|dwijipgae|spatula|이것은 뒤집개예요.|This is “spatula”.
찜기|jjimgi|steamer|이것은 찜기예요.|This is “steamer”.
찻주전자|chatjujeonja|teapot|이것은 찻주전자예요.|This is “teapot”.
# The kitchen (6/6)|More from this topic.|the kitchen
통조림 따개|tongjorim ttagae|tin opener|이것은 통조림 따개예요.|This is “tin opener”.
토스터|toseuteo|toaster|이것은 토스터예요.|This is “toaster”.
정수기|jeongsugi|water cooler|이것은 정수기예요.|This is “water cooler”.
거품기|geopumgi|whisk|이것은 거품기예요.|This is “whisk”.
나무 주걱|namu jugeok|wooden spoon|이것은 나무 주걱이에요.|This is “wooden spoon”.
싱크대|singkeudae|sink|이것은 싱크대예요.|This is “sink”.
오븐|obeun|oven|이것은 오븐이에요.|This is “oven”.
화구|hwagu|hob|이것은 화구예요.|This is “hob”.
전자레인지|jeonjareinji|microwave|이것은 전자레인지예요.|This is “microwave”.
# The body (1/7)|New topic: The body.|the body
목구멍|mokgumeong|throat|이것은 목구멍이에요.|This is “throat”.
속눈썹|songnunsseop|eyelash|이것은 속눈썹이에요.|This is “eyelash”.
눈썹|nunsseop|eyebrow|이것은 눈썹이에요.|This is “eyebrow”.
눈꺼풀|nunkkeopul|eyelid|이것은 눈꺼풀이에요.|This is “eyelid”.
콧구멍|kotgumeong|nostrils|이것은 콧구멍이에요.|This is “nostrils”.
입술|ipsul|lips|이것은 입술이에요.|This is “lips”.
혀|hyeo|tongue|이것은 혀예요.|This is “tongue”.
가슴|gaseum|breast|이것은 가슴이에요.|This is “breast”.
# The body (2/7)|More from this topic.|the body
생식기|saengsikgi|genitals|이것은 생식기예요.|This is “genitals”.
피부|pibu|skin|이것은 피부예요.|This is “skin”.
털|teol|(body) hair
키|ki|height|이것은 키예요.|This is “height”.
체중|chejung|weight|이것은 체중이에요.|This is “weight”.
청각|cheonggak|sense of hearing|이것은 청각이에요.|This is “sense of hearing”.
시각|sigak|sense of sight|이것은 시각이에요.|This is “sense of sight”.
후각|hugak|sense of smell|이것은 후각이에요.|This is “sense of smell”.
# The body (3/7)|More from this topic.|the body
미각|migak|sense of taste|이것은 미각이에요.|This is “sense of taste”.
촉각|chokgak|sense of touch|이것은 촉각이에요.|This is “sense of touch”.
균형|gyunhyeong|balance|이것은 균형이에요.|This is “balance”.
보다|boda|to see
냄새 맡다|naemsae matda|to smell
듣다|deutda|to hear
만지다|manjida|to touch
맛보다|matboda|to taste
# The body (4/7)|More from this topic.|the body
서다|seoda|to stand
머리카락|meorikarak|hair|이것은 머리카락이에요.|This is “hair”.
이마|ima|forehead|이것은 이마예요.|This is “forehead”.
손목|sonmok|wrist|이것은 손목이에요.|This is “wrist”.
손톱|sontop|fingernail|이것은 손톱이에요.|This is “fingernail”.
엄지발가락|eomjibalgarak|big toe|이것은 엄지발가락이에요.|This is “big toe”.
발톱|baltop|toenail|이것은 발톱이에요.|This is “toenail”.
머리|meori|head|이것은 머리예요.|This is “head”.
# The body (5/7)|More from this topic.|the body
귀|gwi|ear|이것은 귀예요.|This is “ear”.
볼|bol|cheek|이것은 볼이에요.|This is “cheek”.
코|ko|nose|이것은 코예요.|This is “nose”.
손바닥|sonbadak|palm|이것은 손바닥이에요.|This is “palm”.
엄지손가락|eomjisongarak|thumb|이것은 엄지손가락이에요.|This is “thumb”.
발가락|balgarak|toe|이것은 발가락이에요.|This is “toe”.
발바닥|balbadak|sole|이것은 발바닥이에요.|This is “sole”.
얼굴|eolgul|face|이것은 얼굴이에요.|This is “face”.
# The body (6/7)|More from this topic.|the body
입|ip|mouth|이것은 입이에요.|This is “mouth”.
턱|teok|jaw|이것은 턱이에요.|This is “jaw”.
턱끝|teokkkeut|chin|이것은 턱끝이에요.|This is “chin”.
손가락|songarak|finger|이것은 손가락이에요.|This is “finger”.
뒤꿈치|dwikkumchi|heel|이것은 뒤꿈치예요.|This is “heel”.
발목|balmok|ankle|이것은 발목이에요.|This is “ankle”.
목|mok|neck|이것은 목이에요.|This is “neck”.
팔|pal|arm|이것은 팔이에요.|This is “arm”.
# The body (7/7)|More from this topic.|the body
배|bae|abdomen|이것은 배예요.|This is “abdomen”.
어깨|eokkae|shoulder|이것은 어깨예요.|This is “shoulder”.
팔꿈치|palkkumchi|elbow|이것은 팔꿈치예요.|This is “elbow”.
균형을 잃다|gyunhyeongeul ilta|to lose one’s balance
# Bus (1/3)|New topic: Bus.|bus
버스 전용 차선|beoseu jeonyong chaseon|bus lane|이것은 버스 전용 차선이에요.|This is “bus lane”.
버스 정기권|beoseu jeonggigwon|bus pass|이것은 버스 정기권이에요.|This is “bus pass”.
버스 터미널|beoseu teomineol|bus station|이것은 버스 터미널이에요.|This is “bus station”.
버스 정류장|beoseu jeongnyujang|bus stop|이것은 버스 정류장이에요.|This is “bus stop”.
끌다|kkeulda|to tow
잭|jaek|jack|이것은 잭이에요.|This is “jack”.
부스터 케이블|buseuteo keibeul|jump leads|이것은 부스터 케이블이에요.|This is “jump leads”.
스노체인|seunochein|snow chains|이것은 스노체인이에요.|This is “snow chains”.
# Bus (2/3)|More from this topic.|bus
요금|yogeum|fare|이것은 요금이에요.|This is “fare”.
할인|harin|concession|이것은 할인이에요.|This is “concession”.
셔틀버스|syeoteulbeoseu|shuttle bus|이것은 셔틀버스예요.|This is “shuttle bus”.
스쿨버스|seukulbeoseu|school bus|이것은 스쿨버스예요.|This is “school bus”.
수리하다|surihada|to repair
스페어타이어|seupeeotaieo|spare wheel|이것은 스페어타이어예요.|This is “spare wheel”.
견인차|gyeonincha|tow truck|이것은 견인차예요.|This is “tow truck”.
안전 삼각대|anjeon samgakdae|warning triangle|이것은 안전 삼각대예요.|This is “warning triangle”.
# Bus (3/3)|More from this topic.|bus
버스|beoseu|bus|이것은 버스예요.|This is “bus”.
대형 버스|daehyeong beoseu|coach|이것은 대형 버스예요.|This is “coach”.
소형 버스|sohyeong beoseu|minibus|이것은 소형 버스예요.|This is “minibus”.
버스를 잡아타다|beoseureul jabatada|to catch the bus
# In town (1/2)|New topic: In town.|in town
카페|kape|café|이것은 카페예요.|This is “café”.
교회|gyohoe|church|이것은 교회예요.|This is “church”.
영화관|yeonghwagwan|cinema|이것은 영화관이에요.|This is “cinema”.
콘퍼런스 센터|konpeoreonseu senteo|conference centre|이것은 콘퍼런스 센터예요.|This is “conference centre”.
법원|beobwon|courthouse|이것은 법원이에요.|This is “courthouse”.
세탁소|setakso|dry cleaner’s|이것은 세탁소예요.|This is “dry cleaner’s”.
소방서|sobangseo|fire station|이것은 소방서예요.|This is “fire station”.
분수|bunsu|fountain|이것은 분수예요.|This is “fountain”.
# In town (2/2)|More from this topic.|in town
모스크|moseukeu|mosque|이것은 모스크예요.|This is “mosque”.
사무실 건물|samusil geonmul|office block|이것은 사무실 건물이에요.|This is “office block”.
공원|gongwon|park|이것은 공원이에요.|This is “park”.
경찰서|gyeongchalseo|police station|이것은 경찰서예요.|This is “police station”.
쇼핑몰|syopingmol|shopping centre|이것은 쇼핑몰이에요.|This is “shopping centre”.
시청|sicheong|town hall|이것은 시청이에요.|This is “town hall”.
# Clothing and footwear (1/8)|New topic: Clothing and footwear.|clothing and footwear
탈의실|taruisil|fitting room|이것은 탈의실이에요.|This is “fitting room”.
옷|ot|clothes/clothing
액세서리|aekseseori|accessories|이것은 액세서리예요.|This is “accessories”.
화장품|hwajangpum|cosmetics|이것은 화장품이에요.|This is “cosmetics”.
의류|uiryu|fashion|이것은 의류예요.|This is “fashion”.
식음료|sigeumnyo|food and drink|이것은 식음료예요.|This is “food and drink”.
신발|sinbal|footwear|이것은 신발이에요.|This is “footwear”.
가구|gagu|furniture|이것은 가구예요.|This is “furniture”.
# Clothing and footwear (2/8)|More from this topic.|clothing and footwear
속옷|sogot|underwear|이것은 속옷이에요.|This is “underwear”.
주방용품|jubangyongpum|kitchenware|이것은 주방용품이에요.|This is “kitchenware”.
가죽 제품|gajuk jepum|leather goods|이것은 가죽 제품이에요.|This is “leather goods”.
조명|jomyeong|lighting|이것은 조명이에요.|This is “lighting”.
여성 속옷|yeoseong sogot|lingerie|이것은 여성 속옷이에요.|This is “lingerie”.
가정용 직물 제품|gajeongyong jingmul jepum|soft furnishings|이것은 가정용 직물 제품이에요.|This is “soft furnishings”.
장난감|jangnangam|toys|이것은 장난감이에요.|This is “toys”.
지갑|jigap|wallet/purse
# Clothing and footwear (3/8)|More from this topic.|clothing and footwear
우산|usan|umbrella|이것은 우산이에요.|This is “umbrella”.
향수|hyangsu|perfume|이것은 향수예요.|This is “perfume”.
남성용 스킨케어|namseongyong seukinkeeo|aftershave|이것은 남성용 스킨케어예요.|This is “aftershave”.
보석류|boseongnyu|jewellery|이것은 보석류예요.|This is “jewellery”.
모직|mojik|wool|이것은 모직이에요.|This is “wool”.
비키니|bikini|bikini|이것은 비키니예요.|This is “bikini”.
블라우스|beullauseu|blouse|이것은 블라우스예요.|This is “blouse”.
외투|oetu|coat|이것은 외투예요.|This is “coat”.
# Clothing and footwear (4/8)|More from this topic.|clothing and footwear
실내용 가운|sillaeyong gaun|dressing gown|이것은 실내용 가운이에요.|This is “dressing gown”.
멜빵 바지|melppang baji|dungarees|이것은 멜빵 바지예요.|This is “dungarees”.
데님|denim|denim|이것은 데님이에요.|This is “denim”.
가죽|gajuk|leather|이것은 가죽이에요.|This is “leather”.
실크|silkeu|silk|이것은 실크예요.|This is “silk”.
재킷|jaekit|jacket|이것은 재킷이에요.|This is “jacket”.
청바지|cheongbaji|jeans|이것은 청바지예요.|This is “jeans”.
트레이닝 바지|teureining baji|jogging bottoms|이것은 트레이닝 바지예요.|This is “jogging bottoms”.
# Clothing and footwear (5/8)|More from this topic.|clothing and footwear
스웨터|seuweteo|jumper|이것은 스웨터예요.|This is “jumper”.
레깅스|regingseu|leggings|이것은 레깅스예요.|This is “leggings”.
옷 사이즈|ot saijeu|size (clothing)
신발 사이즈|sinbal saijeu|size (shoe)
입어 보다|ibeo boda|to try on
딱 맞다|ttak matda|to fit
팬티|paenti|pants|이것은 팬티예요.|This is “pants”.
잠옷|jamot|pyjamas|이것은 잠옷이에요.|This is “pyjamas”.
# Clothing and footwear (6/8)|More from this topic.|clothing and footwear
셔츠|syeocheu|shirt|이것은 셔츠예요.|This is “shirt”.
반바지|banbaji|shorts|이것은 반바지예요.|This is “shorts”.
치마|chima|skirt|이것은 치마예요.|This is “skirt”.
양말|yangmal|socks|이것은 양말이에요.|This is “socks”.
운동복 상의|undongbok sangui|sweatshirt|이것은 운동복 상의예요.|This is “sweatshirt”.
원피스 수영복|wonpiseu suyeongbok|swimsuit|이것은 원피스 수영복이에요.|This is “swimsuit”.
야구 모자|yagu moja|baseball cap|이것은 야구 모자예요.|This is “baseball cap”.
벨트|belteu|belt|이것은 벨트예요.|This is “belt”.
# Clothing and footwear (7/8)|More from this topic.|clothing and footwear
팔찌|paljji|bracelet|이것은 팔찌예요.|This is “bracelet”.
여성용 구두|yeoseongyong gudu|court shoes|이것은 여성용 구두예요.|This is “court shoes”.
하이힐|haihil|high heels|이것은 하이힐이에요.|This is “high heels”.
(스리피스) 정장|(seuripiseu) jeongjang|(three-piece) suit
넥타이|nektai|tie|이것은 넥타이예요.|This is “tie”.
스타킹|seutaking|tights|이것은 스타킹이에요.|This is “tights”.
귀걸이|gwigeori|earrings|이것은 귀걸이예요.|This is “earrings”.
장갑|janggap|gloves|이것은 장갑이에요.|This is “gloves”.
# Clothing and footwear (8/8)|More from this topic.|clothing and footwear
핸드백|haendeubaek|handbag|이것은 핸드백이에요.|This is “handbag”.
끈 달린 신발|kkeun dallin sinbal|lace-up shoes|이것은 끈 달린 신발이에요.|This is “lace-up shoes”.
샌들|saendeul|sandals|이것은 샌들이에요.|This is “sandals”.
바지|baji|trousers|이것은 바지예요.|This is “trousers”.
티셔츠|tisyeocheu|T-shirt|이것은 티셔츠예요.|This is “T-shirt”.
방수 재킷|bangsu jaekit|waterproof jacket|이것은 방수 재킷이에요.|This is “waterproof jacket”.
목걸이|mokgeori|necklace|이것은 목걸이예요.|This is “necklace”.
스카프|seukapeu|scarf|이것은 스카프예요.|This is “scarf”.
털모자|teolmoja|woolly hat|이것은 털모자예요.|This is “woolly hat”.
슬리퍼|seullipeo|slippers|이것은 슬리퍼예요.|This is “slippers”.
운동화|undonghwa|trainers|이것은 운동화예요.|This is “trainers”.
# Communication and it (1/5)|New topic: Communication and it.|communication and it
우편|upyeon|post|이것은 우편이에요.|This is “post”.
소셜 미디어|sosyeol midieo|social media|이것은 소셜 미디어예요.|This is “social media”.
이메일|imeil|email|이것은 이메일이에요.|This is “email”.
이메일 주소|imeil juso|email address|이것은 이메일 주소예요.|This is “email address”.
인터넷|inteonet|internet|이것은 인터넷이에요.|This is “internet”.
와이파이|waipai|WiFi|이것은 와이파이예요.|This is “WiFi”.
떡볶이|tteokbokki|spicy rice cakes|이것은 떡볶이예요.|This is “spicy rice cakes”.
호빵|hoppang|steamed bun|이것은 호빵이에요.|This is “steamed bun”.
# Communication and it (2/5)|More from this topic.|communication and it
웹 사이트|wep saiteu|website|이것은 웹 사이트예요.|This is “website”.
링크|ringkeu|link|이것은 링크예요.|This is “link”.
아이콘|aikon|icon|이것은 아이콘이에요.|This is “icon”.
앱|aep|app|이것은 앱이에요.|This is “app”.
데이터|deiteo|data|이것은 데이터예요.|This is “data”.
휴대폰|hyudaepon|mobile phone|이것은 휴대폰이에요.|This is “mobile phone”.
회오리 감자|hoeori gamja|tornado potato|이것은 회오리 감자예요.|This is “tornado potato”.
삼각김밥|samgakgimbap|triangle gimbap|이것은 삼각김밥이에요.|This is “triangle gimbap”.
# Communication and it (3/5)|More from this topic.|communication and it
유선 전화|yuseon jeonhwa|landline|이것은 유선 전화예요.|This is “landline”.
전화|jeonhwa|phone call|이것은 전화예요.|This is “phone call”.
문자 메시지|munja mesiji|text message|이것은 문자 메시지예요.|This is “text message”.
음성 메시지|eumseong mesiji|voice mail|이것은 음성 메시지예요.|This is “voice mail”.
터치스크린|teochiseukeurin|touchscreen|이것은 터치스크린이에요.|This is “touchscreen”.
화면|hwamyeon|screen|이것은 화면이에요.|This is “screen”.
버튼|beoteun|button|이것은 버튼이에요.|This is “button”.
케이블|keibeul|cable|이것은 케이블이에요.|This is “cable”.
# Communication and it (4/5)|More from this topic.|communication and it
충전기|chungjeongi|charger|이것은 충전기예요.|This is “charger”.
컴퓨터|keompyuteo|computer|이것은 컴퓨터예요.|This is “computer”.
키보드|kibodeu|keyboard|이것은 키보드예요.|This is “keyboard”.
(온라인에) 게시하다|(ollaine) gesihada|to post (online)
다운받다/ 업로드하다|daunbatda/eomnodeuhada|to download/upload
마우스|mauseu|mouse|이것은 마우스예요.|This is “mouse”.
마우스 패드|mauseu paedeu|mouse mat|이것은 마우스 패드예요.|This is “mouse mat”.
폰 케이스|pon keiseu|phone case|이것은 폰 케이스예요.|This is “phone case”.
# Communication and it (5/5)|More from this topic.|communication and it
보조 배터리 팩|bojo baeteori paek|power pack|이것은 보조 배터리 팩이에요.|This is “power pack”.
전원을 켜다/끄다|jeonwoneul kyeoda/ kkeuda|to switch on/off
클릭하다|keullikada|to click on
심 카드|sim kadeu|SIM card|이것은 심 카드예요.|This is “SIM card”.
스마트폰|seumateupon|smartphone|이것은 스마트폰이에요.|This is “smartphone”.
태블릿 피시|taebeullit pisi|tablet|이것은 태블릿 피시예요.|This is “tablet”.
무선 공유기|museon gongyugi|wireless router|이것은 무선 공유기예요.|This is “wireless router”.
전화하다|jeonhwahada|to make a phone call
문자를 보내다|munjareul bonaeda|to send a text
휴대폰을 충전하다|hyudaeponeul chungjeonhada|to charge your phone
# Education (1/6)|New topic: Education.|education
어린이집|eorinijip|nursery school|이것은 어린이집이에요.|This is “nursery school”.
초등학교|chodeunghakgyo|elementary school|이것은 초등학교예요.|This is “elementary school”.
중/고등학교|jung/godeunghakgyo|middle/high school
전문대학|jeonmundaehak|college|이것은 전문대학이에요.|This is “college”.
대학교|daehakgyo|university|이것은 대학교예요.|This is “university”.
교장 선생님|gyojang seonsaengnim|headteacher|이것은 교장 선생님이에요.|This is “headteacher”.
수위|suwi|janitor|이것은 수위예요.|This is “janitor”.
수업|sueop|lesson|이것은 수업이에요.|This is “lesson”.
# Education (2/6)|More from this topic.|education
과목|gwamok|subject|이것은 과목이에요.|This is “subject”.
강의|gangui|lecture|이것은 강의예요.|This is “lecture”.
과외|gwaoe|tutorial|이것은 과외예요.|This is “tutorial”.
과제|gwaje|assignment|이것은 과제예요.|This is “assignment”.
숙제|sukje|homework|이것은 숙제예요.|This is “homework”.
시험|siheom|exam|이것은 시험이에요.|This is “exam”.
학위|hagwi|degree|이것은 학위예요.|This is “degree”.
학부생|hakbusaeng|undergraduate|이것은 학부생이에요.|This is “undergraduate”.
# Education (3/6)|More from this topic.|education
대학원생|daehagwonsaeng|postgraduate|이것은 대학원생이에요.|This is “postgraduate”.
강당|gangdang|assembly hall|이것은 강당이에요.|This is “assembly hall”.
운동장|undongjang|playing field|이것은 운동장이에요.|This is “playing field”.
놀이터|noriteo|playground|이것은 놀이터예요.|This is “playground”.
기숙사|gisuksa|halls of residence|이것은 기숙사예요.|This is “halls of residence”.
학생회|haksaenghoe|student union|이것은 학생회예요.|This is “student union”.
학생증|haksaengjeung|student card|이것은 학생증이에요.|This is “student card”.
배우다|baeuda|to learn
# Education (4/6)|More from this topic.|education
가르치다|gareuchida|to teach
복습하다|bokseupada|to revise
교실|gyosil|classroom|이것은 교실이에요.|This is “classroom”.
색연필|saengnyeonpil|colouring pencils|이것은 색연필이에요.|This is “colouring pencils”.
지우개|jiugae|eraser|이것은 지우개예요.|This is “eraser”.
연습장|yeonseupjang|exercise book|이것은 연습장이에요.|This is “exercise book”.
사인펜|sainpen|felt-tip pens|이것은 사인펜이에요.|This is “felt-tip pens”.
만년필|mannyeonpil|fountain pen|이것은 만년필이에요.|This is “fountain pen”.
# Education (5/6)|More from this topic.|education
펀치|peonchi|hole punch|이것은 펀치예요.|This is “hole punch”.
졸업하다|joreopada|to graduate
종이|jongi|paper|이것은 종이예요.|This is “paper”.
클립|keullip|paper clip|이것은 클립이에요.|This is “paper clip”.
볼펜|bolpen|pen|이것은 볼펜이에요.|This is “pen”.
필통|piltong|pencil case|이것은 필통이에요.|This is “pencil case”.
학생|haksaeng|pupil|이것은 학생이에요.|This is “pupil”.
자|ja|ruler|이것은 자예요.|This is “ruler”.
# Education (6/6)|More from this topic.|education
책가방|chaekgabang|schoolbag|이것은 책가방이에요.|This is “schoolbag”.
가위|gawi|scissors|이것은 가위예요.|This is “scissors”.
연필깎이|yeonpilkkakki|sharpener|이것은 연필깎이예요.|This is “sharpener”.
호치키스|hochikiseu|stapler|이것은 호치키스예요.|This is “stapler”.
교과서|gyogwaseo|textbook|이것은 교과서예요.|This is “textbook”.
화이트보드|hwaiteubodeu|whiteboard|이것은 화이트보드예요.|This is “whiteboard”.
교정|gyojeong|campus|이것은 교정이에요.|This is “campus”.
학생 식당|haksaeng sikdang|canteen|이것은 학생 식당이에요.|This is “canteen”.
시험을 보다|siheomeul boda|to sit an exam
# Hotel (1/3)|New topic: Hotel.|hotel
여관|yeogwan|inn|이것은 여관이에요.|This is “inn”.
민박|minbak|bed and breakfast|이것은 민박이에요.|This is “bed and breakfast”.
카지노|kajino|casino|이것은 카지노예요.|This is “casino”.
콘서트|konseoteu|concert|이것은 콘서트예요.|This is “concert”.
만담|mandam|crosstalk|이것은 만담이에요.|This is “crosstalk”.
이동 유원지|idong yuwonji|funfair|이것은 이동 유원지예요.|This is “funfair”.
노래방|noraebang|karaoke|이것은 노래방이에요.|This is “karaoke”.
식사 불포함|siksa bulpoham|room only|이것은 식사 불포함이에요.|This is “room only”.
# Hotel (2/3)|More from this topic.|hotel
세 끼 식사 제공|se kki siksa jegong|full board|이것은 세 끼 식사 제공이에요.|This is “full board”.
뮤지컬|myujikeol|musical|이것은 뮤지컬이에요.|This is “musical”.
나이트클럽|naiteukeulleop|nightclub|이것은 나이트클럽이에요.|This is “nightclub”.
오페라|opera|opera|이것은 오페라예요.|This is “opera”.
극장|geukjang|theatre|이것은 극장이에요.|This is “theatre”.
전통 공연|jeontong gongyeon|traditional performance|이것은 전통 공연이에요.|This is “traditional performance”.
두 끼 식사 제공|du kki siksa jegong|half board|이것은 두 끼 식사 제공이에요.|This is “half board”.
룸서비스|rumseobiseu|room service|이것은 룸서비스예요.|This is “room service”.
# Hotel (3/3)|More from this topic.|hotel
모닝콜|moningkol|wake-up call|이것은 모닝콜이에요.|This is “wake-up call”.
방 번호|bang beonho|room number|이것은 방 번호예요.|This is “room number”.
체크인하다|chekeuinhada|to check in
체크아웃하다|chekeuautada|to check out
일인당 하룻밤에|irindang harutbame|per person per night
룸서비스를 주문하다|rumseobiseureul jumunhada|to order room service
# Transport|New topic: Transport.|transport
헬리콥터|hellikopteo|helicopter|이것은 헬리콥터예요.|This is “helicopter”.
조종석|jojongseok|cockpit|이것은 조종석이에요.|This is “cockpit”.
기수|gisu|nose|이것은 기수예요.|This is “nose”.
로터헤드|roteohedeu|rotor|이것은 로터헤드예요.|This is “rotor”.
회전 날개|hoejeon nalgae|blade|이것은 회전 날개예요.|This is “blade”.
후미|humi|tail|이것은 후미예요.|This is “tail”.
# At the shops|New topic: At the shops.|at the shops
아파트|apateu|block of flats|이것은 아파트예요.|This is “block of flats”.
베란다|beranda|balcony
바구니|baguni|basket|이것은 바구니예요.|This is “basket”.
식용유|sigyongnyu|vegetable oil|이것은 식용유예요.|This is “vegetable oil”.
바나나|banana|banana|이것은 바나나예요.|This is “banana”.
빵|ppang|bread|이것은 빵이에요.|This is “bread”.
# Health|New topic: Health.|health
밀크커피|milkeukeopi|coffee with milk|이것은 밀크커피예요.|This is “coffee with milk”.
잔|jan|cup|이것은 잔이에요.|This is “cup”.
잔 받침|jan batchim|saucer|이것은 잔 받침이에요.|This is “saucer”.
구급 상자|gugeup sangja|first-aid kit|이것은 구급 상자예요.|This is “first-aid kit”.
주사기|jusagi|syringe|이것은 주사기예요.|This is “syringe”.
@ Library · Going further (optional)|Pareto tier 2: travel, house, shops, services, leisure, health and festivals. Everything you meet in a normal week.
# Celebrations basics (1/2)|New topic: Celebrations basics.|celebrations basics
축하|chuka|celebration|이것은 축하예요.|This is “celebration”.
생일|saengnil|birthday|이것은 생일이에요.|This is “birthday”.
기념일|ginyeomil|anniversary|이것은 기념일이에요.|This is “anniversary”.
결혼 기념일|gyeolhon ginyeomil|wedding anniversary|이것은 결혼 기념일이에요.|This is “wedding anniversary”.
꽃다발|kkotdabal|bouquet|이것은 꽃다발이에요.|This is “bouquet”.
초콜릿 박스|chokollit bakseu|box of chocolates|이것은 초콜릿 박스예요.|This is “box of chocolates”.
공휴일|gonghyuil|public holiday|이것은 공휴일이에요.|This is “public holiday”.
종교 축제|jonggyo chukje|religious festival|이것은 종교 축제예요.|This is “religious festival”.
# Celebrations basics (2/2)|More from this topic.|celebrations basics
특별한 행사|teukbyeolhan haengsa|special occasion|이것은 특별한 행사예요.|This is “special occasion”.
좋은 소식|joeun sosik|good news|이것은 좋은 소식이에요.|This is “good news”.
불꽃놀이|bulkkonnori|fireworks|이것은 불꽃놀이예요.|This is “fireworks”.
나쁜 소식|nappeun sosik|bad news|이것은 나쁜 소식이에요.|This is “bad news”.
건배하다|geonbaehada|to toast
선물|seonmul|gift|이것은 선물이에요.|This is “gift”.
파티를 열다|patireul yeolda|chukahada to throw a party
# Planet earth basics (1/2)|New topic: Planet earth basics.|planet earth basics
자연 보호 구역|jayeon boho guyeok|nature reserve|이것은 자연 보호 구역이에요.|This is “nature reserve”.
동물원|dongmurwon|zoo|이것은 동물원이에요.|This is “zoo”.
동물|dongmul|animal|이것은 동물이에요.|This is “animal”.
종|jong|species|이것은 종이에요.|This is “species”.
모피|mopi|fur|이것은 모피예요.|This is “fur”.
양모|yangmo|wool|이것은 양모예요.|This is “wool”.
발굽|balgup|hoof|이것은 발굽이에요.|This is “hoof”.
갈기|galgi|mane|이것은 갈기예요.|This is “mane”.
# Planet earth basics (2/2)|More from this topic.|planet earth basics
뿔|ppul|horn|이것은 뿔이에요.|This is “horn”.
깃털|gitteol|feather|이것은 깃털이에요.|This is “feather”.
온혈|onhyeol|warm-blooded|이것은 온혈이에요.|This is “warm-blooded”.
냉혈|naenghyeol|cold-blooded|이것은 냉혈이에요.|This is “cold-blooded”.
짖다|jitda|to bark
가르랑거리다|gareuranggeorida|to purr
으르렁거리다|eureureonggeorida|to growl
# Health basics (1/2)|New topic: Health basics.|health basics
전문의|jeonmunui|specialist|이것은 전문의예요.|This is “specialist”.
구급대원|gugeupdaewon|paramedic|이것은 구급대원이에요.|This is “paramedic”.
통증|tongjeung|pain|이것은 통증이에요.|This is “pain”.
질병|jilbyeong|illness|이것은 질병이에요.|This is “illness”.
정신 건강|jeongsin geongang|mental health|이것은 정신 건강이에요.|This is “mental health”.
치료|chiryo|treatment|이것은 치료예요.|This is “treatment”.
증상|jeungsang|symptom|이것은 증상이에요.|This is “symptom”.
회복|hoebok|recovery|이것은 회복이에요.|This is “recovery”.
# Health basics (2/2)|More from this topic.|health basics
의료 보험|uiryo boheom|health insurance|이것은 의료 보험이에요.|This is “health insurance”.
건강하다|geonganghada|healthy
몸이 좋지 않다|momi jochi anta|to be unwell
회복하다|hoebokada|to recover
보살피다|bosalpida|to look after
치료하다|chiryohada|to treat
환자|hwanja|patient|이것은 환자예요.|This is “patient”.
약국|yakguk|pharmacy|이것은 약국이에요.|This is “pharmacy”.
# Sport basics (1/3)|New topic: Sport basics.|sport basics
토너먼트|toneomeonteu|tournament|이것은 토너먼트예요.|This is “tournament”.
대회|daehoe|competition|이것은 대회예요.|This is “competition”.
리그|rigeu|league|이것은 리그예요.|This is “league”.
우승자|useungja|champion|이것은 우승자예요.|This is “champion”.
경쟁자|gyeongjaengja|competitor|이것은 경쟁자예요.|This is “competitor”.
팀원|timwon|teammate|이것은 팀원이에요.|This is “teammate”.
운동선수|undongseonsu|sportsperson|이것은 운동선수예요.|This is “sportsperson”.
코치|kochi|coach|이것은 코치예요.|This is “coach”.
# Sport basics (2/3)|More from this topic.|sport basics
감독|gamdok|manager|이것은 감독이에요.|This is “manager”.
경기|gyeonggi|match|이것은 경기예요.|This is “match”.
점수|jeomsu|points|이것은 점수예요.|This is “points”.
사물함|samulham|locker|이것은 사물함이에요.|This is “locker”.
지도하다|jidohada|to coach
겨루다|gyeoruda|to compete
득점하다|deukjeomhada|to score
비기다|bigida|to draw
# Sport basics (3/3)|More from this topic.|sport basics
공공 체육 시설|gonggong cheyuk siseol|leisure centre|이것은 공공 체육 시설이에요.|This is “leisure centre”.
메달|medal|medal|이것은 메달이에요.|This is “medal”.
시상대|sisangdae|podium|이것은 시상대예요.|This is “podium”.
심판|simpan|referee|이것은 심판이에요.|This is “referee”.
득점 게시판|deukjeom gesipan|scoreboard|이것은 득점 게시판이에요.|This is “scoreboard”.
샤워장|syawojang|showers|이것은 샤워장이에요.|This is “showers”.
관중|gwanjung|spectators|이것은 관중이에요.|This is “spectators”.
경기장|gyeonggijang|stadium|이것은 경기장이에요.|This is “stadium”.
관중석|gwanjungseok|stands|이것은 관중석이에요.|This is “stands”.
팀|tim|team|이것은 팀이에요.|This is “team”.
우승컵|useungkeop|trophy|이것은 우승컵이에요.|This is “trophy”.
# Phrases · Leisure basics|New topic: Leisure basics.|leisure basics
... 에 관심이 있다|... e gwansimi itda|to be interested in...
# Leisure basics (1/2)|More from this topic.|leisure basics
활동|hwaldong|activity|이것은 활동이에요.|This is “activity”.
취미|chwimi|hobby/pastime
쉬다|swida|to relax
즐기다|jeulgida|to enjoy
요리|yori|cooking|이것은 요리예요.|This is “cooking”.
직접 수리·조립하기|jikjeop suri·joripagi|DIY
게임|geim|gaming|이것은 게임이에요.|This is “gaming”.
노래방 가기|noraebang gagi|going to karaoke|이것은 노래방 가기예요.|This is “going to karaoke”.
# Leisure basics (2/2)|More from this topic.|leisure basics
조깅|joging|jogging|이것은 조깅이에요.|This is “jogging”.
음악 듣기|eumak deutgi|listening to music|이것은 음악 듣기예요.|This is “listening to music”.
독서|dokseo|reading|이것은 독서예요.|This is “reading”.
쇼핑|syoping|shopping|이것은 쇼핑이에요.|This is “shopping”.
운동|undong|sports|이것은 운동이에요.|This is “sports”.
걷기|geotgi|walking|이것은 걷기예요.|This is “walking”.
티브이/영화 보기|tibeui/yeonghwa bogi|watching TV/films
시간을 보내다|siganeul bonaeda|to pass the time
# Day-to-day basics|New topic: Day-to-day basics.|day-to-day basics
옷을 입다|oseul ipda|to get dressed
도착하다|dochakada|to arrive
떠나다|tteonada|to leave
공부하다|gongbuhada|to study
일하다|ilhada|to work
친구를 만나다|chingureul mannada|to meet friends
집에 가다|jibe gada|to go home
# At the shops basics (1/3)|New topic: At the shops basics.|at the shops basics
상점|sangjeom|shop|이것은 상점이에요.|This is “shop”.
슈퍼마켓|syupeomaket|supermarket|이것은 슈퍼마켓이에요.|This is “supermarket”.
구멍가게|gumeonggage|corner shop|이것은 구멍가게예요.|This is “corner shop”.
쇼핑센터|syopingsenteo|shopping centre|이것은 쇼핑센터예요.|This is “shopping centre”.
시장|sijang|market|이것은 시장이에요.|This is “market”.
현금|hyeongeum|cash|이것은 현금이에요.|This is “cash”.
잔돈|jandon|change|이것은 잔돈이에요.|This is “change”.
비밀번호|bimilbeonho|PIN|이것은 비밀번호예요.|This is “PIN”.
# At the shops basics (2/3)|More from this topic.|at the shops basics
계산대|gyesandae|checkout|이것은 계산대예요.|This is “checkout”.
교환|gyohwan|exchange|이것은 교환이에요.|This is “exchange”.
환불|hwanbul|refund|이것은 환불이에요.|This is “refund”.
영수증|yeongsujeung|receipt|이것은 영수증이에요.|This is “receipt”.
쿠폰|kupon|voucher|이것은 쿠폰이에요.|This is “voucher”.
상품권|sangpumgwon|gift voucher|이것은 상품권이에요.|This is “gift voucher”.
구경하다|gugyeonghada|to browse
사다|sada|to buy
# At the shops basics (3/3)|More from this topic.|at the shops basics
계산하다|gyesanhada|to pay
(온라인에서) 사다|(ollaineseo) sada|to shop (online)
지폐|jipye|banknotes|이것은 지폐예요.|This is “banknotes”.
카드 단말기|kadeu danmalgi|card reader|이것은 카드 단말기예요.|This is “card reader”.
동전|dongjeon|coins|이것은 동전이에요.|This is “coins”.
직불/신용 카드|jikbul/sinyong kadeu|debit/credit card
종이봉투|jongibongtu|paper bag|이것은 종이봉투예요.|This is “paper bag”.
# In the home basics (1/2)|New topic: In the home basics.|in the home basics
건물|geonmul|building|이것은 건물이에요.|This is “building”.
주소|juso|address|이것은 주소예요.|This is “address”.
교외|gyowae|suburb|이것은 교외예요.|This is “suburb”.
부동산 중개인|budongsan junggaein|estate agent|이것은 부동산 중개인이에요.|This is “estate agent”.
집주인|jibjuin|landlord/landlady
세입자|seibja|tenant|이것은 세입자예요.|This is “tenant”.
이웃|iut|neighbour|이것은 이웃이에요.|This is “neighbour”.
주택 담보 대출|jutaek dambo daechul|mortgage|이것은 주택 담보 대출이에요.|This is “mortgage”.
# In the home basics (2/2)|More from this topic.|in the home basics
집세|jipse|rent|이것은 집세예요.|This is “rent”.
임대하다|imdaehada|to rent
소유하다|soyuhada|to own
이사하다|isahada|to move house
방갈로|banggallo|bungalow|이것은 방갈로예요.|This is “bungalow”.
중정형주택|jungjeonghyeongjeotaek|courtyard house|이것은 중정형주택이에요.|This is “courtyard house”.
단독주택|dandokjutaek|detached house|이것은 단독주택이에요.|This is “detached house”.
고층아파트|gocheungapateu|high-rise block|이것은 고층아파트예요.|This is “high-rise block”.
원룸|wollum|studio flat|이것은 원룸이에요.|This is “studio flat”.
저택|jeotaek|villa|이것은 저택이에요.|This is “villa”.
# Transport basics (1/3)|New topic: Transport basics.|transport basics
길|gil|street|이것은 길이에요.|This is “street”.
통근자|tonggeunja|commuter|이것은 통근자예요.|This is “commuter”.
운전자|unjeonja|driver|이것은 운전자예요.|This is “driver”.
승객|seunggaek|passenger|이것은 승객이에요.|This is “passenger”.
보행자|bohaengja|pedestrian|이것은 보행자예요.|This is “pedestrian”.
교통|gyotong|traffic|이것은 교통이에요.|This is “traffic”.
교통 체증|gyotong chejeung|traffic jam|이것은 교통 체증이에요.|This is “traffic jam”.
출퇴근 시간|chultoegeun sigan|rush hour|이것은 출퇴근 시간이에요.|This is “rush hour”.
# Transport basics (2/3)|More from this topic.|transport basics
대중교통|daejunggyotong|public transport|이것은 대중교통이에요.|This is “public transport”.
택시|taeksi|taxi|이것은 택시예요.|This is “taxi”.
택시 승차장|taeksi seungchajang|taxi rank|이것은 택시 승차장이에요.|This is “taxi rank”.
방향|banghyang|directions|이것은 방향이에요.|This is “directions”.
경로|gyeongno|route|이것은 경로예요.|This is “route”.
걷다|geotda|to walk
운전하다|unjeonhada|to drive
돌다|dolda|to turn
# Transport basics (3/3)|More from this topic.|transport basics
통근하다|tonggeunhada|to commute
지도|jido|map|이것은 지도예요.|This is “map”.
표지판|pyojipan|road sign|이것은 표지판이에요.|This is “road sign”.
시간표|siganpyo|timetable|이것은 시간표예요.|This is “timetable”.
택시를 타다|taeksireul tada|to take a taxi
# Car (1/7)|New topic: Car.|car
승합차|seunghapcha|people carrier|이것은 승합차예요.|This is “people carrier”.
캠핑 트레일러|kaemping teureilleo|caravan|이것은 캠핑 트레일러예요.|This is “caravan”.
캠핑카|kaempingka|motorhome|이것은 캠핑카예요.|This is “motorhome”.
조수석|josuseok|passenger seat|이것은 조수석이에요.|This is “passenger seat”.
운전석|unjeonseok|driver’s seat|이것은 운전석이에요.|This is “driver’s seat”.
뒷자석|dwitjaseok|back seat|이것은 뒷자석이에요.|This is “back seat”.
카시트|kasiteu|child seat|이것은 카시트예요.|This is “child seat”.
선루프|seollupeu|sunroof|이것은 선루프예요.|This is “sunroof”.
# Car (2/7)|More from this topic.|car
엔진|enjin|engine|이것은 엔진이에요.|This is “engine”.
자동변속기 차량|jadongbyeonsokgi charyang|automatic|이것은 자동변속기 차량이에요.|This is “automatic”.
전기|jeongi|electric|이것은 전기예요.|This is “electric”.
하이브리드|haibeurideu|hybrid|이것은 하이브리드예요.|This is “hybrid”.
배터리|baeteori|battery|이것은 배터리예요.|This is “battery”.
브레이크|beureikeu|brake|이것은 브레이크예요.|This is “brake”.
액셀|aeksel|accelerator|이것은 액셀이에요.|This is “accelerator”.
에어컨|eeokeon|air conditioning|이것은 에어컨이에요.|This is “air conditioning”.
# Car (3/7)|More from this topic.|car
클러치|keulleochi|clutch|이것은 클러치예요.|This is “clutch”.
배기관|baegigwan|exhaust (pipe)
연료 탱크|yeollyo taengkeu|fuel tank|이것은 연료 탱크예요.|This is “fuel tank”.
기어 박스|gieo bakseu|gearbox|이것은 기어 박스예요.|This is “gearbox”.
음주 측정기|eumju cheukjeonggi|Breathalyser®|이것은 음주 측정기예요.|This is “Breathalyser®”.
변속기|byeonsokgi|transmission|이것은 변속기예요.|This is “transmission”.
감속하다|gamsokada|to brake
추월하다|chuwolhada|to overtake
# Car (4/7)|More from this topic.|car
주차하다|juchahada|to park
후진하다|hujinhada|to reverse
속도를 줄이다|sokdoreul jurida|to slow down
속도를 높이다|sokdoreul nopida|to speed
계기판|gyegipan|dashboard|이것은 계기판이에요.|This is “dashboard”.
연료계|yeollyogye|fuel gauge|이것은 연료계예요.|This is “fuel gauge”.
변속 레버|byeonsok rebeo|gearstick|이것은 변속 레버예요.|This is “gearstick”.
글로브박스|geullobeubakseu|glove compartment|이것은 글로브박스예요.|This is “glove compartment”.
# Car (5/7)|More from this topic.|car
바퀴|bakwi|wheel|이것은 바퀴예요.|This is “wheel”.
트렁크|teureongkeu|boot|이것은 트렁크예요.|This is “boot”.
지붕|jibung|roof|이것은 지붕이에요.|This is “roof”.
문|mun|door|이것은 문이에요.|This is “door”.
핸드 브레이크|haendeu beureikeu|handbrake|이것은 핸드 브레이크예요.|This is “handbrake”.
머리 받침대|meori batchimdae|headrest|이것은 머리 받침대예요.|This is “headrest”.
시동장치|sidongjangchi|ignition|이것은 시동장치예요.|This is “ignition”.
백미러|baengmireo|rearview mirror|이것은 백미러예요.|This is “rearview mirror”.
# Car (6/7)|More from this topic.|car
창문|changmun|window|이것은 창문이에요.|This is “window”.
펜더|pendeo|wing|이것은 펜더예요.|This is “wing”.
타이어|taieo|tyre|이것은 타이어예요.|This is “tyre”.
번호판|beonhopan|number plate|이것은 번호판이에요.|This is “number plate”.
멈추다|meomchuda|to stop
내비게이션|naebigeisyeon|sat nav|이것은 내비게이션이에요.|This is “sat nav”.
안전벨트|anjeonbelteu|seatbelt|이것은 안전벨트예요.|This is “seatbelt”.
속도계|sokdogye|speedometer|이것은 속도계예요.|This is “speedometer”.
# Car (7/7)|More from this topic.|car
핸들|haendeul|steering wheel|이것은 핸들이에요.|This is “steering wheel”.
범퍼|beompeo|bumper|이것은 범퍼예요.|This is “bumper”.
보닛|bonit|bonnet|이것은 보닛이에요.|This is “bonnet”.
앞유리|apyuri|windscreen|이것은 앞유리예요.|This is “windscreen”.
와이퍼|waipeo|windscreen wiper|이것은 와이퍼예요.|This is “windscreen wiper”.
사이드 미러|saideu mireo|wing mirror|이것은 사이드 미러예요.|This is “wing mirror”.
시동을 걸다|sidongeul geolda|to start the engine
# Driving (1/4)|New topic: Driving.|driving
모퉁이|motungi|corner|이것은 모퉁이예요.|This is “corner”.
출구|chulgu|exit|이것은 출구예요.|This is “exit”.
진입로|jinimno|slip road|이것은 진입로예요.|This is “slip road”.
차량 일시 대피소|charyang ilsi daepiso|layby|이것은 차량 일시 대피소예요.|This is “layby”.
제한 속도|jehan sokdo|speed limit|이것은 제한 속도예요.|This is “speed limit”.
우회로|uhoero|diversion|이것은 우회로예요.|This is “diversion”.
도로 공사|doro gongsa|roadworks|이것은 도로 공사예요.|This is “roadworks”.
전조등|jeonjodeung|headlight|이것은 전조등이에요.|This is “headlight”.
# Driving (2/4)|More from this topic.|driving
주차권 발매기|juchagwon balmaegi|parking meter|이것은 주차권 발매기예요.|This is “parking meter”.
운전면허증|unjeonmyeonheojeung|driving licence|이것은 운전면허증이에요.|This is “driving licence”.
자동차 등록증|jadongcha deungnokjeung|car registration document|이것은 자동차 등록증이에요.|This is “car registration document”.
자동차 보험|jadongcha boheom|car insurance|이것은 자동차 보험이에요.|This is “car insurance”.
렌터카|renteoka|car hire/rental
무연 휘발유|muyeon hwiballyu|unleaded petrol|이것은 무연 휘발유예요.|This is “unleaded petrol”.
디젤유|dijeryu|diesel|이것은 디젤유예요.|This is “diesel”.
방향 지시등|banghyang jisideung|indicator|이것은 방향 지시등이에요.|This is “indicator”.
# Driving (3/4)|More from this topic.|driving
충전소|chungjeonso|charging point|이것은 충전소예요.|This is “charging point”.
다리|dari|bridge|이것은 다리예요.|This is “bridge”.
주차장|juchajang|car park|이것은 주차장이에요.|This is “car park”.
세차장|sechajang|car wash|이것은 세차장이에요.|This is “car wash”.
주유기|juyugi|fuel pump|이것은 주유기예요.|This is “fuel pump”.
분기점|bungijeom|junction|이것은 분기점이에요.|This is “junction”.
연석|yeonseok|kerb|이것은 연석이에요.|This is “kerb”.
차선|chaseon|lane|이것은 차선이에요.|This is “lane”.
# Driving (4/4)|More from this topic.|driving
고속 도로|gosok doro|motorway|이것은 고속 도로예요.|This is “motorway”.
주차 공간|jucha gonggan|parking space|이것은 주차 공간이에요.|This is “parking space”.
인도|indo|pavement|이것은 인도예요.|This is “pavement”.
주유소|juyuso|petrol station|이것은 주유소예요.|This is “petrol station”.
# Rail travel (1/3)|New topic: Rail travel.|rail travel
여객 열차|yeogaek yeolcha|passenger train|이것은 여객 열차예요.|This is “passenger train”.
화물 열차|hwamul yeolcha|freight train|이것은 화물 열차예요.|This is “freight train”.
객차|gaekcha|coach|이것은 객차예요.|This is “coach”.
철도 승무원|cheoldo seungmuwon|porter|이것은 철도 승무원이에요.|This is “porter”.
경비원|gyeongbiwon|guard|이것은 경비원이에요.|This is “guard”.
선로|seollo|line|이것은 선로예요.|This is “line”.
지하철 역|jihacheol yeok|metro station|이것은 지하철 역이에요.|This is “metro station”.
수하물 보관소|suhamul bogwanso|left luggage|이것은 수하물 보관소예요.|This is “left luggage”.
# Rail travel (2/3)|More from this topic.|rail travel
편도표|pyeondopyo|single ticket|이것은 편도표예요.|This is “single ticket”.
특별실|teukbyeolsil|first-class|이것은 특별실이에요.|This is “first-class”.
일반실|ilbansil|standard-class|이것은 일반실이에요.|This is “standard-class”.
기차를 환승하다|gichareul hwanseunghada|to change trains
침대 객실|chimdae gaeksil|couchette|이것은 침대 객실이에요.|This is “couchette”.
출발 안내 전광판|chulbal annae jeongwangpan|departure board|이것은 출발 안내 전광판이에요.|This is “departure board”.
고속열차|gosogyeolcha|KTX|이것은 고속열차예요.|This is “KTX”.
경전철|gyeongjeoncheol|light railway|이것은 경전철이에요.|This is “light railway”.
# Rail travel (3/3)|More from this topic.|rail travel
기관차|gigwancha|locomotive|이것은 기관차예요.|This is “locomotive”.
선반|seonban|luggage rack|이것은 선반이에요.|This is “luggage rack”.
지하철|jihacheol|metro|이것은 지하철이에요.|This is “metro”.
승강장|seunggangjang|platform|이것은 승강장이에요.|This is “platform”.
식당칸|sikdangkan|restaurant car|이것은 식당칸이에요.|This is “restaurant car”.
신호소|sinhoso|signal box|이것은 신호소예요.|This is “signal box”.
표|pyo|ticket|이것은 표예요.|This is “ticket”.
개찰구|gaechalgu|ticket barrier|이것은 개찰구예요.|This is “ticket barrier”.
매표소|maepyoso|ticket office|이것은 매표소예요.|This is “ticket office”.
# Air travel (1/5)|New topic: Air travel.|air travel
항공사|hanggongsa|airline|이것은 항공사예요.|This is “airline”.
항공편|hanggongpyeon|flight|이것은 항공편이에요.|This is “flight”.
도착/출발|dochak/chulbal|Arrivals/Departures
보안|boan|security|이것은 보안이에요.|This is “security”.
출입국 심사대|churipguk simsadae|passport control|이것은 출입국 심사대예요.|This is “passport control”.
세관|segwan|customs|이것은 세관이에요.|This is “customs”.
승무원|seungmuwon|cabin crew|이것은 승무원이에요.|This is “cabin crew”.
기차|gicha|train|이것은 기차예요.|This is “train”.
# Air travel (2/5)|More from this topic.|air travel
비지니스 클래스|bijiniseu keullaeseu|business class|이것은 비지니스 클래스예요.|This is “business class”.
이코노미 클래스|ikonomi keullaeseu|economy class|이것은 이코노미 클래스예요.|This is “economy class”.
통로|tongno|aisle|이것은 통로예요.|This is “aisle”.
간이 탁자|gani takja|tray table|이것은 간이 탁자예요.|This is “tray table”.
좌석 위 선반|jwaseok wi seonban|overhead locker|이것은 좌석 위 선반이에요.|This is “overhead locker”.
날개|nalgae|wing|이것은 날개예요.|This is “wing”.
기차역|gichayeok|train station|이것은 기차역이에요.|This is “train station”.
기체|giche|fuselage|이것은 기체예요.|This is “fuselage”.
# Air travel (3/5)|More from this topic.|air travel
화물칸|hwamulkan|hold|이것은 화물칸이에요.|This is “hold”.
위탁 수하물|witak suhamul|hold luggage|이것은 위탁 수하물이에요.|This is “hold luggage”.
휴대 수하물|hyudae suhamul|hand luggage|이것은 휴대 수하물이에요.|This is “hand luggage”.
기내 수하물|ginae suhamul|cabin baggage|이것은 기내 수하물이에요.|This is “cabin baggage”.
초과 수하물|chogwa suhamul|excess baggage|이것은 초과 수하물이에요.|This is “excess baggage”.
연결 항공편|yeongyeol hanggongpyeon|connecting flight|이것은 연결 항공편이에요.|This is “connecting flight”.
시차로 인한 피로|sicharo inhan piro|jetlag|이것은 시차로 인한 피로예요.|This is “jetlag”.
항공기|hanggonggi|aeroplane|이것은 항공기예요.|This is “aeroplane”.
# Air travel (4/5)|More from this topic.|air travel
공항|gonghang|airport|이것은 공항이에요.|This is “airport”.
수하물 찾는 곳|suhamul channeun got|baggage reclaim|이것은 수하물 찾는 곳이에요.|This is “baggage reclaim”.
탑승권|tapseunggwon|boarding card|이것은 탑승권이에요.|This is “boarding card”.
기내|ginae|cabin|이것은 기내예요.|This is “cabin”.
탑승 수속 창구|tapseung susok changgu|check-in desk|이것은 탑승 수속 창구예요.|This is “check-in desk”.
면세점|myeonsejeom|duty-free shop|이것은 면세점이에요.|This is “duty-free shop”.
큰 손가방|keun songabang|holdall|이것은 큰 손가방이에요.|This is “holdall”.
안내판|annaepan|information board|이것은 안내판이에요.|This is “information board”.
# Air travel (5/5)|More from this topic.|air travel
수하물 카트|suhamul kateu|luggage trolley|이것은 수하물 카트예요.|This is “luggage trolley”.
여권|yeogwon|passport|이것은 여권이에요.|This is “passport”.
조종사|jojongsa|pilot|이것은 조종사예요.|This is “pilot”.
활주로|hwaljuro|runway|이것은 활주로예요.|This is “runway”.
여행 가방|yeohaeng gabang|suitcase|이것은 여행 가방이에요.|This is “suitcase”.
터미널|teomineol|terminal|이것은 터미널이에요.|This is “terminal”.
(온라인) 탑승 수속|(ollain) tapseung susok|to check in (online)
# Bicycle (1/2)|New topic: Bicycle.|bicycle
자전거 타는 사람|jajeongeo taneun saram|cyclist|이것은 자전거 타는 사람이에요.|This is “cyclist”.
산악 자전거|sanak jajeongeo|mountain bike|이것은 산악 자전거예요.|This is “mountain bike”.
로드 바이크|rodeu baikeu|road bike|이것은 로드 바이크예요.|This is “road bike”.
대여|daeyeo|rental/hire
대여소|daeyeoso|rental place|이것은 대여소예요.|This is “rental place”.
자전거 거치대|jajeongeo geochidae|bike stand|이것은 자전거 거치대예요.|This is “bike stand”.
유아 안장|yua anjang|child seat|이것은 유아 안장이에요.|This is “child seat”.
벨|bel|bell|이것은 벨이에요.|This is “bell”.
# Bicycle (2/2)|More from this topic.|bicycle
자전거 자물쇠|jajeongeo jamulsoe|bike lock|이것은 자전거 자물쇠예요.|This is “bike lock”.
페달|pedal|pedal|이것은 페달이에요.|This is “pedal”.
체인|chein|chain|이것은 체인이에요.|This is “chain”.
자전거 도로/길|jajeongeo doro/gil|cycle lane/path
기어|gieo|gears|이것은 기어예요.|This is “gears”.
탑 튜브|tap tyubeu|crossbar|이것은 탑 튜브예요.|This is “crossbar”.
안장|anjang|saddle|이것은 안장이에요.|This is “saddle”.
자전거를 타다|jajeongeoreul tada|to cycle
공기 펌프|gonggi peompeu|pump|이것은 공기 펌프예요.|This is “pump”.
후미등|humideung|reflector|이것은 후미등이에요.|This is “reflector”.
시트 튜브|siteu tyubeu|frame|이것은 시트 튜브예요.|This is “frame”.
# Motorbike|New topic: Motorbike.|motorbike
오토바이를 타는 사람|otobaireul taneun saram|motorcyclist|이것은 오토바이를 타는 사람이에요.|This is “motorcyclist”.
모페드|mopedeu|moped|이것은 모페드예요.|This is “moped”.
스쿠터|seukuteo|scooter|이것은 스쿠터예요.|This is “scooter”.
흙받기|heukbatgi|mudguard|이것은 흙받기예요.|This is “mudguard”.
받침다리|batchimdari|kickstand|이것은 받침다리예요.|This is “kickstand”.
부츠|bucheu|boots|이것은 부츠예요.|This is “boots”.
헬멧|helmet|crash helmet|이것은 헬멧이에요.|This is “crash helmet”.
헬멧에 다는 카메라|helmese daneun kamera|helmet cam|이것은 헬멧에 다는 카메라예요.|This is “helmet cam”.
가죽장갑|gajukjanggap|leather gloves|이것은 가죽장갑이에요.|This is “leather gloves”.
가죽점퍼|gajukjeompeo|leather jacket|이것은 가죽점퍼예요.|This is “leather jacket”.
오토바이|otobai|motorbike|이것은 오토바이예요.|This is “motorbike”.
# The entrance (1/3)|New topic: The entrance.|the entrance
문지방|munjibang|threshold/doorway
복도|bokdo|corridor|이것은 복도예요.|This is “corridor”.
현관|hyeongwan|hallway|이것은 현관이에요.|This is “hallway”.
벽걸이 후크|byeokgeori hukeu|coat hook|이것은 벽걸이 후크예요.|This is “coat hook”.
장식용 탁자|jangsigyong takja|console table|이것은 장식용 탁자예요.|This is “console table”.
배수관|baesugwan|drainpipe|이것은 배수관이에요.|This is “drainpipe”.
층계참|cheunggyecham|landing|이것은 층계참이에요.|This is “landing”.
계단|gyedan|staircase|이것은 계단이에요.|This is “staircase”.
# The entrance (2/3)|More from this topic.|the entrance
난간|nangan|banister|이것은 난간이에요.|This is “banister”.
들어오다|deureooda|to come in
입구|ipku|driveway|이것은 입구예요.|This is “driveway”.
현관문|hyeongwanmun|front door|이것은 현관문이에요.|This is “front door”.
차고|chago|garage|이것은 차고예요.|This is “garage”.
초인종|choinjong|doorbell|이것은 초인종이에요.|This is “doorbell”.
손잡이|sonjabi|door handle|이것은 손잡이예요.|This is “door handle”.
도어매트|doeomaeteu|doormat|이것은 도어매트예요.|This is “doormat”.
# The entrance (3/3)|More from this topic.|the entrance
인터폰|inteopon|intercom|이것은 인터폰이에요.|This is “intercom”.
열쇠|yeolsoe|key|이것은 열쇠예요.|This is “key”.
...에게 문을 열어주다|...ege muneul yeoreojuda|to buzz somebody in
발을 닦다|bareul dakda|to wipe one’s feet
겉옷을 걸다|geodoseul geolda|to hang one’s jacket up
# The lounge (1/3)|New topic: The lounge.|the lounge
비닐 바닥재|binil badakjae|vinyl flooring|이것은 비닐 바닥재예요.|This is “vinyl flooring”.
바닥 난방|badak nanbang|underfloor heating|이것은 바닥 난방이에요.|This is “underfloor heating”.
소파베드|sopabedeu|sofa bed|이것은 소파베드예요.|This is “sofa bed”.
가구 한 벌|gagu han beol|suite|이것은 가구 한 벌이에요.|This is “suite”.
안락의자|allaguija|armchair|이것은 안락의자예요.|This is “armchair”.
책장|chaekjang|bookcase|이것은 책장이에요.|This is “bookcase”.
열쇠고리|yeolsoegori|key fob|이것은 열쇠고리예요.|This is “key fob”.
엘리베이터|ellibeiteo|lift|이것은 엘리베이터예요.|This is “lift”.
# The lounge (2/3)|More from this topic.|the lounge
발 받침대|bal batchimdae|footstool|이것은 발 받침대예요.|This is “footstool”.
탁자|takja|coffee table|이것은 탁자예요.|This is “coffee table”.
장식품|jangsikpum|ornament|이것은 장식품이에요.|This is “ornament”.
벽등|byeokdeung|wall light|이것은 벽등이에요.|This is “wall light”.
탁상등|taksangdeung|table lamp|이것은 탁상등이에요.|This is “table lamp”.
커튼|keoteun|curtains|이것은 커튼이에요.|This is “curtains”.
신발장|sinbaljang|shoe cupboard|이것은 신발장이에요.|This is “shoe cupboard”.
계단실|gyedansil|stairwell|이것은 계단실이에요.|This is “stairwell”.
# The lounge (3/3)|More from this topic.|the lounge
라디오|radio|radio|이것은 라디오예요.|This is “radio”.
디비디/블루레이 플레이어|dibidi/beullurei peulleieo|DVD/Blu-ray® player
리모컨|rimokeon|remote control|이것은 리모컨이에요.|This is “remote control”.
편히 쉬다|pyeonhi swida|to relax
티브이 보다|tibeui boda|to watch TV
장식장|jangsikjang|display cabinet|이것은 장식장이에요.|This is “display cabinet”.
티브이|tibeui|TV|이것은 티브이예요.|This is “TV”.
그림/사진|geurim/sajin|picture
쿠션|kusyeon|cushion|이것은 쿠션이에요.|This is “cushion”.
# The dining room (1/7)|New topic: The dining room.|the dining room
식탁|siktak|dining table|이것은 식탁이에요.|This is “dining table”.
수납장|sunapjang|sideboard|이것은 수납장이에요.|This is “sideboard”.
나이프와 포크|naipeuwa pokeu|knife and fork|이것은 나이프와 포크예요.|This is “knife and fork”.
찻잔|chatjan|Korean teacup|이것은 찻잔이에요.|This is “Korean teacup”.
냉장고|naengjanggo|fridge-freezer|이것은 냉장고예요.|This is “fridge-freezer”.
수도꼭지|sudokkokji|tap|이것은 수도꼭지예요.|This is “tap”.
식기 건조대|sikgi geonjodae|draining board|이것은 식기 건조대예요.|This is “draining board”.
찬장|chanjang|cupboard|이것은 찬장이에요.|This is “cupboard”.
# The dining room (2/7)|More from this topic.|the dining room
식탁보|siktakbo|tablecloth|이것은 식탁보예요.|This is “tablecloth”.
머그잔|meogeujan|mug|이것은 머그잔이에요.|This is “mug”.
냅킨|naepkin|napkin|이것은 냅킨이에요.|This is “napkin”.
서랍|seorap|drawer|이것은 서랍이에요.|This is “drawer”.
조리대|joridae|worktop|이것은 조리대예요.|This is “worktop”.
타일|tail|tiles|이것은 타일이에요.|This is “tiles”.
식사하다|siksahada|to dine
접시|jeopsi|plate|이것은 접시예요.|This is “plate”.
# The dining room (3/7)|More from this topic.|the dining room
냄비받침|naembibatchim|pot stand|이것은 냄비받침이에요.|This is “pot stand”.
티스푼|tiseupun|teaspoon|이것은 티스푼이에요.|This is “teaspoon”.
밥그릇|bapgeureut|rice bowl|이것은 밥그릇이에요.|This is “rice bowl”.
국그릇|gukgeureut|soup bowl|이것은 국그릇이에요.|This is “soup bowl”.
1인용 침대|irinyong chimdae|single bed
2인용 침대|iinyong chimdae|double bed
2층 침대|icheung chimdae|bunk beds
안방|anbang|master bedroom|이것은 안방이에요.|This is “master bedroom”.
# The dining room (4/7)|More from this topic.|the dining room
물잔|muljan|tumbler|이것은 물잔이에요.|This is “tumbler”.
숟가락|sutgarak|spoon|이것은 숟가락이에요.|This is “spoon”.
손님용 방|sonnimyong bang|spare room|이것은 손님용 방이에요.|This is “spare room”.
아기방|agibang|nursery|이것은 아기방이에요.|This is “nursery”.
침대 머리판|chimdae meoripan|headboard|이것은 침대 머리판이에요.|This is “headboard”.
와인잔|wainjan|wine glass|이것은 와인잔이에요.|This is “wine glass”.
젓가락|jeotgarak|chopsticks|이것은 젓가락이에요.|This is “chopsticks”.
자다|jada|to sleep
# The dining room (5/7)|More from this topic.|the dining room
일어나다|ireonada|to wake up
알람 시계|allam sigye|alarm clock|이것은 알람 시계예요.|This is “alarm clock”.
침구|chimgu|bedding|이것은 침구예요.|This is “bedding”.
거울|geoul|mirror|이것은 거울이에요.|This is “mirror”.
서랍장|seorapjang|chest of drawers|이것은 서랍장이에요.|This is “chest of drawers”.
침대|chimdae|bed|이것은 침대예요.|This is “bed”.
옷장|otjang|wardrobe|이것은 옷장이에요.|This is “wardrobe”.
옷걸이|otgeori|coat hanger|이것은 옷걸이예요.|This is “coat hanger”.
# The dining room (6/7)|More from this topic.|the dining room
화장대|hwajangdae|dressing table|이것은 화장대예요.|This is “dressing table”.
이불|ibul|duvet|이것은 이불이에요.|This is “duvet”.
침대조명|chimdaejomyeong|bedside lamp|이것은 침대조명이에요.|This is “bedside lamp”.
빨래바구니|ppallaebaguni|laundry basket|이것은 빨래바구니예요.|This is “laundry basket”.
침대시트|chimdaesiteu|sheets|이것은 침대시트예요.|This is “sheets”.
베개|begae|pillow|이것은 베개예요.|This is “pillow”.
매트리스|maeteuriseu|mattress|이것은 매트리스예요.|This is “mattress”.
협탁|hyeoptak|bedside table|이것은 협탁이에요.|This is “bedside table”.
# The dining room (7/7)|More from this topic.|the dining room
밥상을 차리다|bapsangeul charida|to set the table
밥상을 치우다|bapsangeul chiuda|to clear the table
잠자리에 들다|jamjarie deulda|to go to bed
침대를 정돈하다|chimdaereul jeongdonhada|to make the bed
시트를 갈다|siteureul galda|to change the sheets
# The bathroom (1/3)|New topic: The bathroom.|the bathroom
샤워커튼|syawokeoteun|shower curtain|이것은 샤워커튼이에요.|This is “shower curtain”.
세면도구|semyeondogu|toiletries|이것은 세면도구예요.|This is “toiletries”.
때수건|ttaesugeon|exfoliating glove|이것은 때수건이에요.|This is “exfoliating glove”.
드라이기|deuraigi|hairdryer|이것은 드라이기예요.|This is “hairdryer”.
플라스틱 슬리퍼|peullaseutik seullipeo|plastic slippers|이것은 플라스틱 슬리퍼예요.|This is “plastic slippers”.
세면대|semyeondae|sink|이것은 세면대예요.|This is “sink”.
샤워기|syawogi|shower|이것은 샤워기예요.|This is “shower”.
샤워볼|syawobol|shower puff|이것은 샤워볼이에요.|This is “shower puff”.
# The bathroom (2/3)|More from this topic.|the bathroom
비누|binu|soap|이것은 비누예요.|This is “soap”.
스폰지|seuponji|sponge|이것은 스폰지예요.|This is “sponge”.
변기|byeongi|toilet|이것은 변기예요.|This is “toilet”.
수건걸이|sugeongeori|towel rail|이것은 수건걸이예요.|This is “towel rail”.
변기솔|byeongisol|toilet brush|이것은 변기솔이에요.|This is “toilet brush”.
화장지|hwajangji|toilet roll|이것은 화장지예요.|This is “toilet roll”.
수건|sugeon|towel|이것은 수건이에요.|This is “towel”.
샤워실|syawosil|shower cubicle|이것은 샤워실이에요.|This is “shower cubicle”.
# The bathroom (3/3)|More from this topic.|the bathroom
욕조|yokjo|bath|이것은 욕조예요.|This is “bath”.
목욕/샤워하다|mogyok/syawohada|to have a bath/shower
손을 씻다|soneul ssitda|to wash one’s hands
양치하다|yangchihada|to brush one’s teeth
화장실에 가다|hwajangsire gada|to go to the toilet
# Housework (1/4)|New topic: Housework.|housework
다용도실|dayongdosil|utility room|이것은 다용도실이에요.|This is “utility room”.
가전제품|gajeonjepum|household appliances|이것은 가전제품이에요.|This is “household appliances”.
쓰레기통|sseuregitong|dustbin|이것은 쓰레기통이에요.|This is “dustbin”.
표백제|pyobaekje|bleach|이것은 표백제예요.|This is “bleach”.
살균제|salgyunje|disinfectant|이것은 살균제예요.|This is “disinfectant”.
주방 세제|jubang seje|washing-up liquid|이것은 주방 세제예요.|This is “washing-up liquid”.
청소기로 청소하다|cheongsogiro cheongsohada|to hoover
정리하다|jeongnihada|to tidy up
# Housework (2/4)|More from this topic.|housework
청소하다|cheongsohada|to clean
쓰레기봉투|sseuregibongtu|bin bag|이것은 쓰레기봉투예요.|This is “bin bag”.
빗자루|bitjaru|brush|이것은 빗자루예요.|This is “brush”.
양동이|yangdongi|bucket|이것은 양동이예요.|This is “bucket”.
걸레|geolle|cloth|이것은 걸레예요.|This is “cloth”.
빨래 건조대|ppallae geonjodae|clothes horse|이것은 빨래 건조대예요.|This is “clothes horse”.
빨래집게|ppallaejipge|clothes pegs|이것은 빨래집게예요.|This is “clothes pegs”.
쓰레받기|sseurebatgi|dustpan|이것은 쓰레받기예요.|This is “dustpan”.
# Housework (3/4)|More from this topic.|housework
다리미|darimi|iron|이것은 다리미예요.|This is “iron”.
다리미판|darimipan|ironing board|이것은 다리미판이에요.|This is “ironing board”.
대걸레|daegeolle|mop|이것은 대걸레예요.|This is “mop”.
고무장갑|gomujanggap|rubber gloves|이것은 고무장갑이에요.|This is “rubber gloves”.
수세미|susemi|scourer|이것은 수세미예요.|This is “scourer”.
빨래건조기|ppallaegeonjogi|tumble drier|이것은 빨래건조기예요.|This is “tumble drier”.
진공청소기|jingongcheongsogi|vacuum cleaner|이것은 진공청소기예요.|This is “vacuum cleaner”.
빨랫줄|ppallaetjul|washing line|이것은 빨랫줄이에요.|This is “washing line”.
# Housework (4/4)|More from this topic.|housework
세탁기|setakgi|washing machine|이것은 세탁기예요.|This is “washing machine”.
분말 세제|bunmal seje|washing powder|이것은 분말 세제예요.|This is “washing powder”.
휴지통|hyujitong|wastepaper basket|이것은 휴지통이에요.|This is “wastepaper basket”.
바닥을 쓸다|badageul sseulda|to sweep the floor
빨래하다|ppallaehada|to do the laundry
쓰레기를 버리다|sseuregireul beorida|to take out the rubbish
# Market (1/2)|New topic: Market.|market
실내에 있는 시장|sillaee inneun sijang|indoor market|이것은 실내에 있는 시장이에요.|This is “indoor market”.
골동품 시장|goldongpum sijang|antiques market|이것은 골동품 시장이에요.|This is “antiques market”.
벼룩 시장|byeoruk sijang|flea market|이것은 벼룩 시장이에요.|This is “flea market”.
상인|sangin|trader|이것은 상인이에요.|This is “trader”.
노점|nojeom|stall|이것은 노점이에요.|This is “stall”.
야시장|yasijang|night market|이것은 야시장이에요.|This is “night market”.
지역|jiyeok|local|이것은 지역이에요.|This is “local”.
유기농|yuginong|organic|이것은 유기농이에요.|This is “organic”.
# Market (2/2)|More from this topic.|market
비닐봉투|binilbongtu|plastic bag|이것은 비닐봉투예요.|This is “plastic bag”.
손님|sonnim|customer|이것은 손님이에요.|This is “customer”.
제철|jecheol|seasonal|이것은 제철이에요.|This is “seasonal”.
자체 제작한|jache jejakan|home-made|이것은 자체 제작한이에요.|This is “home-made”.
수제품|sujepum|hand-made|이것은 수제품이에요.|This is “hand-made”.
농산품|nongsanpum|produce|이것은 농산품이에요.|This is “produce”.
# Fishmonger’s (1/4)|New topic: Fishmonger’s.|fishmonger’s
생선 장수|saengseon jangsu|fishmonger|이것은 생선 장수예요.|This is “fishmonger”.
패류|paeryu|shellfish|이것은 패류예요.|This is “shellfish”.
비늘|bineul|scales|이것은 비늘이에요.|This is “scales”.
뼈|ppyeo|bone|이것은 뼈예요.|This is “bone”.
멸치|myeolchi|anchovy|이것은 멸치예요.|This is “anchovy”.
잉어|ingeo|carp|이것은 잉어예요.|This is “carp”.
시금치|sigeumchi|spinach|이것은 시금치예요.|This is “spinach”.
파|pa|spring onion|이것은 파예요.|This is “spring onion”.
# Fishmonger’s (2/4)|More from this topic.|fishmonger’s
껍데기|kkeopdegi|shell|이것은 껍데기예요.|This is “shell”.
생선알|saengseonal|roe|이것은 생선알이에요.|This is “roe”.
민물|minmul|freshwater|이것은 민물이에요.|This is “freshwater”.
바닷물|badanmul|saltwater|이것은 바닷물이에요.|This is “saltwater”.
대구|daegu|cod|이것은 대구예요.|This is “cod”.
장어|jangeo|eel|이것은 장어예요.|This is “eel”.
고구마|goguma|sweet potato|이것은 고구마예요.|This is “sweet potato”.
토마토|tomato|tomato|이것은 토마토예요.|This is “tomato”.
# Fishmonger’s (3/4)|More from this topic.|fishmonger’s
양식|yangsik|farmed|이것은 양식이에요.|This is “farmed”.
자연산|jayeonsan|wild|이것은 자연산이에요.|This is “wild”.
소금에 절인|sogeume jeorin|salted|이것은 소금에 절인이에요.|This is “salted”.
훈제|hunje|smoked|이것은 훈제예요.|This is “smoked”.
고등어|godeungeo|mackerel|이것은 고등어예요.|This is “mackerel”.
아귀|agwi|monkfish|이것은 아귀예요.|This is “monkfish”.
명태|myeongtae|pollack|이것은 명태예요.|This is “pollack”.
연어|yeoneo|salmon|이것은 연어예요.|This is “salmon”.
# Fishmonger’s (4/4)|More from this topic.|fishmonger’s
전복|jeonbok|abalone|이것은 전복이에요.|This is “abalone”.
조개|jogae|clam|이것은 조개예요.|This is “clam”.
게|ge|crab|이것은 게예요.|This is “crab”.
바닷가재|badatgajae|lobster|이것은 바닷가재예요.|This is “lobster”.
# Butcher’s (1/3)|New topic: Butcher’s.|butcher’s
정육업자|jeongyugeopja|butcher|이것은 정육업자예요.|This is “butcher”.
고기|gogi|meat|이것은 고기예요.|This is “meat”.
농어|nongeo|sea bass|이것은 농어예요.|This is “sea bass”.
도미|domi|sea bream|이것은 도미예요.|This is “sea bream”.
홍합|honghap|mussel|이것은 홍합이에요.|This is “mussel”.
문어|muneo|octopus|이것은 문어예요.|This is “octopus”.
굴|gul|oyster|이것은 굴이에요.|This is “oyster”.
새우|saeu|prawn/shrimp
# Butcher’s (2/3)|More from this topic.|butcher’s
붉은/흰살 고기|bulgeun/huinsal gogi|red/white meat
냉육|naengyuk|cold meats|이것은 냉육이에요.|This is “cold meats”.
송어|songeo|trout|이것은 송어예요.|This is “trout”.
참치|chamchi|tuna|이것은 참치예요.|This is “tuna”.
가리비|garibi|scallop|이것은 가리비예요.|This is “scallop”.
해삼|haesam|sea cucumber|이것은 해삼이에요.|This is “sea cucumber”.
성게|seongge|sea urchin|이것은 성게예요.|This is “sea urchin”.
오징어|ojingeo|squid|이것은 오징어예요.|This is “squid”.
# Butcher’s (3/3)|More from this topic.|butcher’s
돼지고기|dwaejigogi|pork|이것은 돼지고기예요.|This is “pork”.
소고기|sogogi|beef|이것은 소고기예요.|This is “beef”.
양고기|yanggogi|lamb|이것은 양고기예요.|This is “lamb”.
내장|naejang|offal|이것은 내장이에요.|This is “offal”.
가금류|gageumnyu|poultry|이것은 가금류예요.|This is “poultry”.
닭고기|dakgogi|chicken|이것은 닭고기예요.|This is “chicken”.
오리고기|origogi|duck|이것은 오리고기예요.|This is “duck”.
# Fresh and dairy products (1/3)|New topic: Fresh and dairy products.|fresh and dairy products
계란 흰자/노른자|gyeran hinja/noreunja|egg white/yolk
멸균우유|myeolgyunuyu|UHT milk|이것은 멸균우유예요.|This is “UHT milk”.
생우유|saenguyu|fresh milk|이것은 생우유예요.|This is “fresh milk”.
치즈|chijeu|cheese|이것은 치즈예요.|This is “cheese”.
도넛|doneot|doughnut|이것은 도넛이에요.|This is “doughnut”.
에클레어|ekeulleeo|éclair|이것은 에클레어예요.|This is “éclair”.
과일 타르트|gwail tareuteu|fruit tart|이것은 과일 타르트예요.|This is “fruit tart”.
마카롱|makarong|macaroon|이것은 마카롱이에요.|This is “macaroon”.
# Fresh and dairy products (2/3)|More from this topic.|fresh and dairy products
새장에 갇힌|saejange gachin|caged|이것은 새장에 갇힌이에요.|This is “caged”.
자연방사|jayeonbangsa|free-range|이것은 자연방사예요.|This is “free-range”.
저온살균/저온살균 되지 않은|jeoonsalgyun/ jeoonsalgyun doeji aneun|pasteurized/ unpasteurized
팬케이크|paenkeikeu|pancakes|이것은 팬케이크예요.|This is “pancakes”.
단팥빵|danpatppang|red bean bun|이것은 단팥빵이에요.|This is “red bean bun”.
와플|wapeul|waffle|이것은 와플이에요.|This is “waffle”.
통밀빵|tongmilppang|wholemeal bread|이것은 통밀빵이에요.|This is “wholemeal bread”.
유제품 불포함|yujepum bulpoham|dairy-free|이것은 유제품 불포함이에요.|This is “dairy-free”.
# Fresh and dairy products (3/3)|More from this topic.|fresh and dairy products
버터|beoteo|butter|이것은 버터예요.|This is “butter”.
크림|keurim|cream|이것은 크림이에요.|This is “cream”.
계란|gyeran|egg|이것은 계란이에요.|This is “egg”.
우유|uyu|milk|이것은 우유예요.|This is “milk”.
# Pharmacy (1/3)|New topic: Pharmacy.|pharmacy
약사|yaksa|pharmacist|이것은 약사예요.|This is “pharmacist”.
약장|yakjang|cabinet|이것은 약장이에요.|This is “cabinet”.
판매대|panmaedae|counter|이것은 판매대예요.|This is “counter”.
처방전|cheobangjeon|prescription|이것은 처방전이에요.|This is “prescription”.
항알레르기약|hangallereugiyak|antihistamine|이것은 항알레르기약이에요.|This is “antihistamine”.
소독약|sodongnyak|antiseptic|이것은 소독약이에요.|This is “antiseptic”.
비충혈 제거제|bichunghyeol jegeoje|decongestant|이것은 비충혈 제거제예요.|This is “decongestant”.
두유|duyu|soymilk|이것은 두유예요.|This is “soymilk”.
# Pharmacy (2/3)|More from this topic.|pharmacy
약|yak|medicine|이것은 약이에요.|This is “medicine”.
연고|yeongo|ointment|이것은 연고예요.|This is “ointment”.
진통제|jintongje|painkiller|이것은 진통제예요.|This is “painkiller”.
독감 약|dokgam yak|flu tablets|이것은 독감 약이에요.|This is “flu tablets”.
지사제|jisaje|diarrhoea tablets|이것은 지사제예요.|This is “diarrhoea tablets”.
튜브|tyubeu|tube|이것은 튜브예요.|This is “tube”.
감기|gamgi|cold|이것은 감기예요.|This is “cold”.
요구르트|yogureuteu|yoghurt|이것은 요구르트예요.|This is “yoghurt”.
# Pharmacy (3/3)|More from this topic.|pharmacy
독감|dokgam|flu|이것은 독감이에요.|This is “flu”.
설사|seolsa|diarrhoea|이것은 설사예요.|This is “diarrhoea”.
꽃가루 알레르기|kkotgaru allereugi|hay fever|이것은 꽃가루 알레르기예요.|This is “hay fever”.
두통|dutong|headache|이것은 두통이에요.|This is “headache”.
인후염|inhuyeom|sore throat|이것은 인후염이에요.|This is “sore throat”.
복통|boktong|stomachache|이것은 복통이에요.|This is “stomachache”.
천식|cheonsik|asthma|이것은 천식이에요.|This is “asthma”.
소독용 크림|sodogyong keurim|antiseptic cream|이것은 소독용 크림이에요.|This is “antiseptic cream”.
붕대|bungdae|bandage|이것은 붕대예요.|This is “bandage”.
캡슐|kaepsyul|capsule|이것은 캡슐이에요.|This is “capsule”.
콘돔|kondom|condom|이것은 콘돔이에요.|This is “condom”.
# Department store (1/3)|New topic: Department store.|department store
층|cheung|floor|이것은 층이에요.|This is “floor”.
에스컬레이터|eseukeolleiteo|escalator|이것은 에스컬레이터예요.|This is “escalator”.
과자류|gwajaryu|confectionery|이것은 과자류예요.|This is “confectionery”.
봉투|bongtu|envelope|이것은 봉투예요.|This is “envelope”.
인사 카드|insa kadeu|greetings card|이것은 인사 카드예요.|This is “greetings card”.
잡지|japji|magazine|이것은 잡지예요.|This is “magazine”.
신문|sinmun|newspaper|이것은 신문이에요.|This is “newspaper”.
화장실|hwajangsil|toilets|이것은 화장실이에요.|This is “toilets”.
# Department store (2/3)|More from this topic.|department store
공책|gongchaek|notebook|이것은 공책이에요.|This is “notebook”.
펜|pen|pen|이것은 펜이에요.|This is “pen”.
연필|yeonpil|pencil|이것은 연필이에요.|This is “pencil”.
엽서|yeopseo|postcard|이것은 엽서예요.|This is “postcard”.
즉석복권|jeukseokbokgwon|scratch card|이것은 즉석복권이에요.|This is “scratch card”.
우표|upyo|stamp|이것은 우표예요.|This is “stamp”.
매장|maejang|department|이것은 매장이에요.|This is “department”.
남성복|namseongbok|menswear|이것은 남성복이에요.|This is “menswear”.
# Department store (3/3)|More from this topic.|department store
여성복|yeoseongbok|womenswear|이것은 여성복이에요.|This is “womenswear”.
운동복|undongbok|sportswear|이것은 운동복이에요.|This is “sportswear”.
수영복|suyeongbok|swimwear|이것은 수영복이에요.|This is “swimwear”.
상표|sangpyo|brand|이것은 상표예요.|This is “brand”.
세일/할인|seil/harin|sale
# Newsagent and convenience store (1/3)|New topic: Newsagent and convenience store.|newsagent and convenience store
종합신문|jonghapsinmun|broadsheet|이것은 종합신문이에요.|This is “broadsheet”.
타블로이드|tabeulloideu|tabloid|이것은 타블로이드예요.|This is “tabloid”.
면봉|myeonbong|cotton bud|이것은 면봉이에요.|This is “cotton bud”.
솜|som|cotton wool|이것은 솜이에요.|This is “cotton wool”.
분유|bunyu|formula milk|이것은 분유예요.|This is “formula milk”.
아기 침대|agi chimdae|cot|이것은 아기 침대예요.|This is “cot”.
아기 의자|agi uija|highchair|이것은 아기 의자예요.|This is “highchair”.
무인 단말기|muin danmalgi|kiosk|이것은 무인 단말기예요.|This is “kiosk”.
# Newsagent and convenience store (2/3)|More from this topic.|newsagent and convenience store
문구류|munguryu|stationery|이것은 문구류예요.|This is “stationery”.
기저귀|gijeogwi|nappy|이것은 기저귀예요.|This is “nappy”.
기저귀 크림|gijeogwi keurim|nappy cream|이것은 기저귀 크림이에요.|This is “nappy cream”.
물티슈|multisyu|wet wipes|이것은 물티슈예요.|This is “wet wipes”.
유모차|yumocha|pram|이것은 유모차예요.|This is “pram”.
간식거리|gansikgeori|snack|이것은 간식거리예요.|This is “snack”.
담배 가게|dambae gage|tobacconist|이것은 담배 가게예요.|This is “tobacconist”.
노점상|nojeomsang|vendor|이것은 노점상이에요.|This is “vendor”.
# Newsagent and convenience store (3/3)|More from this topic.|newsagent and convenience store
일간지|ilganji|daily|이것은 일간지예요.|This is “daily”.
주간지|juganji|weekly|이것은 주간지예요.|This is “weekly”.
담배|dambae|cigarette|이것은 담배예요.|This is “cigarette”.
만화책|manhwachaek|comic book|이것은 만화책이에요.|This is “comic book”.
# Other shops (1/3)|New topic: Other shops.|other shops
골동품 가게|goldongpum gage|antique shop|이것은 골동품 가게예요.|This is “antique shop”.
이발소|ibalso|barber’s|이것은 이발소예요.|This is “barber’s”.
뷰티 살롱|byuti sallong|beauty salon|이것은 뷰티 살롱이에요.|This is “beauty salon”.
서점|seojeom|bookshop|이것은 서점이에요.|This is “bookshop”.
자동차 전시장|jadongcha jeonsijang|car showroom|이것은 자동차 전시장이에요.|This is “car showroom”.
편의점|pyeonuijeom|convenience store|이것은 편의점이에요.|This is “convenience store”.
원예용 가위|wonyeyong gawi|pruners|이것은 원예용 가위예요.|This is “pruners”.
삽|sap|spade|이것은 삽이에요.|This is “spade”.
# Other shops (2/3)|More from this topic.|other shops
백화점|baekwajeom|department store|이것은 백화점이에요.|This is “department store”.
전자 제품 가게|jeonja jepum gage|electrical retailer|이것은 전자 제품 가게예요.|This is “electrical retailer”.
부동산 중개소|budongsan junggaeso|estate agency|이것은 부동산 중개소예요.|This is “estate agency”.
꽃 가게|kkot gage|florist’s|이것은 꽃 가게예요.|This is “florist’s”.
가구점|gagujeom|furniture store|이것은 가구점이에요.|This is “furniture store”.
화원|hwawon|garden centre|이것은 화원이에요.|This is “garden centre”.
선물 가게|seonmul gage|gift shop|이것은 선물 가게예요.|This is “gift shop”.
미용실|miyongsil|hairdresser’s|이것은 미용실이에요.|This is “hairdresser’s”.
# Other shops (3/3)|More from this topic.|other shops
철물점|cheolmuljeom|hardware shop|이것은 철물점이에요.|This is “hardware shop”.
금은방|geumeunbang|jeweller’s shop|이것은 금은방이에요.|This is “jeweller’s shop”.
악기점|akgijeom|music shop|이것은 악기점이에요.|This is “music shop”.
안경점|angyeongjeom|optician’s|이것은 안경점이에요.|This is “optician’s”.
애완 동물 용품점|aewan dongmul yongpumjeom|pet shop|이것은 애완 동물 용품점이에요.|This is “pet shop”.
핸드폰 가게|haendeupon gage|phone shop|이것은 핸드폰 가게예요.|This is “phone shop”.
신발 가게|sinbal gage|shoe shop|이것은 신발 가게예요.|This is “shoe shop”.
문구점|mungujeom|stationer’s|이것은 문구점이에요.|This is “stationer’s”.
차 파는 가게|cha paneun gage|tea shop|이것은 차 파는 가게예요.|This is “tea shop”.
여행사|yeohaengsa|travel agent’s|이것은 여행사예요.|This is “travel agent’s”.
# Fast food (1/2)|New topic: Fast food.|fast food
패스트푸드 체인|paeseuteupudeu chein|fast-food chain|이것은 패스트푸드 체인이에요.|This is “fast-food chain”.
길거리 음식|gilgeori eumsik|street food|이것은 길거리 음식이에요.|This is “street food”.
승차 구매|seungcha gumae|drive-thru|이것은 승차 구매예요.|This is “drive-thru”.
소주잔|sojujan|soju glass|이것은 소주잔이에요.|This is “soju glass”.
배달비|baedalbi|delivery charge|이것은 배달비예요.|This is “delivery charge”.
순대|sundae|black pudding|이것은 순대예요.|This is “black pudding”.
이쑤시개|issusigae|toothpicks|이것은 이쑤시개예요.|This is “toothpicks”.
버거|beogeo|burger|이것은 버거예요.|This is “burger”.
# Fast food (2/2)|More from this topic.|fast food
컵라면|keomnamyeon|cup noodle|이것은 컵라면이에요.|This is “cup noodle”.
핫도그|hatdogeu|hot dog|이것은 핫도그예요.|This is “hot dog”.
어묵|eomuk|Korean fish cake|이것은 어묵이에요.|This is “Korean fish cake”.
샌드위치|saendeuwichi|sandwich|이것은 샌드위치예요.|This is “sandwich”.
김밥|gimbap|seaweed rice roll|이것은 김밥이에요.|This is “seaweed rice roll”.
도시락|dosirak|set meal box|이것은 도시락이에요.|This is “set meal box”.
포장하다|pojanghada|an order to go/ a takeaway
주문을 찾아오다|jumuneul chajaoda|to collect an order
간장과 식초|ganjanggwa sikcho|soy sauce and vinegar
# The office (1/3)|New topic: The office.|the office
부장|bujang|manager|이것은 부장이에요.|This is “manager”.
직원|jigwon|staff|이것은 직원이에요.|This is “staff”.
동료|dongnyo|colleague|이것은 동료예요.|This is “colleague”.
고객|gogaek|client|이것은 고객이에요.|This is “client”.
명함|myeongham|business card|이것은 명함이에요.|This is “business card”.
인사|insa|human resources|이것은 인사예요.|This is “human resources”.
강의실|ganguisil|lecture hall|이것은 강의실이에요.|This is “lecture hall”.
강사|gangsa|lecturer|이것은 강사예요.|This is “lecturer”.
# The office (2/3)|More from this topic.|the office
수치|suchi|figures|이것은 수치예요.|This is “figures”.
스프레드시트|seupeuredeusiteu|spreadsheet|이것은 스프레드시트예요.|This is “spreadsheet”.
발표|balpyo|presentation|이것은 발표예요.|This is “presentation”.
회의|hoeui|meeting|이것은 회의예요.|This is “meeting”.
전화 회의|jeonhwa hoeui|conference call|이것은 전화 회의예요.|This is “conference call”.
도서관|doseogwan|library|이것은 도서관이에요.|This is “library”.
영상 회의|yeongsang hoeui|video conference|이것은 영상 회의예요.|This is “video conference”.
잉크 카트리지|ingkeu kateuriji|ink cartridge|이것은 잉크 카트리지예요.|This is “ink cartridge”.
# The office (3/3)|More from this topic.|the office
받은 메일함|badeun meilham|inbox|이것은 받은 메일함이에요.|This is “inbox”.
첨부 파일|cheombu pail|attachment|이것은 첨부 파일이에요.|This is “attachment”.
사용자명|sayongjamyeong|username|이것은 사용자명이에요.|This is “username”.
책상|chaeksang|desk|이것은 책상이에요.|This is “desk”.
서류장|seoryujang|filing cabinet|이것은 서류장이에요.|This is “filing cabinet”.
파일|pail|folder|이것은 파일이에요.|This is “folder”.
서류함|seoryuham|in/out tray
노트북|noteubuk|laptop|이것은 노트북이에요.|This is “laptop”.
발표를 하다|balpyoreul hada|to give a presentation
# The bank (1/5)|New topic: The bank.|the bank
지점|jijeom|branch|이것은 지점이에요.|This is “branch”.
출납원|chullabwon|cashier|이것은 출납원이에요.|This is “cashier”.
수첩|sucheop|notepad|이것은 수첩이에요.|This is “notepad”.
복사기|boksagi|photocopier|이것은 복사기예요.|This is “photocopier”.
인쇄기|inswaegi|printer|이것은 인쇄기예요.|This is “printer”.
서류철|seoryucheol|ring binder|이것은 서류철이에요.|This is “ring binder”.
스캐너|seukaeneo|scanner|이것은 스캐너예요.|This is “scanner”.
인터넷 뱅킹|inteonet baengking|online banking|이것은 인터넷 뱅킹이에요.|This is “online banking”.
# The bank (2/5)|More from this topic.|the bank
은행 계좌|eunhaeng gyejwa|bank account|이것은 은행 계좌예요.|This is “bank account”.
접속을 하다/끄다|jeopsogeul hada/kkeuda|to log on/off
포스트잇|poseuteuit|sticky notes|이것은 포스트잇이에요.|This is “sticky notes”.
스카치테이프|seukachiteipeu|sticky tape|이것은 스카치테이프예요.|This is “sticky tape”.
회전의자|hoejeonuija|swivel chair|이것은 회전의자예요.|This is “swivel chair”.
전화기|jeonhwagi|telephone|이것은 전화기예요.|This is “telephone”.
유에스비 스틱|yueseubi seutik|USB stick|이것은 유에스비 스틱이에요.|This is “USB stick”.
입출금 계좌|ipchulgeum gyejwa|current account|이것은 입출금 계좌예요.|This is “current account”.
# The bank (3/5)|More from this topic.|the bank
예금 계좌|yegeum gyejwa|savings account|이것은 예금 계좌예요.|This is “savings account”.
계좌 번호|gyejwa beonho|account number|이것은 계좌 번호예요.|This is “account number”.
은행 잔고|eunhaeng jango|bank balance|이것은 은행 잔고예요.|This is “bank balance”.
입출금 내역서|ipchulgeum naeyeokseo|bank statement|이것은 입출금 내역서예요.|This is “bank statement”.
당좌대월|dangjwadaewol|overdraft|이것은 당좌대월이에요.|This is “overdraft”.
계좌 이체|gyejwa iche|bank transfer|이것은 계좌 이체예요.|This is “bank transfer”.
수표장|supyojang|chequebook|이것은 수표장이에요.|This is “chequebook”.
통화|tonghwa|currency|이것은 통화예요.|This is “currency”.
# The bank (4/5)|More from this topic.|the bank
대출|daechul|loan|이것은 대출이에요.|This is “loan”.
이자|ija|interest|이것은 이자예요.|This is “interest”.
빌리다|billida|to borrow
자금을 회수하다|jageumeul hoesuhada|to withdraw funds
환전하다|hwanjeonhada|to change money
현금 자동 입출금기|hyeongeum jadong ipchulgeumgi|ATM|이것은 현금 자동 입출금기예요.|This is “ATM”.
환전소|hwanjeonso|bureau de change|이것은 환전소예요.|This is “bureau de change”.
환율|hwanyul|exchange rate|이것은 환율이에요.|This is “exchange rate”.
# The bank (5/5)|More from this topic.|the bank
대여 금고|daeyeo geumgo|safety deposit box|이것은 대여 금고예요.|This is “safety deposit box”.
회의를 열다|hoeuireul yeolda|to hold a meeting
예금하다|yegeumhada|to make a deposit
계좌를 개설하다|gyejwareul gaeseolhada|to open an account
# The post office|New topic: The post office.|the post office
우편 배달차|upyeon baedalcha|postal van|이것은 우편 배달차예요.|This is “postal van”.
배달원|baedarwon|courier|이것은 배달원이에요.|This is “courier”.
부치다|buchida|to post
보내다|bonaeda|/ to send
뽁뽁이|ppokppogi|bubble wrap|이것은 뽁뽁이예요.|This is “bubble wrap”.
편지|pyeonji|letter|이것은 편지예요.|This is “letter”.
소포|sopo|package|이것은 소포예요.|This is “package”.
우체국 직원|ucheguk jigwon|postal worker|이것은 우체국 직원이에요.|This is “postal worker”.
우체통|uchetong|postbox|이것은 우체통이에요.|This is “postbox”.
# Sightseeing (1/2)|New topic: Sightseeing.|sightseeing
텐트|tenteu|tent|이것은 텐트예요.|This is “tent”.
방수천|bangsucheon|flysheet|이것은 방수천이에요.|This is “flysheet”.
방수깔개|bangsukkalgae|groundsheet|이것은 방수깔개예요.|This is “groundsheet”.
당김줄|danggimjul|guy rope|이것은 당김줄이에요.|This is “guy rope”.
텐트 말뚝|tenteu malttuk|tent peg|이것은 텐트 말뚝이에요.|This is “tent peg”.
관광객|gwangwanggaek|tourist|이것은 관광객이에요.|This is “tourist”.
관광지|gwangwangji|tourist attraction|이것은 관광지예요.|This is “tourist attraction”.
여행|yeohaeng|excursion|이것은 여행이에요.|This is “excursion”.
# Sightseeing (2/2)|More from this topic.|sightseeing
유적지|yujeokji|historic site|이것은 유적지예요.|This is “historic site”.
오디오 가이드|odio gaideu|audio guide|이것은 오디오 가이드예요.|This is “audio guide”.
방문하다|bangmunhada|to visit
미술관|misulgwan|art gallery|이것은 미술관이에요.|This is “art gallery”.
사진기|sajingi|camera|이것은 사진기예요.|This is “camera”.
관광 지도|gwangwang jido|city map|이것은 관광 지도예요.|This is “city map”.
정원|jeongwon|gardens|이것은 정원이에요.|This is “gardens”.
# Evenings out (1/3)|New topic: Evenings out.|evenings out
밤문화|bammunhwa|nightlife|이것은 밤문화예요.|This is “nightlife”.
파티|pati|party|이것은 파티예요.|This is “party”.
공연|gongyeon|show|이것은 공연이에요.|This is “show”.
관광 안내서|gwangwang annaeseo|guidebook|이것은 관광 안내서예요.|This is “guidebook”.
기념비|ginyeombi|monument|이것은 기념비예요.|This is “monument”.
박물관|bangmulgwan|museum|이것은 박물관이에요.|This is “museum”.
궁|gung|palace|이것은 궁이에요.|This is “palace”.
연극|yeongeuk|play|이것은 연극이에요.|This is “play”.
# Evenings out (2/3)|More from this topic.|evenings out
축제|chukje|festival|이것은 축제예요.|This is “festival”.
사람들과 어울리다|saramdeulgwa eoullida|to socialize
관광버스|gwangwangbeoseu|sightseeing bus|이것은 관광버스예요.|This is “sightseeing bus”.
절|jeol|temple|이것은 절이에요.|This is “temple”.
관광 안내원|gwangwang annaewon|tour guide|이것은 관광 안내원이에요.|This is “tour guide”.
관광 안내소|gwangwang annaeso|tourist office|이것은 관광 안내소예요.|This is “tourist office”.
외출하다|oechulhada|to go out
음식을/음료를 주문하다|eumsigeul/eumnyoreul jumunhada|to order food/drinks
# Evenings out (3/3)|More from this topic.|evenings out
춤추러 가다|chumchureo gada|to go dancing
즐거운 시간을 보내다|jeulgeoun siganeul bonaeda|to enjoy oneself
발레|balle|ballet|이것은 발레예요.|This is “ballet”.
길거리 공연|gilgeori gongyeon|busking|이것은 길거리 공연이에요.|This is “busking”.
공연을 보다|gongyeoneul boda|to see a show
영화를 보다|yeonghwareul boda|to watch a film
# The beach (1/4)|New topic: The beach.|the beach
바닷가|badatga|seaside|이것은 바닷가예요.|This is “seaside”.
“수영금지”|suyeonggeumji|“No swimming”
해수욕 가능 구역|haesuyok ganeung guyeok|bathing zone|이것은 해수욕 가능 구역이에요.|This is “bathing zone”.
버너|beoneo|camping stove|이것은 버너예요.|This is “camping stove”.
아이스박스|aiseubakseu|cool box|이것은 아이스박스예요.|This is “cool box”.
성냥|seongnyang|matches|이것은 성냥이에요.|This is “matches”.
안전요원|anjeonyowon|lifeguard|이것은 안전요원이에요.|This is “lifeguard”.
해안 산책로|haean sanchaengno|promenade|이것은 해안 산책로예요.|This is “promenade”.
# The beach (2/4)|More from this topic.|the beach
서핑전용해변|seopingjeonyonghaebyeon|surf zone|이것은 서핑전용해변이에요.|This is “surf zone”.
침낭|chimnang|sleeping bag|이것은 침낭이에요.|This is “sleeping bag”.
손전등|sonjeondeung|torch|이것은 손전등이에요.|This is “torch”.
서핑하다|seopinghada|to surf
일광욕하다|ilgwangyokada|to sunbathe
수영하다|suyeonghada|to swim
비치 볼|bichi bol|beach ball|이것은 비치 볼이에요.|This is “beach ball”.
비키니 수영복|bikini suyeongbok|bikini|이것은 비키니 수영복이에요.|This is “bikini”.
# The beach (3/4)|More from this topic.|the beach
양동이와 삽|yangdongiwa sap|bucket and spade|이것은 양동이와 삽이에요.|This is “bucket and spade”.
갑판 의자|gappan uija|deckchair|이것은 갑판 의자예요.|This is “deckchair”.
해변용 수건|haebyeonyong sugeon|beach towel|이것은 해변용 수건이에요.|This is “beach towel”.
모래|morae|sand|이것은 모래예요.|This is “sand”.
오리발|oribal|flippers|이것은 오리발이에요.|This is “flippers”.
해먹|haemeok|hammock|이것은 해먹이에요.|This is “hammock”.
모래성|moraeseong|sandcastle|이것은 모래성이에요.|This is “sandcastle”.
조개껍질|jogaekkeopjil|seashells|이것은 조개껍질이에요.|This is “seashells”.
# The beach (4/4)|More from this topic.|the beach
해초|haecho|seaweed|이것은 해초예요.|This is “seaweed”.
바다|bada|sea
파도|pado|waves|이것은 파도예요.|This is “waves”.
선글라스|seongeullaseu|sunglasses|이것은 선글라스예요.|This is “sunglasses”.
챙 넓은 모자|chaeng neolbeun moja|sunhat|이것은 챙 넓은 모자예요.|This is “sunhat”.
태닝 로션|taening rosyeon|suntan lotion|이것은 태닝 로션이에요.|This is “suntan lotion”.
남성용 수영복|namseongyong suyeongbok|swimming trunks|이것은 남성용 수영복이에요.|This is “swimming trunks”.
파라솔|parasol|parasol|이것은 파라솔이에요.|This is “parasol”.
# Music (1/6)|New topic: Music.|music
노래|norae|song|이것은 노래예요.|This is “song”.
앨범|aelbeom|album|이것은 앨범이에요.|This is “album”.
밴드|baendeu|band|이것은 밴드예요.|This is “band”.
가수겸 작곡가|gasugyeom jakgokga|singer-songwriter|이것은 가수겸 작곡가예요.|This is “singer-songwriter”.
라이브 음악|raibeu eumak|live music|이것은 라이브 음악이에요.|This is “live music”.
시디|sidi|CD|이것은 시디예요.|This is “CD”.
이어폰|ieopon|earphones|이것은 이어폰이에요.|This is “earphones”.
디제이|dijei|DJ|이것은 디제이예요.|This is “DJ”.
# Music (2/6)|More from this topic.|music
레코드 음반|rekodeu eumban|vinyl record|이것은 레코드 음반이에요.|This is “vinyl record”.
턴테이블|teonteibeul|turntable|이것은 턴테이블이에요.|This is “turntable”.
마이크|maikeu|microphone|이것은 마이크예요.|This is “microphone”.
케이팝|keipap|K-pop|이것은 케이팝이에요.|This is “K-pop”.
록|rok|rock|이것은 록이에요.|This is “rock”.
헤드폰|hedeupon|headphones|이것은 헤드폰이에요.|This is “headphones”.
클래식|keullaesik|classical|이것은 클래식이에요.|This is “classical”.
민요|minyo|folk
# Music (3/6)|More from this topic.|music
노래하다|noraehada|to sing
스피커|seupikeo|speakers|이것은 스피커예요.|This is “speakers”.
합창단|hapchangdan|choir|이것은 합창단이에요.|This is “choir”.
지휘자|jihwija|conductor|이것은 지휘자예요.|This is “conductor”.
아코디언|akodieon|accordion|이것은 아코디언이에요.|This is “accordion”.
통기타|tonggita|acoustic guitar|이것은 통기타예요.|This is “acoustic guitar”.
베이스 드럼|beiseu deureom|bass drum|이것은 베이스 드럼이에요.|This is “bass drum”.
베이스 기타|beiseu gita|bass guitar|이것은 베이스 기타예요.|This is “bass guitar”.
# Music (4/6)|More from this topic.|music
첼로|chello|cello|이것은 첼로예요.|This is “cello”.
클라리넷|keullarinet|clarinet|이것은 클라리넷이에요.|This is “clarinet”.
심벌즈|simbeoljeu|cymbals|이것은 심벌즈예요.|This is “cymbals”.
음악가|eumakga|musician|이것은 음악가예요.|This is “musician”.
관현악단|gwanhyeonakdan|orchestra|이것은 관현악단이에요.|This is “orchestra”.
더블 베이스|deobeul beiseu|double bass|이것은 더블 베이스예요.|This is “double bass”.
드럼|deureom|drum|이것은 드럼이에요.|This is “drum”.
전기 기타|jeongi gita|electric guitar|이것은 전기 기타예요.|This is “electric guitar”.
# Music (5/6)|More from this topic.|music
플루트|peulluteu|flute|이것은 플루트예요.|This is “flute”.
하프|hapeu|harp|이것은 하프예요.|This is “harp”.
하모니카|hamonika|mouth organ|이것은 하모니카예요.|This is “mouth organ”.
악보|akbo|sheet music|이것은 악보예요.|This is “sheet music”.
가수|gasu|singer|이것은 가수예요.|This is “singer”.
피아노|piano|piano|이것은 피아노예요.|This is “piano”.
색소폰|saeksopon|saxophone|이것은 색소폰이에요.|This is “saxophone”.
트롬본|teurombon|trombone|이것은 트롬본이에요.|This is “trombone”.
# Music (6/6)|More from this topic.|music
트럼펫|teureompet|trumpet|이것은 트럼펫이에요.|This is “trumpet”.
튜바|tyuba|tuba|이것은 튜바예요.|This is “tuba”.
바이올린|baiollin|violin|이것은 바이올린이에요.|This is “violin”.
실로폰|sillopon|xylophone|이것은 실로폰이에요.|This is “xylophone”.
장구|janggu|double-headed drum|이것은 장구예요.|This is “double-headed drum”.
악기를 연주하다|akgireul yeonjuhada|to play an instrument
음악을 듣다|eumageul deutda|to listen to music
공연을 가다|gongyeoneul gada|to go to gigs
# Photography (1/2)|New topic: Photography.|photography
사진사|sajinsa|photographer|이것은 사진사예요.|This is “photographer”.
사진|sajin|photo|이것은 사진이에요.|This is “photo”.
셀카|selka|selfie|이것은 셀카예요.|This is “selfie”.
셀카봉|selkabong|selfie stick|이것은 셀카봉이에요.|This is “selfie stick”.
단소|danso|Korean flute|이것은 단소예요.|This is “Korean flute”.
확대하다|hwakdaehada|to zoom in
사진기 렌즈|sajingi renjeu|camera lens|이것은 사진기 렌즈예요.|This is “camera lens”.
컴팩트 카메라|keompaekteu kamera|compact camera|이것은 컴팩트 카메라예요.|This is “compact camera”.
# Photography (2/2)|More from this topic.|photography
가야금|gayageum|Korean zither|이것은 가야금이에요.|This is “Korean zither”.
드론|deuron|drone|이것은 드론이에요.|This is “drone”.
디에스엘아르|dieseuerareu|DSLR camera|이것은 디에스엘아르예요.|This is “DSLR camera”.
에스디 카드|eseudi kadeu|SD card|이것은 에스디 카드예요.|This is “SD card”.
삼각대|samgakdae|tripod|이것은 삼각대예요.|This is “tripod”.
사진을/셀카를 찍다|sajineul/selkareul jjikda|to take a photo/selfie
# Games (1/3)|New topic: Games.|games
참가자|chamgaja|player|이것은 참가자예요.|This is “player”.
포커|pokeo|poker|이것은 포커예요.|This is “poker”.
게임기|geimgi|games console|이것은 게임기예요.|This is “games console”.
게임 조종기|geim jojonggi|game controller|이것은 게임 조종기예요.|This is “game controller”.
비디오 게임|bidio geim|video game|이것은 비디오 게임이에요.|This is “video game”.
가상 현실 헤드셋|gasang hyeonsil hedeuset|virtual reality headset|이것은 가상 현실 헤드셋이에요.|This is “virtual reality headset”.
체커|chekeo|draughts|이것은 체커예요.|This is “draughts”.
수중의 패|sujungui pae|hand (in cards)
# Games (2/3)|More from this topic.|games
게임하다|geimhada|to play
이기다|igida|to win
지다|jida|to lose
보드게임|bodeugeim|board game|이것은 보드게임이에요.|This is “board game”.
볼링|bolling|bowling|이것은 볼링이에요.|This is “bowling”.
카드|kadeu|cards|이것은 카드예요.|This is “cards”.
체스|cheseu|chess|이것은 체스예요.|This is “chess”.
장기|janggi|Chinese chess|이것은 장기예요.|This is “Chinese chess”.
# Games (3/3)|More from this topic.|games
십자말풀이|sipjamalpuri|crossword|이것은 십자말풀이예요.|This is “crossword”.
다트|dateu|darts|이것은 다트예요.|This is “darts”.
주사위|jusawi|dice|이것은 주사위예요.|This is “dice”.
바둑|baduk|go|이것은 바둑이에요.|This is “go”.
고스톱|goseutop|go-stop|이것은 고스톱이에요.|This is “go-stop”.
퍼즐 맞추기|peojeul matchugi|jigsaw puzzle|이것은 퍼즐 맞추기예요.|This is “jigsaw puzzle”.
윷놀이|yunnori|yunnori|이것은 윷놀이예요.|This is “yunnori”.
주사위를 던지다|jusawireul deonjida|to roll the dice
# Wellbeing (1/3)|New topic: Wellbeing.|wellbeing
헬스장|helseujang|gym|이것은 헬스장이에요.|This is “gym”.
헬스장 강사|helseujang gangsa|gym instructor|이것은 헬스장 강사예요.|This is “gym instructor”.
헬스장 회원|helseujang hoewon|gym membership|이것은 헬스장 회원이에요.|This is “gym membership”.
크로스 트레이너|keuroseu teureineo|cross trainer|이것은 크로스 트레이너예요.|This is “cross trainer”.
아령|aryeong|dumbbell|이것은 아령이에요.|This is “dumbbell”.
실내 자전거|sillae jajeongeo|exercise bike|이것은 실내 자전거예요.|This is “exercise bike”.
필라테스|pillateseu|Pilates|이것은 필라테스예요.|This is “Pilates”.
팔 굽혀 펴기|pal gupyeo pyeogi|press-ups|이것은 팔 굽혀 펴기예요.|This is “press-ups”.
# Wellbeing (2/3)|More from this topic.|wellbeing
개인 트레이너|gaein teureineo|personal trainer|이것은 개인 트레이너예요.|This is “personal trainer”.
운동 수업|undong sueop|exercise class|이것은 운동 수업이에요.|This is “exercise class”.
운동하다|undonghada|to exercise
짐 볼|jim bol|gym ball|이것은 짐 볼이에요.|This is “gym ball”.
케틀 벨|keteul bel|kettle bell|이것은 케틀 벨이에요.|This is “kettle bell”.
로잉 머신|roing meosin|rowing machine|이것은 로잉 머신이에요.|This is “rowing machine”.
달리기|dalligi|running|이것은 달리기예요.|This is “running”.
윗몸 일으키기|winmom ireukigi|sit-ups|이것은 윗몸 일으키기예요.|This is “sit-ups”.
# Wellbeing (3/3)|More from this topic.|wellbeing
건강을 유지하다|geongangeul yujihada|to keep fit
줄넘기 줄|julleomgi jul|skipping rope|이것은 줄넘기 줄이에요.|This is “skipping rope”.
러닝머신|reoningmeosin|treadmill|이것은 러닝머신이에요.|This is “treadmill”.
웨이트 트레이닝 기구|weiteu teureining gigu|weightlifting bench|이것은 웨이트 트레이닝 기구예요.|This is “weightlifting bench”.
웨이트 트레이닝|weiteu teureining|weightlifting|이것은 웨이트 트레이닝이에요.|This is “weightlifting”.
요가|yoga|yoga|이것은 요가예요.|This is “yoga”.
조깅하다|joginghada|to go for a run
헬스장에 가다|helseujange gada|to go to the gym
# Seeing a doctor (1/2)|New topic: Seeing a doctor.|seeing a doctor
진료소|jillyoso|clinic|이것은 진료소예요.|This is “clinic”.
진찰|jinchal|examination|이것은 진찰이에요.|This is “examination”.
검사|geomsa|test|이것은 검사예요.|This is “test”.
처방|cheobang|prescription|이것은 처방이에요.|This is “prescription”.
백신 접종|baeksin jeopjong|vaccination|이것은 백신 접종이에요.|This is “vaccination”.
약물|yangmul|medication|이것은 약물이에요.|This is “medication”.
항생제|hangsaengje|antibiotics|이것은 항생제예요.|This is “antibiotics”.
피임약|piimyak|/ the pill
# Seeing a doctor (2/2)|More from this topic.|seeing a doctor
수면제|sumyeonje|sleeping pill|이것은 수면제예요.|This is “sleeping pill”.
진찰하다|jinchalhada|to examine
혈압계|hyeorapgye|blood pressure monitor|이것은 혈압계예요.|This is “blood pressure monitor”.
진료실|jillyosil|examination room|이것은 진료실이에요.|This is “examination room”.
진찰대|jinchaldae|examination table|이것은 진찰대예요.|This is “examination table”.
일반의사|ilbanuisa|GP|이것은 일반의사예요.|This is “GP”.
청진기|cheongjingi|stethoscope|이것은 청진기예요.|This is “stethoscope”.
체온계|cheongye|thermometer|이것은 체온계예요.|This is “thermometer”.
대기실|daegisil|waiting room|이것은 대기실이에요.|This is “waiting room”.
약을 복용하다|yageul bogyonghada|to be on medication
... 에 알레르기가 있다|... e allereugiga itda|to be allergic to…
# The hospital (1/3)|New topic: The hospital.|the hospital
공립 병원|gongnip byeongwon|public hospital|이것은 공립 병원이에요.|This is “public hospital”.
민간 병원|mingan byeongwon|private hospital|이것은 민간 병원이에요.|This is “private hospital”.
응급실|eunggeupsil|A&E|이것은 응급실이에요.|This is “A&E”.
구급차|gugeupcha|ambulance|이것은 구급차예요.|This is “ambulance”.
물리 치료사|mulli chiryosa|physiotherapist|이것은 물리 치료사예요.|This is “physiotherapist”.
방사선사|bangsaseonsa|radiographer|이것은 방사선사예요.|This is “radiographer”.
외과 의사|oegwa uisa|surgeon|이것은 외과 의사예요.|This is “surgeon”.
수술|susul|operation|이것은 수술이에요.|This is “operation”.
# The hospital (2/3)|More from this topic.|the hospital
촬영|chwaryeong|scan|이것은 촬영이에요.|This is “scan”.
중환자실|junghwanjasil|intensive care|이것은 중환자실이에요.|This is “intensive care”.
진단|jindan|diagnosis|이것은 진단이에요.|This is “diagnosis”.
제세동기|jesedonggi|defibrillator|이것은 제세동기예요.|This is “defibrillator”.
수술을 받다|susureul batda|to undergo surgery
목발|mokbal|crutches|이것은 목발이에요.|This is “crutches”.
링거 주사|ringgeo jusa|drip|이것은 링거 주사예요.|This is “drip”.
병원 침대|byeongwon chimdae|hospital bed|이것은 병원 침대예요.|This is “hospital bed”.
# The hospital (3/3)|More from this topic.|the hospital
모니터|moniteo|monitor|이것은 모니터예요.|This is “monitor”.
목 보호대|mok bohodae|neck brace|이것은 목 보호대예요.|This is “neck brace”.
수술실|susulsil|operating theatre|이것은 수술실이에요.|This is “operating theatre”.
산소 마스크|sanso maseukeu|oxygen mask|이것은 산소 마스크예요.|This is “oxygen mask”.
깁스|gipseu|plaster cast|이것은 깁스예요.|This is “plaster cast”.
병실|byeongsil|ward|이것은 병실이에요.|This is “ward”.
휠체어|hwilcheeo|wheelchair|이것은 휠체어예요.|This is “wheelchair”.
엑스레이|ekseurei|X-ray|이것은 엑스레이예요.|This is “X-ray”.
보행 보조기|bohaeng bojogi|Zimmer frame®|이것은 보행 보조기예요.|This is “Zimmer frame®”.
맥박을 재다|maekbageul jaeda|to take his/her pulse
입원/퇴원하다|ibwon/toewonhada|to be admitted/ discharged
# Injury (1/3)|New topic: Injury.|injury
뇌진탕|noejintang|concussion|이것은 뇌진탕이에요.|This is “concussion”.
탈골|talgol|dislocation|이것은 탈골이에요.|This is “dislocation”.
염좌|yeomjwa|sprain|이것은 염좌예요.|This is “sprain”.
상처|sangcheo|scar|이것은 상처예요.|This is “scar”.
물집|muljip|blister|이것은 물집이에요.|This is “blister”.
타박상|tabaksang|bruise|이것은 타박상이에요.|This is “bruise”.
화상|hwasang|burn|이것은 화상이에요.|This is “burn”.
목뼈 부상|mokppyeo busang|whiplash|이것은 목뼈 부상이에요.|This is “whiplash”.
# Injury (2/3)|More from this topic.|injury
부기|bugi|swelling|이것은 부기예요.|This is “swelling”.
회복 자세|hoebok jase|recovery position|이것은 회복 자세예요.|This is “recovery position”.
심폐소생법|simpyesosaengbeop|CPR|이것은 심폐소생법이에요.|This is “CPR”.
봉합|bonghap|stitches|이것은 봉합이에요.|This is “stitches”.
절상|jeolsang|cut|이것은 절상이에요.|This is “cut”.
골절상|goljeolsang|fracture|이것은 골절상이에요.|This is “fracture”.
찰과상|chalgwasang|graze|이것은 찰과상이에요.|This is “graze”.
다치다|dachida|to injure oneself
# Injury (3/3)|More from this topic.|injury
의식이 없다|uisigi eopda|to be unconscious
넘어지다|neomeojida|to fall
가시 박힘|gasi bakim|splinter|이것은 가시 박힘이에요.|This is “splinter”.
벌쏘임|beolssoim|sting|이것은 벌쏘임이에요.|This is “sting”.
일광 화상|ilgwang hwasang|sunburn|이것은 일광 화상이에요.|This is “sunburn”.
접착 테이프|jeopchak teipeu|adhesive tape|이것은 접착 테이프예요.|This is “adhesive tape”.
거즈|geojeu|dressing|이것은 거즈예요.|This is “dressing”.
팔이 부러지다|pari bureojida|to break one’s arm
발목을 삐다|balmogeul ppida|to twist one’s ankle
# Illness (1/2)|New topic: Illness.|illness
심장마비|simjangmabi|heart attack|이것은 심장마비예요.|This is “heart attack”.
뇌졸중|noejoljung|stroke|이것은 뇌졸중이에요.|This is “stroke”.
감염|gamnyeom|infection|이것은 감염이에요.|This is “infection”.
중이염|jungiyeom|ear infection|이것은 중이염이에요.|This is “ear infection”.
바이러스|baireoseu|virus|이것은 바이러스예요.|This is “virus”.
얼음주머니|eoreumjumeoni|ice pack|이것은 얼음주머니예요.|This is “ice pack”.
수두|sudu|chicken pox|이것은 수두예요.|This is “chicken pox”.
장염|jangyeom|stomach bug|이것은 장염이에요.|This is “stomach bug”.
# Illness (2/2)|More from this topic.|illness
식중독|sikjungdok|food poisoning|이것은 식중독이에요.|This is “food poisoning”.
팔걸이 붕대|palgeori bungdae|sling|이것은 팔걸이 붕대예요.|This is “sling”.
핀셋|pinset|tweezers|이것은 핀셋이에요.|This is “tweezers”.
구토|guto|vomiting|이것은 구토예요.|This is “vomiting”.
변비|byeonbi|constipation|이것은 변비예요.|This is “constipation”.
당뇨병|dangnyobyeong|diabetes|이것은 당뇨병이에요.|This is “diabetes”.
간질|ganjil|epilepsy|이것은 간질이에요.|This is “epilepsy”.
현기증|hyeongijeung|dizziness|이것은 현기증이에요.|This is “dizziness”.
흡입기|heubipgi|inhaler|이것은 흡입기예요.|This is “inhaler”.
생리통|saengnitong|period pain|이것은 생리통이에요.|This is “period pain”.
고/저혈압|go/jeohyeorap|to have high/low blood pressure
# Inside the body (1/5)|New topic: Inside the body.|inside the body
골격|golgyeok|skeleton|이것은 골격이에요.|This is “skeleton”.
뇌|noe|brain|이것은 뇌예요.|This is “brain”.
손|son|hand|이것은 손이에요.|This is “hand”.
허벅지|heobeokji|thigh|이것은 허벅지예요.|This is “thigh”.
등|deung|back|이것은 등이에요.|This is “back”.
허리|heori|hip|이것은 허리예요.|This is “hip”.
심장|simjang|/ heart
폐|pye|lung|이것은 폐예요.|This is “lung”.
# Inside the body (2/5)|More from this topic.|inside the body
간|gan|liver|이것은 간이에요.|This is “liver”.
무릎|mureup|knee|이것은 무릎이에요.|This is “knee”.
정강이|jeonggangi|shin|이것은 정강이예요.|This is “shin”.
발|bal|foot|이것은 발이에요.|This is “foot”.
엉덩이|eongdeongi|buttocks|이것은 엉덩이예요.|This is “buttocks”.
종아리|jongari|calf|이것은 종아리예요.|This is “calf”.
위|wi|stomach|이것은 위예요.|This is “stomach”.
신장|sinjang|kidney|이것은 신장이에요.|This is “kidney”.
# Inside the body (3/5)|More from this topic.|inside the body
장|jang|intestines|이것은 장이에요.|This is “intestines”.
소화 기관|sohwa gigwan|digestive system|이것은 소화 기관이에요.|This is “digestive system”.
호흡 기관|hoheup gigwan|respiratory system|이것은 호흡 기관이에요.|This is “respiratory system”.
방광|banggwang|bladder|이것은 방광이에요.|This is “bladder”.
혈액|hyeoraek|blood|이것은 혈액이에요.|This is “blood”.
두개골|dugaegol|skull|이것은 두개골이에요.|This is “skull”.
쇄골|swaegol|collarbone|이것은 쇄골이에요.|This is “collarbone”.
척추골|cheokchugol|vertebrae|이것은 척추골이에요.|This is “vertebrae”.
# Inside the body (4/5)|More from this topic.|inside the body
상완골|sangwangol|humerus|이것은 상완골이에요.|This is “humerus”.
흉골|hyunggol|breastbone|이것은 흉골이에요.|This is “breastbone”.
관절|gwanjeol|joint|이것은 관절이에요.|This is “joint”.
근육|geunyuk|muscle|이것은 근육이에요.|This is “muscle”.
힘줄|himjul|tendon|이것은 힘줄이에요.|This is “tendon”.
늑골|neukgol|ribs|이것은 늑골이에요.|This is “ribs”.
척추|cheokchu|spine|이것은 척추예요.|This is “spine”.
요골|yogol|radius|이것은 요골이에요.|This is “radius”.
# Inside the body (5/5)|More from this topic.|inside the body
척골|cheokgol|ulna|이것은 척골이에요.|This is “ulna”.
골반|golban|pelvis|이것은 골반이에요.|This is “pelvis”.
조직|jojik|tissue|이것은 조직이에요.|This is “tissue”.
세포|sepo|cell|이것은 세포예요.|This is “cell”.
동맥|dongmaek|artery|이것은 동맥이에요.|This is “artery”.
정맥|jeongmaek|vein|이것은 정맥이에요.|This is “vein”.
대퇴골|daetoegol|femur|이것은 대퇴골이에요.|This is “femur”.
슬개골|seulgaegol|kneecap|이것은 슬개골이에요.|This is “kneecap”.
종아리뼈|jongarippyeo|fibula|이것은 종아리뼈예요.|This is “fibula”.
경골|gyeonggol|tibia|이것은 경골이에요.|This is “tibia”.
# Domestic animals and birds (1/6)|New topic: Domestic animals and birds.|domestic animals and birds
물고기 밥|mulgogi bap|fish food|이것은 물고기 밥이에요.|This is “fish food”.
고양이 모래|goyangi morae|cat litter|이것은 고양이 모래예요.|This is “cat litter”.
사랑앵무|sarangaengmu|budgerigar|이것은 사랑앵무예요.|This is “budgerigar”.
카나리아|kanaria|canary|이것은 카나리아예요.|This is “canary”.
농장|nongjang|farm|이것은 농장이에요.|This is “farm”.
농지|nongji|farmland|이것은 농지예요.|This is “farmland”.
수소|suso|bull|이것은 수소예요.|This is “bull”.
쥐|jwi|rat|이것은 쥐예요.|This is “rat”.
# Domestic animals and birds (2/6)|More from this topic.|domestic animals and birds
안내견|annaegyeon|guide dog|이것은 안내견이에요.|This is “guide dog”.
떼|tte|flock|이것은 떼예요.|This is “flock”.
고양이|goyangi|cat|이것은 고양이예요.|This is “cat”.
사료|saryo|animal feed|이것은 사료예요.|This is “animal feed”.
건초|geoncho|hay|이것은 건초예요.|This is “hay”.
짚|jip|straw|이것은 짚이에요.|This is “straw”.
사육하다|sayukada|to farm
금붕어|geumbungeo|goldfish|이것은 금붕어예요.|This is “goldfish”.
# Domestic animals and birds (3/6)|More from this topic.|domestic animals and birds
기니피그|ginipigeu|guinea pig|이것은 기니피그예요.|This is “guinea pig”.
햄스터|haemseuteo|hamster|이것은 햄스터예요.|This is “hamster”.
닭|dak|chicken|이것은 닭이에요.|This is “chicken”.
암소|amso|cow|이것은 암소예요.|This is “cow”.
당나귀|dangnagwi|donkey|이것은 당나귀예요.|This is “donkey”.
송아지|songaji|calf|이것은 송아지예요.|This is “calf”.
육식 동물 새끼|yuksik dongmul saekki|cub|이것은 육식 동물 새끼예요.|This is “cub”.
새끼 사슴|saekki saseum|fawn|이것은 새끼 사슴이에요.|This is “fawn”.
# Domestic animals and birds (4/6)|More from this topic.|domestic animals and birds
수족관|sujokgwan|aquarium|이것은 수족관이에요.|This is “aquarium”.
헛간|heotgan|barn|이것은 헛간이에요.|This is “barn”.
오리|ori|duck|이것은 오리예요.|This is “duck”.
염소|yeomso|goat|이것은 염소예요.|This is “goat”.
거위|geowi|goose|이것은 거위예요.|This is “goose”.
망아지|mangaji|foal|이것은 망아지예요.|This is “foal”.
새끼 염소|saekki yeomso|kid|이것은 새끼 염소예요.|This is “kid”.
새끼 고양이|saekki goyangi|kitten|이것은 새끼 고양이예요.|This is “kitten”.
# Domestic animals and birds (5/6)|More from this topic.|domestic animals and birds
토끼|tokki|rabbit|이것은 토끼예요.|This is “rabbit”.
돼지|dwaeji|pig|이것은 돼지예요.|This is “pig”.
양|yang|sheep|이것은 양이에요.|This is “sheep”.
새끼 양|saekki yang|lamb|이것은 새끼 양이에요.|This is “lamb”.
새끼 돼지|saekki dwaeji|piglet|이것은 새끼 돼지예요.|This is “piglet”.
강아지|gangaji|puppy|이것은 강아지예요.|This is “puppy”.
반려견 방석|ballyeogyeon bangseok|dog basket|이것은 반려견 방석이에요.|This is “dog basket”.
사육장|sayukjang|hutch|이것은 사육장이에요.|This is “hutch”.
# Domestic animals and birds (6/6)|More from this topic.|domestic animals and birds
개집|gaejip|kennel|이것은 개집이에요.|This is “kennel”.
고양이 배변판|goyangi baebyeonpan|litter tray|이것은 고양이 배변판이에요.|This is “litter tray”.
애완동물을 키우다|aewandongmuleul kiuda|to have a pet
개를 산책시키다|gaereul sanchaeksikida|to walk the dog
수의사에게 가다|suuisaege gada|to go to the vet
# Land, sea, and sky (1/5)|New topic: Land, sea, and sky.|land, sea, and sky
지형|jihyeong|landscape|이것은 지형이에요.|This is “landscape”.
땅|ttang|soil|이것은 땅이에요.|This is “soil”.
진흙|jinheuk|mud|이것은 진흙이에요.|This is “mud”.
동굴|donggul|cave|이것은 동굴이에요.|This is “cave”.
사막|samak|desert|이것은 사막이에요.|This is “desert”.
산림|sallim|forest|이것은 산림이에요.|This is “forest”.
빙하|bingha|glacier|이것은 빙하예요.|This is “glacier”.
어귀|eogwi|estuary|이것은 어귀예요.|This is “estuary”.
# Land, sea, and sky (2/5)|More from this topic.|land, sea, and sky
공기|gonggi|air|이것은 공기예요.|This is “air”.
대기|daegi|atmosphere|이것은 대기예요.|This is “atmosphere”.
혜성|hyeseong|comet|이것은 혜성이에요.|This is “comet”.
초원|chowon|grassland|이것은 초원이에요.|This is “grassland”.
언덕|eondeok|hill|이것은 언덕이에요.|This is “hill”.
호수|hosu|lake|이것은 호수예요.|This is “lake”.
습지|seupji|marsh|이것은 습지예요.|This is “marsh”.
산|san|mountain|이것은 산이에요.|This is “mountain”.
# Land, sea, and sky (3/5)|More from this topic.|land, sea, and sky
전원|jeonwon|rural|이것은 전원이에요.|This is “rural”.
도시|dosi|urban|이것은 도시예요.|This is “urban”.
극지방|geukjibang|polar|이것은 극지방이에요.|This is “polar”.
열대지방|yeoldaejibang|tropical|이것은 열대지방이에요.|This is “tropical”.
연못|yeonmot|pond|이것은 연못이에요.|This is “pond”.
강|gang|river|이것은 강이에요.|This is “river”.
바위|bawi|rocks|이것은 바위예요.|This is “rocks”.
관목 덤불|gwanmok deombul|scrub|이것은 관목 덤불이에요.|This is “scrub”.
# Land, sea, and sky (4/5)|More from this topic.|land, sea, and sky
개울|gaeul|stream|이것은 개울이에요.|This is “stream”.
골짜기|goljjagi|valley|이것은 골짜기예요.|This is “valley”.
절벽|jeolbyeok|cliff|이것은 절벽이에요.|This is “cliff”.
해안|haean|coast|이것은 해안이에요.|This is “coast”.
오로라|orora|aurora|이것은 오로라예요.|This is “aurora”.
달|dal|moon|이것은 달이에요.|This is “moon”.
화산|hwasan|volcano|이것은 화산이에요.|This is “volcano”.
산호초|sanhocho|coral reef|이것은 산호초예요.|This is “coral reef”.
# Land, sea, and sky (5/5)|More from this topic.|land, sea, and sky
섬|seom|island|이것은 섬이에요.|This is “island”.
무지개|mujigae|rainbow|이것은 무지개예요.|This is “rainbow”.
별|byeol|stars|이것은 별이에요.|This is “stars”.
폭포|pokpo|waterfall|이것은 폭포예요.|This is “waterfall”.
반도|bando|peninsula|이것은 반도예요.|This is “peninsula”.
조수 웅덩이|josu ungdeongi|rockpool|이것은 조수 웅덩이예요.|This is “rockpool”.
해|hae|sun|이것은 해예요.|This is “sun”.
일몰|ilmol|sunset|이것은 일몰이에요.|This is “sunset”.
# Life events (1/2)|New topic: Life events.|life events
복주머니|bokjumeoni|lucky pouch|이것은 복주머니예요.|This is “lucky pouch”.
노리개 장식|norigae jangsik|traditional decoration|이것은 노리개 장식이에요.|This is “traditional decoration”.
매듭줄|maedeupjul|knot|이것은 매듭줄이에요.|This is “knot”.
출생|chulsaeng|birth|이것은 출생이에요.|This is “birth”.
백일잔치|baegiljanchi|100-day celebration|이것은 백일잔치예요.|This is “100-day celebration”.
졸업|joreop|graduation|이것은 졸업이에요.|This is “graduation”.
구직|gujik|finding a job|이것은 구직이에요.|This is “finding a job”.
약혼|yakon|engagement|이것은 약혼이에요.|This is “engagement”.
# Life events (2/2)|More from this topic.|life events
결혼|gyeolhon|marriage|이것은 결혼이에요.|This is “marriage”.
이혼|ihon|divorce|이것은 이혼이에요.|This is “divorce”.
아이를 갖는 것|aireul ganneun geot|having a child|이것은 아이를 갖는 것이에요.|This is “having a child”.
은퇴|euntoe|retirement|이것은 은퇴예요.|This is “retirement”.
장례|jangnye|funeral|이것은 장례예요.|This is “funeral”.
등교 첫 날|deunggyo cheot nal|first day of school
운전면허 시험 통과|unjeonmyeonheo siheom tonggwa|passing your driving test
# Festivals|New topic: Festivals.|festivals
어버이날|eobeoinal|Parents’ Day|이것은 어버이날이에요.|This is “Parents’ Day”.
국경일|gukgyeongil|National Day|이것은 국경일이에요.|This is “National Day”.
근로자의 날|geullojaui nal|May Day|이것은 근로자의 날이에요.|This is “May Day”.
성탄절|seongtanjeol|santakeulloseu Christmas Day|이것은 성탄절이에요.|This is “santakeulloseu Christmas Day”.
성탄절 전야|seongtanjeol jeonya|Christmas Eve|이것은 성탄절 전야예요.|This is “Christmas Eve”.
핼러윈|haelleowin|sinjeong Halloween|이것은 핼러윈이에요.|This is “sinjeong Halloween”.
밸런타인데이|baelleontaindei|Valentine’s Day|이것은 밸런타인데이예요.|This is “Valentine’s Day”.
석가 탄신일|seokga tansinil|Buddha’s Birthday|이것은 석가 탄신일이에요.|This is “Buddha’s Birthday”.
벚꽃 축제|beotkkot chukje|Cherry Blossom Festival|이것은 벚꽃 축제예요.|This is “Cherry Blossom Festival”.
어린이날|eorininal|Children’s Day|이것은 어린이날이에요.|This is “Children’s Day”.
# Korean festival food (1/2)|New topic: Korean festival food.|korean festival food
차례 음식|charye eumsik|ancestral rites food|이것은 차례 음식이에요.|This is “ancestral rites food”.
단오제|danoje|Danoje Festival|이것은 단오제예요.|This is “Danoje Festival”.
추석|chuseok|Harvest Festival|이것은 추석이에요.|This is “Harvest Festival”.
유등 축제|yudeung chukje|Lantern Festival|이것은 유등 축제예요.|This is “Lantern Festival”.
약식|yaksik|flavoured glutinous rice|이것은 약식이에요.|This is “flavoured glutinous rice”.
설날|seollal|Lunar New Year|이것은 설날이에요.|This is “Lunar New Year”.
광복절|gwangbokjeol|National Liberation Day|이것은 광복절이에요.|This is “National Liberation Day”.
제야|jeya|New Year’s Eve|이것은 제야예요.|This is “New Year’s Eve”.
# Korean festival food (2/2)|More from this topic.|korean festival food
라마단|ramadana|Ramadan|이것은 라마단이에요.|This is “Ramadan”.
오곡밥과 견과류|ogokbapgwa gyeongwaryu|five-grain rice and nuts
정월 대보름|jeongwol daeboreum|First Full Moon Day
송편|songpyeon|rice cake with sweet filling
# Flowers (1/5)|New topic: Flowers.|flowers
줄기|julgi|stalk|이것은 줄기예요.|This is “stalk”.
지렁이|jireongi|earthworm|이것은 지렁이예요.|This is “earthworm”.
파리|pari|fly|이것은 파리예요.|This is “fly”.
메뚜기|mettugi|grasshopper|이것은 메뚜기예요.|This is “grasshopper”.
무당벌레|mudangbeolle|ladybird|이것은 무당벌레예요.|This is “ladybird”.
하루살이|harusari|mayfly|이것은 하루살이예요.|This is “mayfly”.
모기|mogi|mosquito|이것은 모기예요.|This is “mosquito”.
꽃잎|kkonnip|petal|이것은 꽃잎이에요.|This is “petal”.
# Flowers (2/5)|More from this topic.|flowers
꽃가루|kkotgaru|pollen|이것은 꽃가루예요.|This is “pollen”.
나방|nabang|moth|이것은 나방이에요.|This is “moth”.
민달팽이|mindalpaengi|slug|이것은 민달팽이예요.|This is “slug”.
달팽이|dalpaengi|snail|이것은 달팽이예요.|This is “snail”.
거미|geomi|spider|이것은 거미예요.|This is “spider”.
말벌|malbeol|wasp|이것은 말벌이에요.|This is “wasp”.
쥐며느리|jwimyeoneuri|woodlouse|이것은 쥐며느리예요.|This is “woodlouse”.
싹|ssak|bud|이것은 싹이에요.|This is “bud”.
# Flowers (3/5)|More from this topic.|flowers
들꽃|deulkkot|wildflower|이것은 들꽃이에요.|This is “wildflower”.
잔디|jandi|grass|이것은 잔디예요.|This is “grass”.
구근|gugeun|bulb|이것은 구근이에요.|This is “bulb”.
칼라|kalla|calla lily|이것은 칼라예요.|This is “calla lily”.
카네이션|kaneisyeon|carnation|이것은 카네이션이에요.|This is “carnation”.
국화|gukwa|chrysanthemum|이것은 국화예요.|This is “chrysanthemum”.
수선화|suseonhwa|daffodil|이것은 수선화예요.|This is “daffodil”.
데이지|deiji|daisy|이것은 데이지예요.|This is “daisy”.
# Flowers (4/5)|More from this topic.|flowers
민들레|mindeulle|dandelion|이것은 민들레예요.|This is “dandelion”.
안개꽃|angaekkot|gypsophila|이것은 안개꽃이에요.|This is “gypsophila”.
아이리스|airiseu|iris|이것은 아이리스예요.|This is “iris”.
재스민|jaeseumin|jasmine|이것은 재스민이에요.|This is “jasmine”.
백합|baekap|lily|이것은 백합이에요.|This is “lily”.
은방울꽃|eunbangulkkot|lily-of-the-valley|이것은 은방울꽃이에요.|This is “lily-of-the-valley”.
난초|nancho|orchid|이것은 난초예요.|This is “orchid”.
작약|jagyak|peony|이것은 작약이에요.|This is “peony”.
# Flowers (5/5)|More from this topic.|flowers
양귀비|yanggwibi|poppy|이것은 양귀비예요.|This is “poppy”.
장미|jangmi|rose|이것은 장미예요.|This is “rose”.
무궁화|mugunghwa|rose of sharon|이것은 무궁화예요.|This is “rose of sharon”.
해바라기|haebaragi|sunflower|이것은 해바라기예요.|This is “sunflower”.
튤립|tyullip|tulip|이것은 튤립이에요.|This is “tulip”.
@ Library · Specialist (optional)|Pareto tier 3: hobbies, sports, animals, nature and other topics. Learn the ones you care about.
# Car trouble (1/3)|New topic: Car trouble.|car trouble
사고|sago|accident|이것은 사고예요.|This is “accident”.
고장|gojang|breakdown|이것은 고장이에요.|This is “breakdown”.
충돌 사고|chungdol sago|collision|이것은 충돌 사고예요.|This is “collision”.
구덩이|gudeongi|pothole|이것은 구덩이예요.|This is “pothole”.
도로|doro|road|이것은 도로예요.|This is “road”.
속도 감시 카메라|sokdo gamsi kamera|speed camera|이것은 속도 감시 카메라예요.|This is “speed camera”.
표 판매기|pyo panmaegi|ticket machine|이것은 표 판매기예요.|This is “ticket machine”.
톨게이트|tolgeiteu|toll point|이것은 톨게이트예요.|This is “toll point”.
# Car trouble (2/3)|More from this topic.|car trouble
타이어 펑크|taieo peongkeu|flat tyre|이것은 타이어 펑크예요.|This is “flat tyre”.
원뿔 표지판|wonppul pyojipan|traffic cone|이것은 원뿔 표지판이에요.|This is “traffic cone”.
신호등|sinhodeung|traffic lights|이것은 신호등이에요.|This is “traffic lights”.
주차 단속원|jucha dansogwon|traffic warden|이것은 주차 단속원이에요.|This is “traffic warden”.
터널|teoneol|tunnel|이것은 터널이에요.|This is “tunnel”.
횡단보도|hoengdangbodo|zebra crossing|이것은 횡단보도예요.|This is “zebra crossing”.
고장나다|gojangnada|to break down
에어백|eeobaek|airbag|이것은 에어백이에요.|This is “airbag”.
# Car trouble (3/3)|More from this topic.|car trouble
부동액|budongaek|antifreeze|이것은 부동액이에요.|This is “antifreeze”.
정비소|jeongbiso|garage|이것은 정비소예요.|This is “garage”.
사고를 당하다|sagoreul danghada|to have an accident
타이어에 펑크가 나다|taieoe peongkeuga nada|to have a flat tyre
타이어를 교체하다|taieoreul gyochehada|to change a tyre
# Ferry and boat travel (1/4)|New topic: Ferry and boat travel.|ferry and boat travel
연락선|yeollakseon|ferry|이것은 연락선이에요.|This is “ferry”.
연락선 도항|yeollakseon dohang|ferry crossing|이것은 연락선 도항이에요.|This is “ferry crossing”.
배 선착장|bae seonchakjang|ferry terminal|이것은 배 선착장이에요.|This is “ferry terminal”.
차량용 갑판|charyangyong gappan|car deck|이것은 차량용 갑판이에요.|This is “car deck”.
닻|dat|anchor|이것은 닻이에요.|This is “anchor”.
부표|bupyo|buoy|이것은 부표예요.|This is “buoy”.
선미|seonmi|stern|이것은 선미예요.|This is “stern”.
갑판|gappan|deck|이것은 갑판이에요.|This is “deck”.
# Ferry and boat travel (2/4)|More from this topic.|ferry and boat travel
항만|hangman|harbour|이것은 항만이에요.|This is “harbour”.
항구|hanggu|port|이것은 항구예요.|This is “port”.
해안 경비대|haean gyeongbidae|coastguard|이것은 해안 경비대예요.|This is “coastguard”.
선장|seonjang|captain|이것은 선장이에요.|This is “captain”.
트랩|teuraep|gangway|이것은 트랩이에요.|This is “gangway”.
선창|seonchang|jetty|이것은 선창이에요.|This is “jetty”.
구명보트|gumyeongboteu|lifeboat|이것은 구명보트예요.|This is “lifeboat”.
현창|hyeonchang|porthole|이것은 현창이에요.|This is “porthole”.
# Ferry and boat travel (3/4)|More from this topic.|ferry and boat travel
승선하다|seungseonhada|to board
항해하다|hanghaehada|to sail
부두에 대다|budue daeda|to dock
구명튜브|gumyeongtyubeu|lifebuoy|이것은 구명튜브예요.|This is “lifebuoy”.
구명조끼|gumyeongjokki|lifejacket|이것은 구명조끼예요.|This is “lifejacket”.
레이더|reideo|radar|이것은 레이더예요.|This is “radar”.
선두|seondu|bow|이것은 선두예요.|This is “bow”.
운하선|unhaseon|canal boat|이것은 운하선이에요.|This is “canal boat”.
# Ferry and boat travel (4/4)|More from this topic.|ferry and boat travel
고무 보트|gomu boteu|inflatable dinghy|이것은 고무 보트예요.|This is “inflatable dinghy”.
정기선|jeonggiseon|liner|이것은 정기선이에요.|This is “liner”.
돛단배|dotdanbae|sailing boat|이것은 돛단배예요.|This is “sailing boat”.
투망어선|tumangeoseon|trawler|이것은 투망어선이에요.|This is “trawler”.
요트|yoteu|yacht|이것은 요트예요.|This is “yacht”.
# The balcony (1/3)|New topic: The balcony.|the balcony
꽃|kkot|flower|이것은 꽃이에요.|This is “flower”.
잡초|japcho|weed|이것은 잡초예요.|This is “weed”.
흙|heuk|soil|이것은 흙이에요.|This is “soil”.
화분 진열대|hwabun jinyeoldae|flowerpot stand|이것은 화분 진열대예요.|This is “flowerpot stand”.
관목|gwanmok|shrub|이것은 관목이에요.|This is “shrub”.
새장|saejang|birdcage|이것은 새장이에요.|This is “birdcage”.
원예용 장갑|wonyeyong janggap|gardening gloves|이것은 원예용 장갑이에요.|This is “gardening gloves”.
격자울타리|gyeokjaultari|trellis|이것은 격자울타리예요.|This is “trellis”.
# The balcony (2/3)|More from this topic.|the balcony
새|sae|bird|이것은 새예요.|This is “bird”.
온실|onsil|greenhouse|이것은 온실이에요.|This is “greenhouse”.
제초하다|jechohada|to weed
화분|hwabun|flowerpot|이것은 화분이에요.|This is “flowerpot”.
화초|hwacho|plant|이것은 화초예요.|This is “plant”.
모종삽|mojongsap|trowel|이것은 모종삽이에요.|This is “trowel”.
물뿌리개|mulppurigae|watering can|이것은 물뿌리개예요.|This is “watering can”.
물을 주다|mureul juda|to water
# The balcony (3/3)|More from this topic.|the balcony
키우다|kiuda|to grow
심다|simda|to plant
조립마루|jorimmaru|decking|이것은 조립마루예요.|This is “decking”.
제초제|jechoje|weedkiller|이것은 제초제예요.|This is “weedkiller”.
창틀화분|changteulhwabun|windowbox|이것은 창틀화분이에요.|This is “windowbox”.
# Bakery and patisserie (1/3)|New topic: Bakery and patisserie.|bakery and patisserie
제빵사|jeppangsa|baker|이것은 제빵사예요.|This is “baker”.
빵 한 덩이|ppang han deongi|loaf|이것은 빵 한 덩이예요.|This is “loaf”.
요리 된|yori doen|cooked|이것은 요리 된이에요.|This is “cooked”.
방목한|bangmokan|free-range|이것은 방목한이에요.|This is “free-range”.
베이컨|beikeon|bacon|이것은 베이컨이에요.|This is “bacon”.
소고기 버거|sogogi beogeo|beefburger|이것은 소고기 버거예요.|This is “beefburger”.
햄|haem|ham|이것은 햄이에요.|This is “ham”.
케이크|keikeu|cake|이것은 케이크예요.|This is “cake”.
# Bakery and patisserie (2/3)|More from this topic.|bakery and patisserie
야채빵|yachaeppang|vegetable bun|이것은 야채빵이에요.|This is “vegetable bun”.
반죽|banjuk|dough|이것은 반죽이에요.|This is “dough”.
한우|hanu|Korean beef|이것은 한우예요.|This is “Korean beef”.
다진 고기|dajin gogi|mince|이것은 다진 고기예요.|This is “mince”.
갈비|galbi|ribs|이것은 갈비예요.|This is “ribs”.
소시지|sosiji|sausage|이것은 소시지예요.|This is “sausage”.
훈제오리|hunjeori|smoked duck|이것은 훈제오리예요.|This is “smoked duck”.
스테이크|seuteikeu|steak|이것은 스테이크예요.|This is “steak”.
# Bakery and patisserie (3/3)|More from this topic.|bakery and patisserie
밀가루|milgaru|flour|이것은 밀가루예요.|This is “flour”.
글루텐 불포함|geulluten bulpoham|gluten-free|이것은 글루텐 불포함이에요.|This is “gluten-free”.
굽다|gupda|to bake
바게트|bageteu|baguette|이것은 바게트예요.|This is “baguette”.
롤빵|rolppang|bread rolls|이것은 롤빵이에요.|This is “bread rolls”.
크루아상|keuruasang|croissant|이것은 크루아상이에요.|This is “croissant”.
파이|pai|Danish pastry|이것은 파이예요.|This is “Danish pastry”.
# Beauty shop (1/3)|New topic: Beauty shop.|beauty shop
땀 억제제|ttam eokjeje|antiperspirant|이것은 땀 억제제예요.|This is “antiperspirant”.
린스|rinseu|conditioner|이것은 린스예요.|This is “conditioner”.
구강 세정제|gugang sejeongje|mouthwash|이것은 구강 세정제예요.|This is “mouthwash”.
면도칼|myeondokal|razor|이것은 면도칼이에요.|This is “razor”.
기침약|gichimnyak|cough mixture|이것은 기침약이에요.|This is “cough mixture”.
물약|mullyak|drops|이것은 물약이에요.|This is “drops”.
방충제|bangchungje|insect repellent|이것은 방충제예요.|This is “insect repellent”.
목캔디|mokkaendi|lozenge|이것은 목캔디예요.|This is “lozenge”.
# Beauty shop (2/3)|More from this topic.|beauty shop
생리대|saengnidae|sanitary towel|이것은 생리대예요.|This is “sanitary towel”.
샴푸|syampu|shampoo|이것은 샴푸예요.|This is “shampoo”.
쉐이빙폼|sweibingpom|shaving foam|이것은 쉐이빙폼이에요.|This is “shaving foam”.
샤워 젤|syawo jel|shower gel|이것은 샤워 젤이에요.|This is “shower gel”.
반창고|banchanggo|plaster|이것은 반창고예요.|This is “plaster”.
마스크|maseukeu|protective face mask|이것은 마스크예요.|This is “protective face mask”.
선크림|seonkeurim|sun cream|이것은 선크림이에요.|This is “sun cream”.
알약|allyak|tablet/pill
# Beauty shop (3/3)|More from this topic.|beauty shop
탐폰|tampon|tampon|이것은 탐폰이에요.|This is “tampon”.
칫솔|chitsol|toothbrush|이것은 칫솔이에요.|This is “toothbrush”.
치약|chiyak|toothpaste|이것은 치약이에요.|This is “toothpaste”.
블러셔|beulleosyeo|blusher|이것은 블러셔예요.|This is “blusher”.
꼬리빗|kkoribit|comb|이것은 꼬리빗이에요.|This is “comb”.
아이라이너|airaineo|eyeliner|이것은 아이라이너예요.|This is “eyeliner”.
아이섀도|aisyaedo|eyeshadow|이것은 아이섀도예요.|This is “eyeshadow”.
# Baby goods (1/3)|New topic: Baby goods.|baby goods
공갈젖꼭지|gonggaljeotkkokji|dummy|이것은 공갈젖꼭지예요.|This is “dummy”.
아기우주복|agiujubok|babygro®/sleepsuit
아기신발|agisinbal|baby shoes|이것은 아기신발이에요.|This is “baby shoes”.
파운데이션|paundeisyeon|foundation|이것은 파운데이션이에요.|This is “foundation”.
빗|bit|hairbrush|이것은 빗이에요.|This is “hairbrush”.
헤어스프레이|heeoseupeurei|hairspray|이것은 헤어스프레이예요.|This is “hairspray”.
립밤|ripbam|lip balm|이것은 립밤이에요.|This is “lip balm”.
젖니가 나다|jeonniga nada|to be teething
# Baby goods (2/3)|More from this topic.|baby goods
턱받이|teokbaji|bib|이것은 턱받이예요.|This is “bib”.
벙어리장갑|beongeorijanggap|mittens|이것은 벙어리장갑이에요.|This is “mittens”.
립스틱|ripseutik|lipstick|이것은 립스틱이에요.|This is “lipstick”.
마스카라|maseukara|mascara|이것은 마스카라예요.|This is “mascara”.
매니큐어|maenikyueo|nail varnish|이것은 매니큐어예요.|This is “nail varnish”.
파우더|paudeo|powder|이것은 파우더예요.|This is “powder”.
모유 수유하다|moyu suyuhada|to breast-feed
겨울우주복|gyeourujubok|snowsuit|이것은 겨울우주복이에요.|This is “snowsuit”.
# Baby goods (3/3)|More from this topic.|baby goods
바디슈트|badisyuteu|vest|이것은 바디슈트예요.|This is “vest”.
유아식|yuasik|baby food|이것은 유아식이에요.|This is “baby food”.
젖병|jeotbyeong|baby’s bottle|이것은 젖병이에요.|This is “baby’s bottle”.
기저귀 가방|gijeogwi gabang|changing bag|이것은 기저귀 가방이에요.|This is “changing bag”.
아기 욕조|agi yokjo|baby bath|이것은 아기 욕조예요.|This is “baby bath”.
포대기|podaegi|baby sling|이것은 포대기예요.|This is “baby sling”.
# Tool shop (1/3)|New topic: Tool shop.|tool shop
주택 개조|jutaek gaejo|home improvements|이것은 주택 개조예요.|This is “home improvements”.
소목일|somogil|joinery|이것은 소목일이에요.|This is “joinery”.
드릴|deuril|drill|이것은 드릴이에요.|This is “drill”.
망치|mangchi|hammer|이것은 망치예요.|This is “hammer”.
너트와 볼트|neoteuwa bolteu|nuts and bolts|이것은 너트와 볼트예요.|This is “nuts and bolts”.
페인트|peinteu|paint|이것은 페인트예요.|This is “paint”.
페인트칠|peinteuchil|painting|이것은 페인트칠이에요.|This is “painting”.
꾸미기|kkumigi|decorating|이것은 꾸미기예요.|This is “decorating”.
# Tool shop (2/3)|More from this topic.|tool shop
페인트 붓|peinteu but|paintbrush|이것은 페인트 붓이에요.|This is “paintbrush”.
펜치|penchi|pliers|이것은 펜치예요.|This is “pliers”.
톱|top|saw|이것은 톱이에요.|This is “saw”.
드라이버|deuraibeo|screwdriver|이것은 드라이버예요.|This is “screwdriver”.
나사|nasa|screws|이것은 나사예요.|This is “screws”.
전동 공구|jeondong gonggu|power tool|이것은 전동 공구예요.|This is “power tool”.
직접하다|jikjeopada|to do DIY
스패너|seupaeneo|spanner|이것은 스패너예요.|This is “spanner”.
# Tool shop (3/3)|More from this topic.|tool shop
접이식 사다리|jeobisik sadari|stepladder|이것은 접이식 사다리예요.|This is “stepladder”.
벽지|byeokji|wallpaper|이것은 벽지예요.|This is “wallpaper”.
렌치|renchi|wrench|이것은 렌치예요.|This is “wrench”.
갈퀴|galkwi|garden fork|이것은 갈퀴예요.|This is “garden fork”.
# Camping (1/2)|New topic: Camping.|camping
캠핑하는 사람|kaempinghaneun saram|camper|이것은 캠핑하는 사람이에요.|This is “camper”.
캠핑장|kaempingjang|campsite|이것은 캠핑장이에요.|This is “campsite”.
더블 룸|deobeul rum|double room|이것은 더블 룸이에요.|This is “double room”.
카드식 열쇠|kadeusik yeolsoe|key card|이것은 카드식 열쇠예요.|This is “key card”.
미니바|miniba|minibar|이것은 미니바예요.|This is “minibar”.
포터|poteo|porter|이것은 포터예요.|This is “porter”.
캠핑 자리|kaemping jari|pitch|이것은 캠핑 자리예요.|This is “pitch”.
캠핑용 멀티탭|kaempingyong meoltitaep|electricity hook-up|이것은 캠핑용 멀티탭이에요.|This is “electricity hook-up”.
# Camping (2/2)|More from this topic.|camping
프런트|peureonteu|reception|이것은 프런트예요.|This is “reception”.
호텔 직원|hotel jigwon|receptionist|이것은 호텔 직원이에요.|This is “receptionist”.
금고|geumgo|safe|이것은 금고예요.|This is “safe”.
싱글 룸|singgeul rum|single room|이것은 싱글 룸이에요.|This is “single room”.
트윈 룸|teuwin rum|twin room|이것은 트윈 룸이에요.|This is “twin room”.
화장실/샤워장|hwajangsil/syawojang|toilet/shower block
캠핑하다|kaempinghada|to camp
에어 매트|eeo maeteu|air bed|이것은 에어 매트예요.|This is “air bed”.
“방해하지 마시오” 표시|“banghaehaji masio” pyosi|“do not disturb” sign
텐트를 치다|tenteureul chida|to pitch a tent
텐트를 걷다|tenteureul geotda|to take down a tent
# Arts and crafts (1/5)|New topic: Arts and crafts.|arts and crafts
수공예|sugongye|handicrafts|이것은 수공예예요.|This is “handicrafts”.
예술가|yesulga|artist|이것은 예술가예요.|This is “artist”.
비전문가|bijeonmunga|amateur|이것은 비전문가예요.|This is “amateur”.
서예|seoye|calligraphy|이것은 서예예요.|This is “calligraphy”.
십자수|sipjasu|cross-stitch|이것은 십자수예요.|This is “cross-stitch”.
자수|jasu|embroidery|이것은 자수예요.|This is “embroidery”.
서예붓|seoyebut|calligraphy brush|이것은 서예붓이에요.|This is “calligraphy brush”.
캔버스|kaenbeoseu|canvas|이것은 캔버스예요.|This is “canvas”.
# Arts and crafts (2/5)|More from this topic.|arts and crafts
여성복 재봉사|yeoseongbok jaebongsa|/ dressmaker
그림을 그리다|geurimeul geurida|to paint
밑그림을 그리다|mitgeurimeul geurida|to sketch
장신구 세공|jangsingu segong|jewellery-making|이것은 장신구 세공이에요.|This is “jewellery-making”.
프라모델 조립|peuramodel jorip|model-making|이것은 프라모델 조립이에요.|This is “model-making”.
종이공예|jongigongye|papercrafts|이것은 종이공예예요.|This is “papercrafts”.
이젤|ijel|easel|이것은 이젤이에요.|This is “easel”.
잉크|ingkeu|ink|이것은 잉크예요.|This is “ink”.
# Arts and crafts (3/5)|More from this topic.|arts and crafts
바느질하다|baneujilhada|to sew
뜨개질하다|tteugaejilhada|to knit
창의적인|changuijeogin|to be creative
도예|doye|pottery|이것은 도예예요.|This is “pottery”.
수묵화|sumukwa|traditional ink painting|이것은 수묵화예요.|This is “traditional ink painting”.
목공예|mokgongye|woodwork|이것은 목공예예요.|This is “woodwork”.
유화 물감|yuhwa mulgam|oil paint|이것은 유화 물감이에요.|This is “oil paint”.
붓|but|paintbrush|이것은 붓이에요.|This is “paintbrush”.
# Arts and crafts (4/5)|More from this topic.|arts and crafts
팔레트|palleteu|palette|이것은 팔레트예요.|This is “palette”.
종이 자르기|jongi jareugi|paper-cutting|이것은 종이 자르기예요.|This is “paper-cutting”.
털실 뭉치|teolsil mungchi|ball of wool|이것은 털실 뭉치예요.|This is “ball of wool”.
단추|danchu|button|이것은 단추예요.|This is “button”.
천|cheon|fabric|이것은 천이에요.|This is “fabric”.
파스텔|paseutel|pastels|이것은 파스텔이에요.|This is “pastels”.
스케치북|seukechibuk|sketchpad|이것은 스케치북이에요.|This is “sketchpad”.
재단 가위|jaedan gawi|fabric scissors|이것은 재단 가위예요.|This is “fabric scissors”.
# Arts and crafts (5/5)|More from this topic.|arts and crafts
뜨개바늘|tteugaebaneul|knitting needles|이것은 뜨개바늘이에요.|This is “knitting needles”.
바늘과 실|baneulgwa sil|needle and thread|이것은 바늘과 실이에요.|This is “needle and thread”.
먹물|meongmul|traditional black ink|이것은 먹물이에요.|This is “traditional black ink”.
수채화 물감|suchaehwa mulgam|watercolours|이것은 수채화 물감이에요.|This is “watercolours”.
옷핀|otpin|safety pin|이것은 옷핀이에요.|This is “safety pin”.
재봉틀|jaebongteul|sewing machine|이것은 재봉틀이에요.|This is “sewing machine”.
줄자|julja|tape measure|이것은 줄자예요.|This is “tape measure”.
# Baseball (1/2)|New topic: Baseball.|baseball
축구장|chukgujang|football pitch|이것은 축구장이에요.|This is “football pitch”.
페널티 박스|peneolti bakseu|penalty box|이것은 페널티 박스예요.|This is “penalty box”.
센터 서클|senteo seokeul|centre circle|이것은 센터 서클이에요.|This is “centre circle”.
골|gol|goal|이것은 골이에요.|This is “goal”.
야구장|yagujang|baseball stadium|이것은 야구장이에요.|This is “baseball stadium”.
타자|taja|batter|이것은 타자예요.|This is “batter”.
포수|posu|catcher|이것은 포수예요.|This is “catcher”.
홈|hom|home plate|이것은 홈이에요.|This is “home plate”.
# Baseball (2/2)|More from this topic.|baseball
홈런|homneon|home run|이것은 홈런이에요.|This is “home run”.
회|hoe|inning|이것은 회예요.|This is “inning”.
마운드|maundeu|mound|이것은 마운드예요.|This is “mound”.
투수|tusu|pitcher|이것은 투수예요.|This is “pitcher”.
소프트볼|sopeuteubol|softball|이것은 소프트볼이에요.|This is “softball”.
야구공|yagugong|baseball|이것은 야구공이에요.|This is “baseball”.
배트|baeteu|baseball bat|이것은 배트예요.|This is “baseball bat”.
야구 경기|yagu gyeonggi|baseball game|이것은 야구 경기예요.|This is “baseball game”.
야구 글러브|yagu geulleobeu|baseball mitt|이것은 야구 글러브예요.|This is “baseball mitt”.
야구 선수|yagu seonsu|baseball player|이것은 야구 선수예요.|This is “baseball player”.
# Basketball (1/4)|New topic: Basketball.|basketball
레이업 슛|reieop syut|layup|이것은 레이업 슛이에요.|This is “layup”.
덩크 슛|deongkeu syut|slam dunk|이것은 덩크 슛이에요.|This is “slam dunk”.
자유투|jayutu|free throw|이것은 자유투예요.|This is “free throw”.
농구하다|nongguhada|to play basketball
잡다|japda|to catch
던지다|deonjida|to throw
드리블하다|deuribeulhada|to dribble
막다|makda|to block
# Basketball (2/4)|More from this topic.|basketball
수비수|subisu|defender|이것은 수비수예요.|This is “defender”.
공격수|gonggyeoksu|striker|이것은 공격수예요.|This is “striker”.
교체 선수|gyoche seonsu|substitute|이것은 교체 선수예요.|This is “substitute”.
경기 시작|gyeonggi sijak|kick-off|이것은 경기 시작이에요.|This is “kick-off”.
중간 휴식 시간|junggan hyusik sigan|half-time|이것은 중간 휴식 시간이에요.|This is “half-time”.
바스켓|baseuket|basket|이것은 바스켓이에요.|This is “basket”.
농구공|nonggugong|basketball|이것은 농구공이에요.|This is “basketball”.
농구 코트|nonggu koteu|basketball court|이것은 농구 코트예요.|This is “basketball court”.
# Basketball (3/4)|More from this topic.|basketball
경기 종료|gyeonggi jongnyo|full-time|이것은 경기 종료예요.|This is “full-time”.
연장전|yeonjangjeon|extra time|이것은 연장전이에요.|This is “extra time”.
추가 시간|chuga sigan|injury time|이것은 추가 시간이에요.|This is “injury time”.
프리 킥|peuri kik|free kick|이것은 프리 킥이에요.|This is “free kick”.
헤딩|heding|header|이것은 헤딩이에요.|This is “header”.
농구 시합|nonggu sihap|basketball game|이것은 농구 시합이에요.|This is “basketball game”.
농구 선수|nonggu seonsu|basketball player|이것은 농구 선수예요.|This is “basketball player”.
농구화|nongguhwa|basketball shoes|이것은 농구화예요.|This is “basketball shoes”.
# Basketball (4/4)|More from this topic.|basketball
선방|seonbang|save|이것은 선방이에요.|This is “save”.
반칙|banchik|foul|이것은 반칙이에요.|This is “foul”.
오프사이드|opeusaideu|offside|이것은 오프사이드예요.|This is “offside”.
페널티|peneolti|penalty|이것은 페널티예요.|This is “penalty”.
축구하다|chukguhada|to play football
차다|chada|to kick
태클하다|taekeulhada|to tackle
선수를 전담 마크하다|seonsureul jeondam makeuhada|to mark a player
공을 패스하다|gongeul paeseuhada|to pass the ball
# Racket sports (1/5)|New topic: Racket sports.|racket sports
에이스|eiseu|ace|이것은 에이스예요.|This is “ace”.
서브|seobeu|serve|이것은 서브예요.|This is “serve”.
백핸드|baekaendeu|backhand|이것은 백핸드예요.|This is “backhand”.
포핸드|pohaendeu|forehand|이것은 포핸드예요.|This is “forehand”.
축구공|chukgugong|football|이것은 축구공이에요.|This is “football”.
축구화|chukguhwa|football boots|이것은 축구화예요.|This is “football boots”.
축구 경기|chukgu gyeonggi|football match|이것은 축구 경기예요.|This is “football match”.
축구 경기장|chukgu gyeonggijang|football pitch|이것은 축구 경기장이에요.|This is “football pitch”.
# Racket sports (2/5)|More from this topic.|racket sports
폴트|polteu|/ fault
더블 폴트|deobeul polteu|double fault|이것은 더블 폴트예요.|This is “double fault”.
랠리|raelli|rally|이것은 랠리예요.|This is “rally”.
단식|dansik|singles|이것은 단식이에요.|This is “singles”.
축구 선수|chukgu seonsu|football player|이것은 축구 선수예요.|This is “football player”.
골기퍼|golgipeo|goalkeeper|이것은 골기퍼예요.|This is “goalkeeper”.
호루라기|horuragi|whistle|이것은 호루라기예요.|This is “whistle”.
옐로/레드 카드|yello/redeu kadeu|yellow/red card
# Racket sports (3/5)|More from this topic.|racket sports
복식|boksik|doubles|이것은 복식이에요.|This is “doubles”.
탑 시드 선수|tap sideu seonsu|top seed|이것은 탑 시드 선수예요.|This is “top seed”.
테니스를 치다|teniseureul chida|to play tennis
배드민턴을 치다|baedeuminteoneul chida|to play badminton
스쿼시를 치다|seukwosireul chida|to play squash
치다|chida|to hit
배드민턴|baedeuminteon|badminton|이것은 배드민턴이에요.|This is “badminton”.
볼 보이/걸|bol boi/geol|ball boy/girl
# Racket sports (4/5)|More from this topic.|racket sports
선심판|seonsimpan|line judge|이것은 선심판이에요.|This is “line judge”.
테니스|teniseu|tennis|이것은 테니스예요.|This is “tennis”.
스쿼시|seukwosi|squash|이것은 스쿼시예요.|This is “squash”.
서브하다|seobeuhada|to serve
배드민턴 채|baedeuminteon chae|badminton racket|이것은 배드민턴 채예요.|This is “badminton racket”.
테니스 공|teniseu gong|tennis ball|이것은 테니스 공이에요.|This is “tennis ball”.
테니스장|teniseujang|tennis court|이것은 테니스장이에요.|This is “tennis court”.
테니스 선수|teniseu seonsu|tennis player|이것은 테니스 선수예요.|This is “tennis player”.
# Racket sports (5/5)|More from this topic.|racket sports
스쿼시 공|seukwosi gong|squash ball|이것은 스쿼시 공이에요.|This is “squash ball”.
셔틀콕|syeoteulkok|shuttlecock|이것은 셔틀콕이에요.|This is “shuttlecock”.
테니스 채|teniseu chae|tennis racket|이것은 테니스 채예요.|This is “tennis racket”.
심판석|simpanseok|umpire’s chair|이것은 심판석이에요.|This is “umpire’s chair”.
스쿼시 채|seukwosi chae|squash racket|이것은 스쿼시 채예요.|This is “squash racket”.
골을 넣다|goreul neota|to score a goal
상대가 서브인 판에서 득점하다|sangdaega seobeuin paneseo deukjeomhada|to break his/her serve
# Water sports (1/3)|New topic: Water sports.|water sports
평영|pyeongyeong|breaststroke|이것은 평영이에요.|This is “breaststroke”.
배영|baeyeong|backstroke|이것은 배영이에요.|This is “backstroke”.
자유형|jayuhyeong|front crawl|이것은 자유형이에요.|This is “front crawl”.
접영|jeobyeong|butterfly|이것은 접영이에요.|This is “butterfly”.
레인|rein|lane|이것은 레인이에요.|This is “lane”.
세로 길이|sero giri|length|이것은 세로 길이예요.|This is “length”.
팔 튜브|pal tyubeu|armbands|이것은 팔 튜브예요.|This is “armbands”.
다이빙대|daibingdae|diving board|이것은 다이빙대예요.|This is “diving board”.
# Water sports (2/3)|More from this topic.|water sports
물안경|murangyeong|goggles|이것은 물안경이에요.|This is “goggles”.
수영 강습|suyeong gangseup|swimming lesson|이것은 수영 강습이에요.|This is “swimming lesson”.
수영|suyeong|swimming|이것은 수영이에요.|This is “swimming”.
다이빙|daibing|diving|이것은 다이빙이에요.|This is “diving”.
다이빙 선수|daibing seonsu|diver|이것은 다이빙 선수예요.|This is “diver”.
낚시|naksi|angling|이것은 낚시예요.|This is “angling”.
낚시꾼|naksikkun|angler|이것은 낚시꾼이에요.|This is “angler”.
수영 선수|suyeong seonsu|swimmer|이것은 수영 선수예요.|This is “swimmer”.
# Water sports (3/3)|More from this topic.|water sports
수영모|suyeongmo|swimming cap|이것은 수영모예요.|This is “swimming cap”.
수영장|suyeongjang|swimming pool|이것은 수영장이에요.|This is “swimming pool”.
서핑하는 사람|seopinghaneun saram|surfer|이것은 서핑하는 사람이에요.|This is “surfer”.
다이빙하다|daibinghada|to dive
노를 젓다|noreul jeotda|to paddle/row
낚시하다|naksihada|to fish
수구|sugu|water polo|이것은 수구예요.|This is “water polo”.
보디보딩|bodiboding|bodyboarding|이것은 보디보딩이에요.|This is “bodyboarding”.
카누 타기|kanu tagi|canoeing|이것은 카누 타기예요.|This is “canoeing”.
제트 스키|jeteu seuki|jet ski|이것은 제트 스키예요.|This is “jet ski”.
카약 타기|kayak tagi|kayaking|이것은 카약 타기예요.|This is “kayaking”.
# Winter sports (1/6)|New topic: Winter sports.|winter sports
스키 타기|seuki tagi|skiing|이것은 스키 타기예요.|This is “skiing”.
스노보드 타기|seunobodeu tagi|snowboarding|이것은 스노보드 타기예요.|This is “snowboarding”.
스키 타는 사람|seuki taneun saram|skier|이것은 스키 타는 사람이에요.|This is “skier”.
노|no|paddle|이것은 노예요.|This is “paddle”.
패들보드 타기|paedeulbodeu tagi|paddleboarding|이것은 패들보드 타기예요.|This is “paddleboarding”.
래프팅|raepeuting|rafting|이것은 래프팅이에요.|This is “rafting”.
스쿠버 다이빙|seukubeo daibing|scuba diving|이것은 스쿠버 다이빙이에요.|This is “scuba diving”.
스노클링|seunokeulling|snorkelling|이것은 스노클링이에요.|This is “snorkelling”.
# Winter sports (2/6)|More from this topic.|winter sports
스키장|seukijang|/ ski resort
스키 강사|seuki gangsa|ski instructor|이것은 스키 강사예요.|This is “ski instructor”.
리프트|ripeuteu|ski lift|이것은 리프트예요.|This is “ski lift”.
서프보드|seopeubodeu|surfboard|이것은 서프보드예요.|This is “surfboard”.
서핑|seoping|surfing|이것은 서핑이에요.|This is “surfing”.
수상 스키 타기|susang seuki tagi|waterskiing|이것은 수상 스키 타기예요.|This is “waterskiing”.
웨트슈트|weteusyuteu|wetsuit|이것은 웨트슈트예요.|This is “wetsuit”.
윈드서핑|windeuseoping|windsurfing|이것은 윈드서핑이에요.|This is “windsurfing”.
# Winter sports (3/6)|More from this topic.|winter sports
아이스 하키|aiseu haki|ice hockey|이것은 아이스 하키예요.|This is “ice hockey”.
산악 구조대|sanak gujodae|mountain rescue service|이것은 산악 구조대예요.|This is “mountain rescue service”.
구급상자|gugeupsangja|first-aid kit|이것은 구급상자예요.|This is “first-aid kit”.
눈|nun|snow|이것은 눈이에요.|This is “snow”.
가루눈|garunun|powder|이것은 가루눈이에요.|This is “powder”.
아이젠|aijen|crampons|이것은 아이젠이에요.|This is “crampons”.
얼음 도끼|eoreum dokki|ice axe|이것은 얼음 도끼예요.|This is “ice axe”.
활강코스|hwalgangkoseu|piste|이것은 활강코스예요.|This is “piste”.
# Winter sports (4/6)|More from this topic.|winter sports
스키바지|seukibaji|salopettes|이것은 스키바지예요.|This is “salopettes”.
스키화|seukihwa|ski boots|이것은 스키화예요.|This is “ski boots”.
스키 장갑|seuki janggap|ski gloves|이것은 스키 장갑이에요.|This is “ski gloves”.
눈사태|nunsatae|avalanche|이것은 눈사태예요.|This is “avalanche”.
(활강코스 밖에서) 스키 타다|(hwalgangkoseu bakkeseo) seuki tada|to ski (off-piste)
스노보드 타다|seunobodeu tada|to snowboard
스케이트|seukeiteu|ice skates|이것은 스케이트예요.|This is “ice skates”.
스케이트 타기|seukeiteu tagi|ice skating|이것은 스케이트 타기예요.|This is “ice skating”.
# Winter sports (5/6)|More from this topic.|winter sports
스키 고글|seuki gogeul|ski goggles|이것은 스키 고글이에요.|This is “ski goggles”.
스키 헬멧|seuki helmet|ski helmet|이것은 스키 헬멧이에요.|This is “ski helmet”.
스키 재킷|seuki jaekit|ski jacket|이것은 스키 재킷이에요.|This is “ski jacket”.
스키폴|seukipol|ski poles|이것은 스키폴이에요.|This is “ski poles”.
썰매 타러 가다|sseolmae tareo gada|to go sledging
줄|jul|rope|이것은 줄이에요.|This is “rope”.
썰매|sseolmae|sledge|이것은 썰매예요.|This is “sledge”.
스키|seuki|skis|이것은 스키예요.|This is “skis”.
# Winter sports (6/6)|More from this topic.|winter sports
원피스 스키복|wonpiseu seukibok|ski suit|이것은 원피스 스키복이에요.|This is “ski suit”.
스노보드|seunobodeu|snowboard|이것은 스노보드예요.|This is “snowboard”.
스노보드 화|seunobodeu hwa|snowboarding boots|이것은 스노보드 화예요.|This is “snowboarding boots”.
등산 가다|deungsan gada|to go mountain climbing
# Combat sports (1/3)|New topic: Combat sports.|combat sports
무술|musul|martial arts|이것은 무술이에요.|This is “martial arts”.
무술 도장|musul dojang|martial arts academy|이것은 무술 도장이에요.|This is “martial arts academy”.
대결|daegyeol|fight|이것은 대결이에요.|This is “fight”.
권투 선수|gwontu seonsu|boxer|이것은 권투 선수예요.|This is “boxer”.
격투 선수|gyeoktu seonsu|fighter|이것은 격투 선수예요.|This is “fighter”.
씨름|ssireum|Korean wrestling|이것은 씨름이에요.|This is “Korean wrestling”.
권투 글러브|gwontu geulleobeu|boxing gloves|이것은 권투 글러브예요.|This is “boxing gloves”.
합기도|hapgido|aikido|이것은 합기도예요.|This is “aikido”.
# Combat sports (2/3)|More from this topic.|combat sports
유도|yudo|judo|이것은 유도예요.|This is “judo”.
상대 선수|sangdae seonsu|/ opponent
레슬링|reseulling|wrestling|이것은 레슬링이에요.|This is “wrestling”.
펜싱|pensing|fencing|이것은 펜싱이에요.|This is “fencing”.
헤드기어|hedeugieo|headguard|이것은 헤드기어예요.|This is “headguard”.
마우스피스|mauseupiseu|mouthguard|이것은 마우스피스예요.|This is “mouthguard”.
권투 링|gwontu ring|boxing ring|이것은 권투 링이에요.|This is “boxing ring”.
주짓수|jujitsu|jujitsu|이것은 주짓수예요.|This is “jujitsu”.
# Combat sports (3/3)|More from this topic.|combat sports
검도|geomdo|kendo|이것은 검도예요.|This is “kendo”.
권투를 하다|gwontureul hada|to box
레슬링을 하다|reseullingeul hada|to wrestle
스파링하다|seuparinghada|to spar
케이오 당하다|keio danghada|to knock out
샌드백|saendeubaek|punchbag|이것은 샌드백이에요.|This is “punchbag”.
킥복싱|kikboksing|kickboxing|이것은 킥복싱이에요.|This is “kickboxing”.
태권도|taegwondo|taekwondo|이것은 태권도예요.|This is “taekwondo”.
# Athletics (1/4)|New topic: Athletics.|athletics
주자|juja|runner|이것은 주자예요.|This is “runner”.
달리기 경주|dalligi gyeongju|race|이것은 달리기 경주예요.|This is “race”.
마라톤|maraton|marathon|이것은 마라톤이에요.|This is “marathon”.
하프마라톤|hapeumaraton|half marathon|이것은 하프마라톤이에요.|This is “half marathon”.
단거리 경주|dangeori gyeongju|sprint|이것은 단거리 경주예요.|This is “sprint”.
계주|gyeju|relay|이것은 계주예요.|This is “relay”.
출발선/결승선|chulbalseon/ gyeolseungseon|start/finish line
예선|yeseon|heat|이것은 예선이에요.|This is “heat”.
# Athletics (2/4)|More from this topic.|athletics
결승전|gyeolseungjeon|final|이것은 결승전이에요.|This is “final”.
트리플 점프|teuripeul jeompeu|triple jump|이것은 트리플 점프예요.|This is “triple jump”.
칠종 경기|chiljong gyeonggi|heptathlon|이것은 칠종 경기예요.|This is “heptathlon”.
십종 경기|sipjong gyeonggi|decathlon|이것은 십종 경기예요.|This is “decathlon”.
육상 스포츠를 하다|yuksang seupocheureul hada|to do athletics
달리다|dallida|to run
경주하다|gyeongjuhada|to race
뛰어오르다|ttwieooreuda|to jump
# Athletics (3/4)|More from this topic.|athletics
육상 선수|yuksang seonsu|athlete|이것은 육상 선수예요.|This is “athlete”.
원반던지기|wonbandeonjigi|discus|이것은 원반던지기예요.|This is “discus”.
높이뛰기|nopittwigi|high jump|이것은 높이뛰기예요.|This is “high jump”.
장애물 달리기|jangaemul dalligi|hurdles|이것은 장애물 달리기예요.|This is “hurdles”.
투창|tuchang|javelin|이것은 투창이에요.|This is “javelin”.
멀리뛰기|meollittwigi|long jump|이것은 멀리뛰기예요.|This is “long jump”.
장대높이뛰기|jangdaenopittwigi|pole vault|이것은 장대높이뛰기예요.|This is “pole vault”.
경주용 트랙|gyeongjuyong teuraek|running track|이것은 경주용 트랙이에요.|This is “running track”.
# Athletics (4/4)|More from this topic.|athletics
투포환|tupohwan|shot put|이것은 투포환이에요.|This is “shot put”.
스파이크 슈즈|seupaikeu syujeu|spikes|이것은 스파이크 슈즈예요.|This is “spikes”.
스타팅 블록|seutating beullok|starting block|이것은 스타팅 블록이에요.|This is “starting block”.
스톱워치|seutobwochi|stopwatch|이것은 스톱워치예요.|This is “stopwatch”.
# Cycling|New topic: Cycling.|cycling
자전거복|jajeongeobok|cycling jersey|이것은 자전거복이에요.|This is “cycling jersey”.
자전거 반바지|jajeongeo banbaji|cycling shorts|이것은 자전거 반바지예요.|This is “cycling shorts”.
도로/트랙 종목|doro/teuraek jongmok|road/track race
타임 트라이얼|taim teuraieol|time trial|이것은 타임 트라이얼이에요.|This is “time trial”.
구간|gugan|stage|이것은 구간이에요.|This is “stage”.
페달을 밟다|pedareul bapda|to pedal
충돌하다|chungdolhada|to crash
비엠엑스|biemekseu|BMX|이것은 비엠엑스예요.|This is “BMX”.
경륜장|gyeongnyunjang|velodrome|이것은 경륜장이에요.|This is “velodrome”.
물통|multong|water bottle|이것은 물통이에요.|This is “water bottle”.
# Golf (1/2)|New topic: Golf.|golf
미니 골프|mini golpeu|minigolf|이것은 미니 골프예요.|This is “minigolf”.
골프장|golpeujang|golf course|이것은 골프장이에요.|This is “golf course”.
클럽하우스|keulleopauseu|clubhouse|이것은 클럽하우스예요.|This is “clubhouse”.
캐디|kaedi|caddie|이것은 캐디예요.|This is “caddie”.
그린|geurin|green|이것은 그린이에요.|This is “green”.
벙커|beongkeo|bunker|이것은 벙커예요.|This is “bunker”.
홀|hol|hole|이것은 홀이에요.|This is “hole”.
핸디캡|haendikaep|handicap|이것은 핸디캡이에요.|This is “handicap”.
# Golf (2/2)|More from this topic.|golf
홀인원|horinwon|hole-in-one|이것은 홀인원이에요.|This is “hole-in-one”.
오버/언더 파|obeo/eondeo pa|over/under par
골프를 치다|golpeureul chida|to play golf
티샷을 치다|tisyaseul chida|to tee off
# Other sports (1/2)|New topic: Other sports.|other sports
양궁|yanggung|archery|이것은 양궁이에요.|This is “archery”.
암벽 등반|ambyeok deungban|climbing|이것은 암벽 등반이에요.|This is “climbing”.
승마|seungma|equestrian|이것은 승마예요.|This is “equestrian”.
골프 가방|golpeu gabang|golf bag|이것은 골프 가방이에요.|This is “golf bag”.
골프 공|golpeu gong|golf ball|이것은 골프 공이에요.|This is “golf ball”.
골프 카트|golpeu kateu|golf buggy|이것은 골프 카트예요.|This is “golf buggy”.
체조|chejo|gymnastics|이것은 체조예요.|This is “gymnastics”.
핸드볼|haendeubol|handball|이것은 핸드볼이에요.|This is “handball”.
# Other sports (2/2)|More from this topic.|other sports
하키|haki|hockey|이것은 하키예요.|This is “hockey”.
사격|sagyeok|shooting|이것은 사격이에요.|This is “shooting”.
골프 채|golpeu chae|golf club|이것은 골프 채예요.|This is “golf club”.
골프 선수|golpeu seonsu|golfer|이것은 골프 선수예요.|This is “golfer”.
티|ti|tee|이것은 티예요.|This is “tee”.
스케이트보드 타기|seukeiteubodeu tagi|skateboarding|이것은 스케이트보드 타기예요.|This is “skateboarding”.
스누커|seunukeo|snooker|이것은 스누커예요.|This is “snooker”.
탁구|takgu|table tennis|이것은 탁구예요.|This is “table tennis”.
배구|baegu|volleyball|이것은 배구예요.|This is “volleyball”.
# The dentist’s surgery (1/2)|New topic: The dentist’s surgery.|the dentist’s surgery
어금니|eogeumni|molar|이것은 어금니예요.|This is “molar”.
앞니|amni|incisor|이것은 앞니예요.|This is “incisor”.
송곳니|songgonni|canine|이것은 송곳니예요.|This is “canine”.
사랑니|sarangni|wisdom teeth|이것은 사랑니예요.|This is “wisdom teeth”.
충전물|chungjeonmul|filling|이것은 충전물이에요.|This is “filling”.
크라운|keuraun|crown|이것은 크라운이에요.|This is “crown”.
신경치료|singyeongchiryo|root canal treatment|이것은 신경치료예요.|This is “root canal treatment”.
치통|chitong|toothache|이것은 치통이에요.|This is “toothache”.
# The dentist’s surgery (2/2)|More from this topic.|the dentist’s surgery
염증|yeomjeung|abscess|이것은 염증이에요.|This is “abscess”.
발치|balchi|extraction|이것은 발치예요.|This is “extraction”.
치실질을 하다|chisiljireul hada|to floss
치아 교정기|chia gyojeonggi|braces|이것은 치아 교정기예요.|This is “braces”.
치실|chisil|dental floss|이것은 치실이에요.|This is “dental floss”.
치과 간호사|chigwa ganhosa|dental nurse|이것은 치과 간호사예요.|This is “dental nurse”.
치과 의자|chigwa uija|dentist’s chair|이것은 치과 의자예요.|This is “dentist’s chair”.
치과 천공기|chigwa cheongonggi|dentist’s drill|이것은 치과 천공기예요.|This is “dentist’s drill”.
틀니|teulli|dentures|이것은 틀니예요.|This is “dentures”.
잇몸|inmom|gums|이것은 잇몸이에요.|This is “gums”.
치아|chia|teeth|이것은 치아예요.|This is “teeth”.
# The optician’s (1/3)|New topic: The optician’s.|the optician’s
안과 의사|angwa uisa|ophthalmologist|이것은 안과 의사예요.|This is “ophthalmologist”.
돋보기 안경|dotbogi angyeong|reading glasses|이것은 돋보기 안경이에요.|This is “reading glasses”.
이중 초점 안경|ijung chojeom angyeong|bifocals|이것은 이중 초점 안경이에요.|This is “bifocals”.
렌즈|renjeu|lens|이것은 렌즈예요.|This is “lens”.
결막염|gyeolmangnyeom|conjunctivitis|이것은 결막염이에요.|This is “conjunctivitis”.
다래끼|daraekki|stye|이것은 다래끼예요.|This is “stye”.
시력 저하|siryeok jeoha|blurred vision|이것은 시력 저하예요.|This is “blurred vision”.
백내장|baengnaejang|cataracts|이것은 백내장이에요.|This is “cataracts”.
# The optician’s (2/3)|More from this topic.|the optician’s
근시|geunsi|short-sighted|이것은 근시예요.|This is “short-sighted”.
원시|wonsi|long-sighted|이것은 원시예요.|This is “long-sighted”.
시각 장애|sigak jangae|visually impaired|이것은 시각 장애예요.|This is “visually impaired”.
맹인|maengin|blind|이것은 맹인이에요.|This is “blind”.
색맹|saengmaeng|colour-blind|이것은 색맹이에요.|This is “colour-blind”.
안경을 쓰다|angyeongeul sseuda|to wear glasses
렌즈를 끼다|renjeureul kkida|to use contacts
콘택트 렌즈 보관 용기|kontaekteu renjeu bogwan yonggi|contact lens case|이것은 콘택트 렌즈 보관 용기예요.|This is “contact lens case”.
# The optician’s (3/3)|More from this topic.|the optician’s
콘택트 렌즈|kontaekteu renjeu|contact lenses|이것은 콘택트 렌즈예요.|This is “contact lenses”.
시력 검사표|siryeok geomsapyo|eye chart|이것은 시력 검사표예요.|This is “eye chart”.
점안액|jeomanaek|eye drops|이것은 점안액이에요.|This is “eye drops”.
시력 검사|siryeok geomsa|eye test|이것은 시력 검사예요.|This is “eye test”.
안경테|angyeongte|frames|이것은 안경테예요.|This is “frames”.
안경|angyeong|glasses|이것은 안경이에요.|This is “glasses”.
안경집|angyeongjip|glasses case|이것은 안경집이에요.|This is “glasses case”.
# Pregnancy (1/3)|New topic: Pregnancy.|pregnancy
임신부|imsinbu|pregnant woman|이것은 임신부예요.|This is “pregnant woman”.
태아|taea|foetus|이것은 태아예요.|This is “foetus”.
자궁|jagung|uterus|이것은 자궁이에요.|This is “uterus”.
기침하다|gichimhada|to cough
재채기하다|jaechaegihada|to sneeze
구토하다|gutohada|to vomit
기절하다|gijeolhada|to faint
기침|gichim|coughing|이것은 기침이에요.|This is “coughing”.
# Pregnancy (2/3)|More from this topic.|pregnancy
자궁 경관|jagung gyeonggwan|cervix|이것은 자궁 경관이에요.|This is “cervix”.
분만|bunman|labour|이것은 분만이에요.|This is “labour”.
경막외 주사|gyeongmagoe jusa|epidural|이것은 경막외 주사예요.|This is “epidural”.
열|yeol|fever|이것은 열이에요.|This is “fever”.
구역질|guyeokjil|nausea|이것은 구역질이에요.|This is “nausea”.
발진|baljin|rash|이것은 발진이에요.|This is “rash”.
콧물|konmul|runny nose|이것은 콧물이에요.|This is “runny nose”.
재채기|jaechaegi|sneezing|이것은 재채기예요.|This is “sneezing”.
# Pregnancy (3/3)|More from this topic.|pregnancy
제왕 절개 수술|jewang jeolgae susul|Caesarean section|이것은 제왕 절개 수술이에요.|This is “Caesarean section”.
출산|chulsan|delivery|이것은 출산이에요.|This is “delivery”.
신생아|sinsaenga|newborn|이것은 신생아예요.|This is “newborn”.
유산|yusan|miscarriage|이것은 유산이에요.|This is “miscarriage”.
사산아|sasana|stillborn|이것은 사산아예요.|This is “stillborn”.
예정일|yejeongil|due date|이것은 예정일이에요.|This is “due date”.
입덧|ipdeot|morning sickness|이것은 입덧이에요.|This is “morning sickness”.
임신하다|imsinhada|to fall pregnant
# Alternative therapies (1/3)|New topic: Alternative therapies.|alternative therapies
치료사|chiryosa|therapist|이것은 치료사예요.|This is “therapist”.
안마사|anmasa|masseur/masseuse
척추 지압사|cheokchu jiapsa|chiropractor|이것은 척추 지압사예요.|This is “chiropractor”.
출산하다|chulsanhada|to give birth
유산하다|yusanhada|to miscarry
모유를 먹이다|moyureul meogida|to breast-feed
인큐베이터|inkyubeiteo|incubator|이것은 인큐베이터예요.|This is “incubator”.
침술사|chimsulsa|acupuncturist|이것은 침술사예요.|This is “acupuncturist”.
# Alternative therapies (2/3)|More from this topic.|alternative therapies
반사 요법사|bansa yobeopsa|reflexologist|이것은 반사 요법사예요.|This is “reflexologist”.
한의학|hanuihak|Korean medicine|이것은 한의학이에요.|This is “Korean medicine”.
분만실|bunmansil|labour suite|이것은 분만실이에요.|This is “labour suite”.
조산사|josansa|midwife|이것은 조산사예요.|This is “midwife”.
임신 테스트|imsin teseuteu|pregnancy test|이것은 임신 테스트예요.|This is “pregnancy test”.
초음파 검사자|choeumpa geomsaja|sonographer|이것은 초음파 검사자예요.|This is “sonographer”.
초음파|choeumpa|ultrasound|이것은 초음파예요.|This is “ultrasound”.
한의원|hanuiwon|Korean medicine clinic|이것은 한의원이에요.|This is “Korean medicine clinic”.
# Alternative therapies (3/3)|More from this topic.|alternative therapies
긴장을 풀다|ginjangeul pulda|to relax
안마하다|anmahada|to massage
명상하다|myeongsanghada|to meditate
침술|chimsul|acupuncture|이것은 침술이에요.|This is “acupuncture”.
척추 지압법|cheokchu jiapbeop|chiropractic|이것은 척추 지압법이에요.|This is “chiropractic”.
부항 요법|buhang yobeop|cupping therapy|이것은 부항 요법이에요.|This is “cupping therapy”.
분만 중이다|bunman jungida|to be in labour
한의사|hanuisa|doctor of Korean medicine
# The vet (1/3)|New topic: The vet.|the vet
동물병원|dongmulbyeongwon|veterinary clinic|이것은 동물병원이에요.|This is “veterinary clinic”.
애완동물|aewandongmul|pet|이것은 애완동물이에요.|This is “pet”.
벼룩|byeoruk|flea|이것은 벼룩이에요.|This is “flea”.
에센셜 오일|esensyeol oil|essential oil|이것은 에센셜 오일이에요.|This is “essential oil”.
한약|hanyak|herbal medicine|이것은 한약이에요.|This is “herbal medicine”.
최면 요법|choemyeon yobeop|hypnotherapy|이것은 최면 요법이에요.|This is “hypnotherapy”.
안마|anma|massage|이것은 안마예요.|This is “massage”.
명상|myeongsang|meditation|이것은 명상이에요.|This is “meditation”.
# The vet (2/3)|More from this topic.|the vet
진드기|jindeugi|tick|이것은 진드기예요.|This is “tick”.
광견병 백신|gwanggyeonbyeong baeksin|rabies vaccination|이것은 광견병 백신이에요.|This is “rabies vaccination”.
동물여권|dongmuryeogwon|pet passport|이것은 동물여권이에요.|This is “pet passport”.
뜸 요법|tteum yobeop|moxibustion|이것은 뜸 요법이에요.|This is “moxibustion”.
정골 요법|jeonggol yobeop|osteopathy|이것은 정골 요법이에요.|This is “osteopathy”.
반사 요법|bansa yobeop|reflexology|이것은 반사 요법이에요.|This is “reflexology”.
해수 요법|haesu yobeop|thalassotherapy|이것은 해수 요법이에요.|This is “thalassotherapy”.
격리|gyeongni|quarantine|이것은 격리예요.|This is “quarantine”.
# The vet (3/3)|More from this topic.|the vet
마이크로칩|maikeurochip|microchip|이것은 마이크로칩이에요.|This is “microchip”.
백신 접종을 하다|baeksin jeopjongeul hada|to vaccinate
기생충을 없애다|gisaengchungeul eopsaeda|to worm
중성화하다|jungseonghwahada|to spay/neuter
안락사하다|allaksahada|to put down
애완동물 목걸이|aewandongmul mokgeori|collar|이것은 애완동물 목걸이예요.|This is “collar”.
애완동물 넥카라|aewandongmul nekkara|E-collar|이것은 애완동물 넥카라예요.|This is “E-collar”.
리드줄|rideujul|lead|이것은 리드줄이에요.|This is “lead”.
입마개|immagae|muzzle|이것은 입마개예요.|This is “muzzle”.
이동장|idongjang|pet carrier|이것은 이동장이에요.|This is “pet carrier”.
# Mammals (1/3)|New topic: Mammals.|mammals
앵무새|aengmusae|parrot|이것은 앵무새예요.|This is “parrot”.
부리|buri|beak|이것은 부리예요.|This is “beak”.
꼬리|kkori|tail|이것은 꼬리예요.|This is “tail”.
오소리|osori|badger|이것은 오소리예요.|This is “badger”.
박쥐|bagjwi|bat|이것은 박쥐예요.|This is “bat”.
멧돼지|metdwaeji|boar|이것은 멧돼지예요.|This is “boar”.
사슴|saseum|deer|이것은 사슴이에요.|This is “deer”.
곰|gom|bear|이것은 곰이에요.|This is “bear”.
# Mammals (2/3)|More from this topic.|mammals
낙타|nakta|camel|이것은 낙타예요.|This is “camel”.
애완동물 식기|aewandongmul sikgi|pet bowl|이것은 애완동물 식기예요.|This is “pet bowl”.
애완동물 사료|aewandongmul saryo|pet food|이것은 애완동물 사료예요.|This is “pet food”.
여우|yeou|fox|이것은 여우예요.|This is “fox”.
산토끼|santokki|hare|이것은 산토끼예요.|This is “hare”.
고슴도치|goseumdochi|hedgehog|이것은 고슴도치예요.|This is “hedgehog”.
두더지|dudeoji|mole|이것은 두더지예요.|This is “mole”.
침팬지|chimpaenji|chimpanzee|이것은 침팬지예요.|This is “chimpanzee”.
# Mammals (3/3)|More from this topic.|mammals
코끼리|kokkiri|elephant|이것은 코끼리예요.|This is “elephant”.
외양간|oeyanggan|stable|이것은 외양간이에요.|This is “stable”.
여물통|yeomultong|trough|이것은 여물통이에요.|This is “trough”.
생쥐|saengjwi|mouse|이것은 생쥐예요.|This is “mouse”.
수달|sudal|otter|이것은 수달이에요.|This is “otter”.
다람쥐|daramjwi|squirrel|이것은 다람쥐예요.|This is “squirrel”.
늑대|neukdae|wolf|이것은 늑대예요.|This is “wolf”.
대왕판다|daewangpanda|giant panda
기린|girin|giraffe|이것은 기린이에요.|This is “giraffe”.
하마|hama|hippopotamus|이것은 하마예요.|This is “hippopotamus”.
캥거루|kaenggeoru|kangaroo|이것은 캥거루예요.|This is “kangaroo”.
# Birds (1/3)|New topic: Birds.|birds
찌르레기|jjireuregi|blackbird|이것은 찌르레기예요.|This is “blackbird”.
말똥가리|malttonggari|buzzard|이것은 말똥가리예요.|This is “buzzard”.
두루미|durumi|crane|이것은 두루미예요.|This is “crane”.
까마귀|kkamagwi|crow|이것은 까마귀예요.|This is “crow”.
흰 비둘기|huin bidulgi|dove|이것은 흰 비둘기예요.|This is “dove”.
수리|suri|eagle|이것은 수리예요.|This is “eagle”.
콩새|kongsae|finch|이것은 콩새예요.|This is “finch”.
사자|saja|lion|이것은 사자예요.|This is “lion”.
# Birds (2/3)|More from this topic.|birds
원숭이|wonsungi|monkey|이것은 원숭이예요.|This is “monkey”.
홍학|honghak|flamingo|이것은 홍학이에요.|This is “flamingo”.
갈매기|galmaegi|gull|이것은 갈매기예요.|This is “gull”.
왜가리|waegari|heron|이것은 왜가리예요.|This is “heron”.
물총새|mulchongsae|kingfisher|이것은 물총새예요.|This is “kingfisher”.
종달새|jongdalsae|lark|이것은 종달새예요.|This is “lark”.
까치|kkachi|magpie|이것은 까치예요.|This is “magpie”.
타조|tajo|ostrich|이것은 타조예요.|This is “ostrich”.
# Birds (3/3)|More from this topic.|birds
코뿔소|koppulso|rhinoceros|이것은 코뿔소예요.|This is “rhinoceros”.
호랑이|horangi|tiger|이것은 호랑이예요.|This is “tiger”.
부엉이|bueongi|owl|이것은 부엉이예요.|This is “owl”.
공작새|gongjaksae|peacock|이것은 공작새예요.|This is “peacock”.
사다새|sadasae|pelican|이것은 사다새예요.|This is “pelican”.
펭귄|penggwin|penguin|이것은 펭귄이에요.|This is “penguin”.
비둘기|bidulgi|pigeon|이것은 비둘기예요.|This is “pigeon”.
참새|chamsae|sparrow|이것은 참새예요.|This is “sparrow”.
황새|hwangsae|stork|이것은 황새예요.|This is “stork”.
백조|baekjo|swan|이것은 백조예요.|This is “swan”.
# Amphibians and reptiles (1/2)|New topic: Amphibians and reptiles.|amphibians and reptiles
올챙이|olchaengi|tadpole|이것은 올챙이예요.|This is “tadpole”.
개구리알|gaegurial|frogspawn|이것은 개구리알이에요.|This is “frogspawn”.
쉬익하는 소리를 내다|swiikaneun sorireul naeda|to hiss
지빠귀|jippagwi|thrush|이것은 지빠귀예요.|This is “thrush”.
개골개골 울다|gaegolgaegol ulda|to croak
악어|ageo|alligator|이것은 악어예요.|This is “alligator”.
개구리|gaeguri|frog|이것은 개구리예요.|This is “frog”.
도마뱀붙이|domabaembuchi|gecko|이것은 도마뱀붙이예요.|This is “gecko”.
# Amphibians and reptiles (2/2)|More from this topic.|amphibians and reptiles
도마뱀|domabaem|lizard|이것은 도마뱀이에요.|This is “lizard”.
독수리|doksuri|vulture|이것은 독수리예요.|This is “vulture”.
도롱뇽|dorongnyong|newt|이것은 도롱뇽이에요.|This is “newt”.
뱀|baem|snake|이것은 뱀이에요.|This is “snake”.
두꺼비|dukkeobi|toad|이것은 두꺼비예요.|This is “toad”.
거북|geobuk|tortoise|이것은 거북이에요.|This is “tortoise”.
바다거북|badageobuk|turtle|이것은 바다거북이에요.|This is “turtle”.
# Marine creatures|New topic: Marine creatures.|marine creatures
산호|sanho|coral|이것은 산호예요.|This is “coral”.
돌고래|dolgorae|dolphin|이것은 돌고래예요.|This is “dolphin”.
해파리|haepari|jellyfish|이것은 해파리예요.|This is “jellyfish”.
범고래|beomgorae|killer whale|이것은 범고래예요.|This is “killer whale”.
바다표범|badapyobeom|seal|이것은 바다표범이에요.|This is “seal”.
상어|sangeo|shark|이것은 상어예요.|This is “shark”.
불가사리|bulgasari|starfish|이것은 불가사리예요.|This is “starfish”.
고래|gorae|whale|이것은 고래예요.|This is “whale”.
# Minibeasts (1/2)|New topic: Minibeasts.|minibeasts
군집|gunjip|colony|이것은 군집이에요.|This is “colony”.
거미집|geomijip|cobweb|이것은 거미집이에요.|This is “cobweb”.
곤충 교상|gonchung gyosang|insect bite|이것은 곤충 교상이에요.|This is “insect bite”.
윙윙 거리다|wingwing georida|to buzz
쏘다|ssoda|to sting
개미|gaemi|ant|이것은 개미예요.|This is “ant”.
벌|beol|bee|이것은 벌이에요.|This is “bee”.
딱정벌레|ttakjeongbeolle|beetle|이것은 딱정벌레예요.|This is “beetle”.
# Minibeasts (2/2)|More from this topic.|minibeasts
나비|nabi|butterfly|이것은 나비예요.|This is “butterfly”.
애벌레|aebeolle|caterpillar|이것은 애벌레예요.|This is “caterpillar”.
지네|jine|centipede|이것은 지네예요.|This is “centipede”.
바퀴벌레|bakwibeolle|cockroach|이것은 바퀴벌레예요.|This is “cockroach”.
귀뚜라미|gwitturami|cricket|이것은 귀뚜라미예요.|This is “cricket”.
잠자리|jamjari|dragonfly|이것은 잠자리예요.|This is “dragonfly”.
# Plant life (1/3)|New topic: Plant life.|plant life
나무|namu|tree|이것은 나무예요.|This is “tree”.
과수원|gwasuwon|orchard|이것은 과수원이에요.|This is “orchard”.
포도원|podowon|vineyard|이것은 포도원이에요.|This is “vineyard”.
베리|beri|berry|이것은 베리예요.|This is “berry”.
대나무|daenamu|bamboo|이것은 대나무예요.|This is “bamboo”.
녹나무|nongnamu|camphor tree|이것은 녹나무예요.|This is “camphor tree”.
벚꽃나무|beotkkonnamu|cherry tree|이것은 벚꽃나무예요.|This is “cherry tree”.
밤나무|bamnamu|chestnut|이것은 밤나무예요.|This is “chestnut”.
# Plant life (2/3)|More from this topic.|plant life
편백나무|pyeonbaengnamu|cypress|이것은 편백나무예요.|This is “cypress”.
전나무|jeonnamu|fir|이것은 전나무예요.|This is “fir”.
균류|gyullyu|fungus|이것은 균류예요.|This is “fungus”.
포도 덩굴|podo deonggul|grapevine|이것은 포도 덩굴이에요.|This is “grapevine”.
인동|indong|honeysuckle|이것은 인동이에요.|This is “honeysuckle”.
담쟁이덩굴|damjaengideonggul|ivy|이것은 담쟁이덩굴이에요.|This is “ivy”.
라벤더|rabendeo|lavender|이것은 라벤더예요.|This is “lavender”.
지의류|jiuiryu|lichen|이것은 지의류예요.|This is “lichen”.
# Plant life (3/3)|More from this topic.|plant life
라일락|raillak|lilac|이것은 라일락이에요.|This is “lilac”.
은행나무|eunhaengnamu|maidenhair tree|이것은 은행나무예요.|This is “maidenhair tree”.
단풍나무|danpungnamu|maple|이것은 단풍나무예요.|This is “maple”.
이끼|ikki|moss|이것은 이끼예요.|This is “moss”.
참나무|chamnamu|oak|이것은 참나무예요.|This is “oak”.
소나무|sonamu|pine|이것은 소나무예요.|This is “pine”.
버즘나무|beojeumnamu|plane|이것은 버즘나무예요.|This is “plane”.
미루나무|mirunamu|poplar|이것은 미루나무예요.|This is “poplar”.
버드나무|beodeunamu|willow|이것은 버드나무예요.|This is “willow”.
# Korean festival customs|New topic: Korean festival customs.|korean festival customs
성묘|seongmyo|ancestral grave visit|이것은 성묘예요.|This is “ancestral grave visit”.
차례|charye|ancestral rites|이것은 차례예요.|This is “ancestral rites”.
달맞이|dalmaji|Full Moon viewing|이것은 달맞이예요.|This is “Full Moon viewing”.
명절 대이동|myeongjeol daeidong|holiday migration|이것은 명절 대이동이에요.|This is “holiday migration”.
한복|hanbok|Korean traditional clothing|이것은 한복이에요.|This is “Korean traditional clothing”.
세배|sebae|New Year’s bow|이것은 세배예요.|This is “New Year’s bow”.
`;

const G=[['This is','Who am I?','Write 2–3 sentences about yourself and a friend.','저는 ___예요/이에요. · ___은/는 ___예요/이에요.',2,4],
['Having','What I have','Say what you have and what you don\'t have.','저는 ___이/가 있어요. · ___이/가 없어요.',2,5],
['Eat, drink','What I eat and drink','Write about what you eat, drink or see.','저는 ___을/를 먹어요.',2,6],
['Places','Where I go','Say where you go and where things are.','저는 ___에 가요. · ___에 있어요.',3,8],
['Time','When?','Add a time word to each sentence.','___에 ___에 가요.',3,9],
['Words from','How I feel','Say how you feel, and about whom.','저는 ___ 좋아요/슬퍼요.',3,9],
['Past tense','Yesterday','Tell 3–4 things you did yesterday.','어제 저는 ___을/를 먹었어요.',3,10],
['Want, can','What I want','What do you want to do? What can you do?','저는 ___고 싶어요.',3,10],
['Linking','Because / but','Join sentences with 그래서 and 하지만.','___ 그래서 ___. · ___ 하지만 ___.',4,12],
['Sounding','My day','Describe your day from morning to night, 5+ sentences.','',5,15],
['Feelings and reasons','A short story','Tell a small story: what happened, how you felt and why. 8+ sentences.','',8,22],
['Casual speech 1','Text a friend (casual)','Write 3 casual lines to a friend, no 요: ask what they are doing and say where you want to go.','뭐 해? · 나 ___에 가고 싶어.',3,6],
['Casual speech 2','Invite a friend','Invite a friend to do two things with 가자 / 먹자.','우리 ___ 가자! · 우리 ___ 먹자!',3,6],
['Longer sentences','Give a reason','Say how you feel and give the reason with 거든요 or 면.','___. ___했거든요. · ___면 ___요.',3,8],
['Reactions','React to a scene','Describe a scene from a series and how you reacted. Use 진짜, 대박, 헐.','',4,10],
['Opinions','Say what you think','Give your opinion and the reason.','제 생각에는 ___. · 왜냐하면 ___.',3,8],
['Telling what','What happened','Tell a story in order with 먼저, 그다음에, 갑자기, 결국.','먼저 ___. 그다음에 ___. 결국 ___.',5,12]];
const MOD={g0:['안녕하세요. 저는 민수예요. 이 사람은 우리 친구예요.','Hello. I\'m Minsu. This person is our friend.'],g1:['저는 책이 있어요. 저는 물이 없어요. 친구도 책이 있어요.','I have a book. I don\'t have water. My friend has a book too.'],g2:['저는 물을 마셔요. 친구는 밥을 먹어요. 우리는 책을 봐요.','I drink water. My friend eats a meal. We look at a book.'],g3:['저는 집에 가요. 친구는 집에 있어요. 책은 집에 있어요.','I go home. My friend is at home. The book is at home.'],g4:['오늘 저는 집에 있어요. 내일 친구를 봐요. 어제 우리는 밥을 먹었어요.','Today I\'m at home. Tomorrow I see a friend. Yesterday we ate.'],g5:['저는 너무 좋아요. 친구도 좋아요. 그런데 어제는 너무 슬펐어요.','I\'m so happy. My friend is happy too. But yesterday I was so sad.'],g6:['어제 저는 집에 있었어요. 친구가 우리 집에 왔어요. 우리는 밥을 먹었어요.','Yesterday I was at home. A friend came to our home. We ate.'],g7:['저는 친구를 보고 싶어요. 저는 집에 가고 싶어요.','I want to see my friend. I want to go home.'],g8:['저는 슬퍼요. 그래서 집에 가요. 친구는 좋아요. 하지만 저는 슬퍼요.','I\'m sad. So I go home. My friend is fine. But I\'m sad.'],g9:['저는 아침에 물을 마셔요. 그다음에 밥을 먹어요. 오후에 친구를 봐요. 저녁에 집에 가요. 밤에 책을 봐요.','In the morning I drink water. Then I eat. In the afternoon I see a friend. In the evening I go home. At night I read a book.'],g10:['어제 친구가 거짓말을 했어요. 그래서 저는 너무 슬퍼요. 하지만 친구는 정말 미안해요. 저는 친구를 믿어요.','Yesterday a friend lied. So I\'m so sad. But my friend is really sorry. I trust my friend.'],g11:['뭐 해? 나 집에 가고 싶어. 너도 가고 싶어?','What are you doing? I want to go home. Do you want to go too?'],g12:['우리 밥 먹자! 그다음에 집에 가자.','Let\'s eat! Then let\'s go home.'],g13:['저는 슬퍼요. 친구가 거짓말을 했거든요. 집에 가면 책을 봐요.','I\'m sad. A friend lied, you see. When I go home, I read a book.'],g14:['진짜? 대박! 그 사람이 친구예요? 헐, 어떡해!','Really? Wow! Is that person a friend? OMG, what do I do!'],g15:['제 생각에는 이 책이 정말 좋아요. 왜냐하면 친구도 좋아해요.','In my opinion this book is really good. Because my friend likes it too.'],g16:['먼저 저는 밥을 먹었어요. 그다음에 친구가 왔어요. 갑자기 친구가 거짓말을 했어요. 결국 저는 집에 갔어요.','First I ate. Then a friend came. Suddenly the friend lied. In the end I went home.']};
