// Lerninhalte für Jonah (3. Klasse) und Marla (6. Klasse)
const RAW_J = {
  animals: ['Tiere', [['cat','Katze','🐱'],['dog','Hund','🐶'],['bird','Vogel','🐦'],['fish','Fisch','🐟'],['horse','Pferd','🐴'],['cow','Kuh','🐮'],['pig','Schwein','🐷'],['mouse','Maus','🐭'],['rabbit','Hase','🐰'],['duck','Ente','🦆'],['lion','Löwe','🦁'],['elephant','Elefant','🐘']]],
  colours: ['Farben', [['red','rot','#e53935'],['blue','blau','#1e6fd9'],['green','grün','#2e9e44'],['yellow','gelb','#fdd835'],['orange','orange','#fb8c00'],['pink','rosa','#f48fb1'],['purple','lila','#8e44ad'],['brown','braun','#8d5a2b'],['black','schwarz','#1b1b1b'],['white','weiß','#ffffff'],['grey','grau','#9e9e9e']]],
  numbers: ['Zahlen', [['one','eins','1'],['two','zwei','2'],['three','drei','3'],['four','vier','4'],['five','fünf','5'],['six','sechs','6'],['seven','sieben','7'],['eight','acht','8'],['nine','neun','9'],['ten','zehn','10'],['eleven','elf','11'],['twelve','zwölf','12']]],
  food: ['Essen', [['apple','Apfel','🍎'],['banana','Banane','🍌'],['bread','Brot','🍞'],['milk','Milch','🥛'],['cheese','Käse','🧀'],['egg','Ei','🥚'],['pizza','Pizza','🍕'],['cake','Kuchen','🎂'],['carrot','Karotte','🥕'],['ice cream','Eis','🍦'],['strawberry','Erdbeere','🍓']]],
  clothes: ['Kleidung', [['T-shirt','T-Shirt','👕'],['trousers','Hose','👖'],['dress','Kleid','👗'],['shoes','Schuhe','👟'],['cap','Kappe','🧢'],['socks','Socken','🧦'],['coat','Mantel','🧥'],['scarf','Schal','🧣']]],
  school: ['Schulsachen', [['pen','Füller','🖊️'],['pencil','Bleistift','✏️'],['book','Buch','📕'],['ruler','Lineal','📏'],['school bag','Schultasche','🎒'],['scissors','Schere','✂️'],['crayons','Wachsmalstifte','🖍️']]],
  body: ['Körper', [['eye','Auge','👁️'],['ear','Ohr','👂'],['nose','Nase','👃'],['mouth','Mund','👄'],['hand','Hand','✋'],['foot','Fuß','🦶'],['leg','Bein','🦵'],['arm','Arm','💪']]],
  family: ['Familie', [['mum','Mama','👩'],['dad','Papa','👨'],['sister','Schwester','👧'],['brother','Bruder','👦'],['grandma','Oma','👵'],['grandpa','Opa','👴'],['baby','Baby','👶']]],
  weather: ['Wetter', [['sunny','sonnig','☀️'],['rainy','regnerisch','🌧️'],['snowy','verschneit','❄️'],['windy','windig','🌬️'],['cloudy','bewölkt','☁️']]],
  toys: ['Spielsachen', [['ball','Ball','⚽'],['teddy','Teddy','🧸'],['kite','Drachen','🪁'],['car','Auto','🚗'],['train','Zug','🚂'],['bike','Fahrrad','🚲'],['robot','Roboter','🤖']]]
};
const JT = {};
for (const k in RAW_J) {
  const [de, list] = RAW_J[k];
  JT[k] = { de, items: list.map(([en, g, p]) => {
    const it = { en, de: g, t: k };
    if (k === 'colours') it.c = p; else if (k === 'numbers') it.n = p; else it.e = p;
    return it;
  }) };
}
const JALL = Object.values(JT).flatMap(t => t.items);
const byEn = en => JALL.find(i => i.en === en);

// Mini-Dialoge mit Flitz. c: Index der richtigen Antwort, -1 = alle Antworten passen
const JDIA = [
  { t: 'Hallo sagen', d: 'Name, Alter, Tschüss', steps: [
    { q: "Hello! I'm Flitz. What's your name?", o: ["My name is Jonah.", "I'm Jonah."], c: -1 },
    { q: "Nice to meet you, Jonah! How are you?", o: ["I'm fine, thank you.", "I'm happy.", "I'm tired."], c: -1 },
    { q: "How old are you?", o: ["I'm eight.", "I'm nine."], c: -1 },
    { q: "I'm three! Goodbye, Jonah!", o: ["Goodbye, Flitz!", "Bye-bye!"], c: -1 } ] },
  { t: 'Was magst du?', d: 'Lieblingsfarbe, Tiere, Essen', steps: [
    { q: "What's your favourite colour?", o: ["My favourite colour is blue.", "My favourite colour is red.", "My favourite colour is green."], c: -1 },
    { q: "What's your favourite animal?", o: ["I like cats.", "I like dogs.", "I like cheetahs!"], c: -1 },
    { q: "Do you like pizza?", o: ["Yes, I do.", "No, I don't."], c: -1 },
    { q: "Do you like carrots?", o: ["Yes, I do.", "No, I don't."], c: -1 } ] },
  { t: "What's this?", d: 'Was ist auf dem Bild?', steps: [
    { q: "What's this?", pic: 'dog', o: ["It's a dog.", "It's a cat."], c: 0 },
    { q: "What's this?", pic: 'apple', o: ["It's a banana.", "It's an apple."], c: 1 },
    { q: "What's this?", pic: 'ball', o: ["It's a ball.", "It's a car."], c: 0 },
    { q: "What's this?", pic: 'fish', o: ["It's a bird.", "It's a fish."], c: 1 },
    { q: "What colour is it?", pic: 'yellow', o: ["It's yellow.", "It's blue."], c: 0 } ] },
  { t: 'Das Wetter', d: 'Sonne, Regen, Schnee', steps: [
    { q: "What's the weather like today?", pic: 'sunny', o: ["It's sunny.", "It's rainy."], c: 0 },
    { q: "And now? What's the weather like?", pic: 'rainy', o: ["It's snowy.", "It's rainy."], c: 1 },
    { q: "Brrr! It's snowy. What do you wear?", pic: 'snowy', o: ["A coat and a scarf.", "A T-shirt."], c: 0 },
    { q: "Do you like snow?", o: ["Yes, I do!", "No, I don't."], c: -1 } ] },
  { t: 'Meine Familie', d: 'Wer ist das?', steps: [
    { q: "Who is this?", pic: 'grandma', o: ["This is my grandma.", "This is my dad."], c: 0 },
    { q: "Who is this?", pic: 'brother', o: ["This is my brother.", "This is my sister."], c: 0 },
    { q: "Have you got a sister?", o: ["Yes. Her name is Marla.", "No, I haven't."], c: -1 },
    { q: "Have you got a pet?", o: ["Yes, I've got a cat.", "Yes, I've got a dog.", "No, I haven't."], c: -1 } ] }
];

// Rollenspiele für Marla. Erste Antwort ist die richtige, die anderen mit Erklärung.
const MROLE = [
  { t: 'In a café in London', d: 'Etwas bestellen und bezahlen', npc: 'Waiter', steps: [
    { q: "Hello! What can I get you?", o: [["Can I have a hot chocolate, please?"], ["Give me chocolate.", "Das klingt unhöflich. Mit „Can I have …, please?“ bestellst du freundlich."], ["I am a hot chocolate.", "Das heißt „Ich bin ein Kakao“ 😄. Du möchtest einen haben: „Can I have …?“"]] },
    { q: "Of course. Would you like something to eat?", o: [["Yes, a piece of cake, please."], ["Yes, I would like eat cake.", "Nach „would like“ kommt „to“: I would like to eat …"], ["No, I'm eating.", "Das heißt „Ich esse gerade“. Passt hier nicht."]] },
    { q: "Is that to eat in or to take away?", o: [["To eat in, please."], ["I eat in the café yesterday.", "Mit „yesterday“ brauchst du die Vergangenheit, und hier geht es um jetzt."], ["Take away is my name.", "Der Kellner fragt: hier essen oder mitnehmen?"]] },
    { q: "That's six pounds fifty, please.", o: [["Here you are."], ["Here are you.", "Die feste Wendung heißt „Here you are.“"], ["That's very cheap for you.", "Das passt nicht. Beim Bezahlen sagst du „Here you are.“"]] },
    { q: "Thank you! Enjoy your cake!", o: [["Thanks! Have a nice day!"], ["Yes, I enjoy.", "„enjoy“ braucht ein Objekt: I will enjoy it. Einfacher: „Thanks!“"], ["You're welcome to my cake.", "„You're welcome“ sagt man auf „Thank you“, und dann nicht „to my cake“."]] } ] },
  { t: 'Asking the way', d: 'Nach dem Weg fragen', npc: 'Woman', steps: [
    { q: "Hi! Can I help you? You look lost.", o: [["Yes, please. Where is the train station?"], ["Yes. Where the station is?", "In Fragen steht „is“ vor dem Subjekt: Where is the station?"], ["No, I am lost.", "„No“ passt nicht: Du brauchst ja Hilfe."]] },
    { q: "Go straight on and turn left at the traffic lights.", o: [["Sorry, can you say that again, please?"], ["Sorry, can you say again?", "Es fehlt „that“: Can you say that again, please?"], ["I turn left yesterday.", "„yesterday“ passt nicht, du gehst ja jetzt."]] },
    { q: "Sure. Straight on, then left at the traffic lights. The station is opposite the bank.", o: [["Opposite the bank. Thank you!"], ["Next to the bank. Thank you!", "Hör nochmal hin: „opposite“ heißt gegenüber, nicht daneben."], ["Behind the bank. Thank you!", "Hör nochmal hin: Es war „opposite“, gegenüber."]] },
    { q: "It isn't far. It's only five minutes on foot.", o: [["Great, I can walk then."], ["Great, I can drive with my foot.", "„on foot“ heißt zu Fuß, also laufen: walk."], ["Five minutes is far away.", "Fünf Minuten sind nicht weit."]] },
    { q: "You're welcome. Have a good trip!", o: [["Thanks, bye!"], ["You're welcome too.", "Die Frau hat schon „You're welcome“ gesagt. Jetzt einfach „Thanks, bye!“"], ["Have a good trip is nice.", "Das klingt komisch. Sag einfach „Thanks, bye!“"]] } ] },
  { t: 'Meeting Emily', d: 'Eine Austauschschülerin kennenlernen', npc: 'Emily', steps: [
    { q: "Hi, I'm Emily. I'm from Brighton.", o: [["Hi Emily, I'm Marla. I'm from Germany."], ["Hello, my name are Marla.", "Bei „my name“ steht „is“: My name is Marla."], ["I'm come from Germany.", "Entweder „I'm from Germany“ oder „I come from Germany“, nicht beides."]] },
    { q: "What do you like doing in your free time?", o: [["I like reading and riding my bike."], ["I like read and ride.", "Nach „like“ kommt meistens die -ing-Form: I like reading."], ["I'm liking books.", "„like“ steht nicht in der -ing-Form: I like books."]] },
    { q: "Cool! What did you do last weekend?", o: [["I visited my grandma."], ["I visit my grandma last weekend.", "„last weekend“ heißt Vergangenheit: I visited …"], ["I am visiting my grandma last weekend.", "„last weekend“ braucht das simple past: I visited …"]] },
    { q: "Have you got any pets?", o: [["No, I haven't, but I'd like a dog."], ["No, I don't have got.", "Kurzantwort: No, I haven't."], ["Yes, I am.", "Auf „Have you got …?“ antwortest du mit „have“: Yes, I have."]] },
    { q: "Do you want to meet tomorrow after school?", o: [["Sure! What time?"], ["Sure, I meet you yesterday.", "„tomorrow“ ist morgen, nicht gestern."], ["Tomorrow is a school.", "Das ergibt keinen Sinn. Frag lieber nach der Uhrzeit."]] } ] },
  { t: 'In the English lesson', d: 'Unterricht: mit der Lehrerin sprechen', npc: 'Mrs Taylor', steps: [
    { q: "Good morning, Marla. You're late!", o: [["Sorry I'm late. I missed the bus."], ["Sorry, I am late because the bus is missing me.", "Andersrum: Du hast den Bus verpasst: I missed the bus."], ["Good morning. I'm not late, you are early.", "Das klingt frech. Entschuldige dich lieber: Sorry I'm late."]] },
    { q: "That's okay. Please open your books at page forty-two.", o: [["Page forty-two? Okay."], ["Page twenty-four? Okay.", "Hör genau hin: forty-two ist 42, nicht 24."], ["Page fourteen? Okay.", "Hör genau hin: forty-two ist 42."]] },
    { q: "Can you read the first sentence, please?", o: [["Sorry, how do you say this word?"], ["Sorry, how do you say this word in English is?", "Das „is“ am Ende ist zu viel: How do you say this word?"], ["Sorry, I can't reading.", "Nach „can“ kommt die Grundform: I can't read."]] },
    { q: "It's „thought“. Now, do the exercise in pairs, please.", o: [["Can I work with Lena?"], ["Can I working with Lena?", "Nach „can“ kommt die Grundform: Can I work …?"], ["I do the exercise yesterday.", "Die Aufgabe ist jetzt dran, nicht gestern."]] },
    { q: "Yes, of course. Any questions?", o: [["What does „exercise“ mean in German?"], ["What means „exercise“?", "Fragen mit „does“: What does „exercise“ mean?"], ["How do you spell German?", "Das passt hier nicht. Du willst wissen, was ein Wort bedeutet."]] },
    { q: "It means „Übung“. Don't forget your homework for Friday!", o: [["Okay. Which exercise is it?"], ["Okay. Which exercise it is?", "In Fragen steht „is“ vor „it“: Which exercise is it?"], ["I always forget my homework.", "Ehrlich, aber keine gute Antwort 😄. Frag lieber nach, welche Aufgabe es ist."]] } ] },
  { t: 'Group work', d: 'Unterricht: Partner- und Gruppenarbeit', npc: 'Ben', steps: [
    { q: "Hi! We're a team for this task. Have you got a pen? I forgot mine.", o: [["Sure, here you are."], ["Sure, here are you.", "Die feste Wendung heißt „Here you are.“"], ["Yes, I have got a pen yesterday.", "„yesterday“ passt nicht. Gib ihm einfach den Stift: Here you are."]] },
    { q: "Thanks! So, what do we have to do?", o: [["We have to write a short text about our town."], ["We must to write a text.", "Nach „must“ kommt kein „to“: We must write …"], ["We has to write a text.", "Bei „we“ heißt es „have to“, nicht „has to“."]] },
    { q: "Okay. Who writes and who draws the picture?", o: [["I can write, and you can draw."], ["I can writing, and you can drawing.", "Nach „can“ kommt die Grundform: write, draw."], ["Me write, you draw.", "Ganze Sätze klingen besser: I can write, and you can draw."]] },
    { q: "Good idea! I think we should start with the park.", o: [["I agree. The park is really nice."], ["I am agree.", "Typischer Fehler! Auf Englisch ohne „am“: I agree."], ["I don't agree, the park is nice.", "Widerspruch und Zustimmung passen nicht zusammen. Sag: I agree."]] },
    { q: "How do you spell „beautiful“?", o: [["B-E-A-U-T-I-F-U-L."], ["B-U-T-I-F-U-L.", "Da fehlen Buchstaben: b-e-a-u-t-i-f-u-l."], ["B-E-A-U-T-I-F-U-L-L.", "Nur ein l am Ende: beautiful."]] },
    { q: "Great! Are we finished? Let's show it to Mrs Taylor.", o: [["Yes, let's go! We did a great job."], ["Yes, let's go! We do a great job yesterday.", "Vergangenheit: We did a great job."], ["Yes, we are finish.", "Es heißt „we are finished“ oder „we have finished“."]] } ] },
  { t: 'Talking about school', d: 'Unterricht: Fächer, Stundenplan, Hausaufgaben', npc: 'Emily', steps: [
    { q: "What's your favourite subject at school?", o: [["My favourite subject is English."], ["My favourite subject are English.", "„subject“ ist Einzahl, also „is“."], ["My favourite subject is Mrs Taylor.", "Mrs Taylor ist eine Lehrerin, kein Fach 😄"]] },
    { q: "Really? Why do you like it?", o: [["Because the lessons are fun and I like speaking."], ["Because the lessons is fun.", "„lessons“ ist Mehrzahl, also „are“."], ["Because I like speak.", "Nach „like“ meist die -ing-Form: I like speaking."]] },
    { q: "How many lessons do you have on Mondays?", o: [["I have six lessons on Mondays."], ["I have six lessons at Mondays.", "Bei Wochentagen steht „on“: on Mondays."], ["I am six lessons on Mondays.", "Es heißt „I have“, nicht „I am“."]] },
    { q: "Do you get a lot of homework?", o: [["Yes, I do. Sometimes it takes an hour."], ["Yes, I get. Sometimes it takes an hour.", "Kurzantwort mit „do“: Yes, I do."], ["Yes, I make a lot of homeworks.", "„homework“ hat keine Mehrzahl, und man sagt „do homework“."]] },
    { q: "What do you do in the breaks?", o: [["I talk to my friends and sometimes we play handball."], ["I talk with my friends and sometimes we are play handball.", "Ohne „are“: we play handball."], ["I am talking to my friends every break.", "Für Gewohnheiten das simple present: I talk to my friends."]] },
    { q: "Which subject don't you like?", o: [["I don't like Maths very much. It's difficult."], ["I don't like Maths very much. It's difficulty.", "Das Adjektiv heißt „difficult“."], ["I doesn't like Maths.", "Bei „I“ heißt es „don't“."]] } ] },
  { t: 'Shopping for clothes', d: 'Im Kleidergeschäft', npc: 'Shop assistant', steps: [
    { q: "Hello! Can I help you?", o: [["Yes, please. I'm looking for a T-shirt."], ["Yes, I look for T-shirt.", "Gerade jetzt: I'm looking for a T-shirt (mit „a“)."], ["No, I am helping you.", "Die Verkäuferin will dir helfen, nicht umgekehrt."]] },
    { q: "What size are you?", o: [["I'm a small, I think."], ["I'm twelve years.", "Gefragt ist die Größe (size), nicht das Alter."], ["My size is blue.", "Blau ist eine Farbe, keine Größe."]] },
    { q: "Here's a blue one. Do you want to try it on?", o: [["Yes, please. Where are the changing rooms?"], ["Yes. Where the changing rooms are?", "Fragen: Where are the changing rooms?"], ["No, I try it off.", "„try on“ = anprobieren. „try off“ gibt es nicht."]] },
    { q: "How is it?", o: [["It's a bit too big. Have you got a smaller one?"], ["It's more big.", "Kurze Adjektive steigert man mit -er: bigger."], ["It's biger.", "Fast! Bei „big“ wird das g verdoppelt: bigger."]] },
    { q: "Here you are. It's twelve pounds.", o: [["Great, I'll take it."], ["I take it yesterday.", "„yesterday“ passt nicht. Du kaufst es jetzt: I'll take it."], ["It's twelve pounds for you.", "Das sagt die Verkäuferin, nicht du."]] } ] },
  { t: 'At the train station', d: 'Eine Fahrkarte kaufen', npc: 'Ticket seller', steps: [
    { q: "Good morning! Where would you like to go?", o: [["A ticket to Oxford, please."], ["I go Oxford.", "Es fehlt „to“, und am Schalter fragst du nach einem Ticket: A ticket to Oxford, please."], ["Where is Oxford?", "Du willst ja nach Oxford fahren, also ein Ticket kaufen."]] },
    { q: "Single or return?", o: [["Return, please. I'm coming back today."], ["Return, please. I'm coming back yesterday.", "„yesterday“ ist gestern. Du kommst heute zurück: today."], ["Single, please. I'm coming back today.", "Wenn du heute zurückkommst, brauchst du ein return ticket (Hin und zurück)."]] },
    { q: "That's fifteen pounds, please.", o: [["Here you are."], ["Here are you.", "Die feste Wendung heißt „Here you are.“"], ["Fifty pounds? That's a lot.", "Hör genau hin: fifteen (15), nicht fifty (50)."]] },
    { q: "Thank you. Anything else?", o: [["Yes. Which platform does the train leave from?"], ["Which platform the train leaves?", "Fragen mit „does“: Which platform does the train leave from?"], ["Where is the train go?", "Fragen: Where does the train go?"]] },
    { q: "Platform three. It leaves at ten past nine.", o: [["Platform three at ten past nine. Thank you!"], ["Platform three at nine. Thank you!", "Hör genau hin: ten past nine = 9:10 Uhr."], ["Platform ten at three. Thank you!", "Andersrum: Gleis 3, um zehn nach neun."]] } ] }
];

// Hörgeschichten für Marla
const MSTORY = [
  { t: 'Lost in London', d: 'Tom und Mia suchen ihr Hotel', cast: { Mia: 'airy', Tom: 'rounded', Woman: 'buttery' }, lines: [
    ['Mia', "Tom, where are we? I can't see the hotel."],
    ['Tom', "Don't worry. Let's ask that woman. Excuse me, where is the Park Hotel?"],
    ['Woman', "Go straight on, then turn right at the bakery. The hotel is next to the museum."],
    ['Mia', "Thank you! Oh look, Tom, there's a red bus. Can we take a photo?"],
    ['Tom', "OK, but quickly. Mum is waiting for us at half past four."]],
    qs: [["Where do Tom and Mia want to go?", ["to the Park Hotel", "to the museum", "to the bakery"]],
      ["Where must they turn right?", ["at the bakery", "at the museum", "at the bus stop"]],
      ["What does Mia want to do?", ["take a photo of a bus", "buy a cake", "call Mum"]],
      ["When is Mum waiting for them?", ["at half past four", "at quarter past four", "at half past three"]]] },
  { t: 'A new pet', d: 'Ben erzählt Opa eine Neuigkeit', cast: { Ben: 'rounded', Grandpa: 'buttery' }, lines: [
    ['Ben', "Grandpa, guess what? We've got a new pet!"],
    ['Grandpa', "Really? Is it a dog?"],
    ['Ben', "No, it isn't. It's small and it's got long ears."],
    ['Grandpa', "Ah, a rabbit! What's its name?"],
    ['Ben', "Her name is Snowy because she's white. She eats carrots all day."],
    ['Grandpa', "Where does she sleep?"],
    ['Ben', "In a big hutch in the garden. Can you come and see her on Saturday?"],
    ['Grandpa', "Of course I can!"]],
    qs: [["What is Ben's new pet?", ["a rabbit", "a dog", "a cat"]],
      ["Why is her name Snowy?", ["because she is white", "because she likes snow", "because she is cold"]],
      ["What does Snowy eat all day?", ["carrots", "apples", "bread"]],
      ["When can Grandpa come?", ["on Saturday", "on Sunday", "today"]]] },
  { t: 'The school trip', d: 'Mr Hill erklärt den Ausflug', cast: { 'Mr Hill': 'buttery', Lucy: 'airy' }, lines: [
    ['Mr Hill', "Listen, everyone. Tomorrow we're going to visit the castle. The bus leaves at eight o'clock, so please don't be late."],
    ['Lucy', "Mr Hill, what do we need?"],
    ['Mr Hill', "Bring a packed lunch, a drink and a raincoat. The weather forecast says it's going to rain."],
    ['Lucy', "Can we bring our mobile phones?"],
    ['Mr Hill', "Yes, but only for photos. We're going to come back at four o'clock."]],
    qs: [["Where is the class going?", ["to a castle", "to a museum", "to the zoo"]],
      ["When does the bus leave?", ["at eight o'clock", "at four o'clock", "at nine o'clock"]],
      ["Why do they need a raincoat?", ["It's going to rain.", "It's going to snow.", "It's cold in the castle."]],
      ["What can they use their phones for?", ["for photos", "for games", "for music"]]] },
  { t: 'Last summer', d: 'Jake und Sophie erzählen von den Ferien', cast: { Sophie: 'airy', Jake: 'rounded' }, lines: [
    ['Sophie', "Hi Jake! How were your holidays?"],
    ['Jake', "Great, thanks! We went to Cornwall. We stayed in a small house near the beach."],
    ['Sophie', "Did you go surfing?"],
    ['Jake', "Yes, I did! I fell into the water ten times, but it was fun. What about you?"],
    ['Sophie', "I stayed at home, but I visited my cousins in Hamburg. We went to a musical."]],
    qs: [["Where did Jake go?", ["to Cornwall", "to London", "to Hamburg"]],
      ["Where did Jake's family stay?", ["in a small house near the beach", "in a big hotel", "in a tent"]],
      ["How often did Jake fall into the water?", ["ten times", "two times", "never"]],
      ["What did Sophie do in Hamburg?", ["She went to a musical.", "She went surfing.", "She went to the zoo."]]] }
];

const MSPEAK = [
  "I think this is the third one.", "Where's the bathroom, please?", "We went to the beach last weekend.",
  "My brother is three years older than me.", "Can I have a glass of water, please?", "What's the weather like today?",
  "I usually walk to school with my friends.", "She's wearing a red jumper.", "Excuse me, how do I get to the station?",
  "I'm going to visit my grandparents.", "Thank you very much for your help.", "The weather was wonderful yesterday.",
  "Which one do you like best?", "I would like to try it on, please.", "There are thirty students in my class.",
  "My favourite subject is English."
];

const MBUILD = [
  ["I went to the cinema yesterday.", "Ich bin gestern ins Kino gegangen."],
  ["She is reading a book at the moment.", "Sie liest gerade ein Buch."],
  ["We are going to play football tomorrow.", "Wir werden morgen Fußball spielen."],
  ["My bike is faster than your bike.", "Mein Fahrrad ist schneller als dein Fahrrad."],
  ["Did you see the film last night?", "Hast du gestern Abend den Film gesehen?"],
  ["He doesn't like cold weather.", "Er mag kein kaltes Wetter."],
  ["What are you doing right now?", "Was machst du gerade?"],
  ["London is the biggest city in England.", "London ist die größte Stadt in England."],
  ["They visited their grandma last Sunday.", "Sie haben letzten Sonntag ihre Oma besucht."],
  ["Can you help me with my homework?", "Kannst du mir bei meinen Hausaufgaben helfen?"],
  ["Where did you go on holiday?", "Wohin bist du in den Urlaub gefahren?"],
  ["This book is more interesting than that one.", "Dieses Buch ist interessanter als das da."],
  ["There are twenty students in my class.", "In meiner Klasse sind zwanzig Schüler."],
  ["Does your sister play the guitar?", "Spielt deine Schwester Gitarre?"]
];

const MVOC = [
  ['journey','Reise'],['to arrive','ankommen'],['ticket','Fahrkarte'],['station','Bahnhof'],['platform','Bahnsteig, Gleis'],
  ['to borrow','ausleihen'],['expensive','teuer'],['cheap','billig'],['to try on','anprobieren'],['size','Größe'],
  ['changing room','Umkleidekabine'],['straight on','geradeaus'],['opposite','gegenüber'],['next to','neben'],['between','zwischen'],
  ['traffic lights','Ampel'],['crossroads','Kreuzung'],['delicious','lecker'],['the bill','die Rechnung'],['change','Wechselgeld'],
  ['to be afraid','Angst haben'],['brave','mutig'],['lazy','faul'],['friendly','freundlich'],['to explain','erklären'],
  ['to forget','vergessen'],['to remember','sich erinnern'],['beach','Strand'],['to stay','bleiben, übernachten'],['weather forecast','Wettervorhersage'],
  ['school uniform','Schuluniform'],['timetable','Stundenplan'],['subject','Schulfach'],['to be late','zu spät sein'],['homework','Hausaufgaben'],
  ['neighbour','Nachbar'],['castle','Burg, Schloss'],['to look for','suchen'],['hungry','hungrig'],['tired','müde'],
  ['bakery','Bäckerei'],['packed lunch','Lunchpaket'],['to win','gewinnen'],['to lose','verlieren'],['quiet','leise, ruhig']
].map(([en, de]) => ({ en, de }));

const CHATS = {
  jonah: [
    { t: 'Tiere', open: "Hi Jonah! I love animals. Do you like cats?", topic: 'animals and pets' },
    { t: 'Farben', open: "Hi Jonah! My scarf is blue. What's your favourite colour?", topic: 'colours and things around you' },
    { t: 'Essen', open: "Hi Jonah! I'm hungry! Do you like pizza?", topic: 'food you like and do not like' },
    { t: 'Einfach quatschen', open: "Hi Jonah! How are you today?", topic: 'how you feel, toys, school and family' }
  ],
  marla: [
    { t: 'Neue Freundin aus London', open: "Hi Marla! I'm Paula. I'm visiting your school from London. What's your town like?", topic: 'getting to know a new friend from London: home town, school, family, hobbies' },
    { t: 'Ferien', open: "Hi Marla! What did you do in your last holidays?", topic: 'holidays and trips, using the past simple' },
    { t: 'Hobbys', open: "Hi Marla! What do you like doing after school?", topic: 'hobbies, sports, music, books and films' },
    { t: "Im Café (Paula bedient)", open: "Hello and welcome to Paula's Café! What would you like?", topic: 'role-play: Paula is the waiter in a London café, Marla orders food and drinks and pays' },
    { t: 'Einfach quatschen', open: "Hi Marla! How was your day?", topic: 'free conversation about her day, school, friends and plans' }
  ]
};

// Szenenbilder für Rollenspiele und Geschichten
const SCENE = { 'In a café in London': 'cafe', 'Asking the way': 'town', 'Meeting Emily': 'school', 'In the English lesson': 'classroom', 'Group work': 'classroom', 'Talking about school': 'classroom', 'Shopping for clothes': 'shop', 'At the train station': 'station' };
MROLE.forEach(r => r.img = SCENE[r.t]);
MSTORY[0].img = 'town'; MSTORY[1].img = 'pet'; MSTORY[2].img = 'castle'; MSTORY[3].img = 'beach';
CHATS.marla[3].img = 'cafe';

// Neue Geschichten für Marla: Handball und Garde
MSTORY.push(
  { t: 'The big handball match', d: 'Marla und Lena im Endspiel', img: 'handball-marla', cast: { Coach: 'buttery', Lena: 'glassy', Marla: 'airy' }, lines: [
    ['Coach', "OK, girls, this is the last match of the season. If we win today, we're the champions!"],
    ['Lena', "Marla, I'm so nervous. Their goalkeeper is really good."],
    ['Marla', "Don't worry, Lena. We practised hard all year. We can do it!"],
    ['Coach', "Two minutes to go, and the score is twenty to twenty. Marla, you take the seven-metre throw."],
    ['Marla', "OK. Deep breath. I look at the goalkeeper, and I throw the ball into the top corner. Goal!"],
    ['Lena', "You did it, Marla! We won twenty-one to twenty. We're the champions!"]],
    qs: [["Why is this match so important?", ["If they win, they are the champions.", "It's their first match.", "Their coach is new."]],
      ["Why is Lena nervous?", ["The other goalkeeper is very good.", "She is ill.", "She forgot her shoes."]],
      ["What is the score two minutes before the end?", ["twenty to twenty", "twenty-one to twenty", "nineteen to twenty"]],
      ["Where does Marla throw the ball?", ["into the top corner", "into the bottom corner", "over the goal"]],
      ["Who wins the match?", ["Marla's team", "the other team", "Nobody, it's a draw."]]] },
  { t: 'The carnival dance show', d: 'Marla tanzt in der Garde', img: 'garde', cast: { Trainer: 'buttery', Marla: 'airy', Grandma: 'glassy' }, lines: [
    ['Trainer', "Girls, the carnival show is on Saturday. Let's practise our dance one more time."],
    ['Marla', "I love our costumes. They're red and white, with tall hats and white boots."],
    ['Trainer', "Remember: smile, keep your legs straight and kick high! One, two, three, kick!"],
    ['Marla', "Oh no! My hat fell off!"],
    ['Trainer', "Don't worry, Marla. That's why we practise. Try again and hold your head up this time."],
    ['Grandma', "Marla, you were wonderful on Saturday! Your kicks were so high, and nobody lost a hat!"],
    ['Marla', "Thanks, Grandma! We practised a lot. Next year I want to dance a solo."]],
    qs: [["When is the carnival show?", ["on Saturday", "on Sunday", "on Monday"]],
      ["What colours are the costumes?", ["red and white", "blue and white", "red and gold"]],
      ["What must the girls do when they dance?", ["smile and kick high", "sing a song", "dance slowly"]],
      ["What happens to Marla in practice?", ["Her hat falls off.", "She falls down.", "Her boots break."]],
      ["What does Marla want to do next year?", ["dance a solo", "become a trainer", "stop dancing"]]] }
);

// Geschichten für Jonah (Antworten sind Bilder, die erste ist richtig)
const XP = { happy: { en: 'happy', e: '😀' }, sad: { en: 'sad', e: '😢' }, tired: { en: 'tired', e: '😴' }, sleeping: { en: 'sleeping', e: '💤' }, eating: { en: 'eating', e: '🍽️' }, running: { en: 'running', e: '🏃' } };
const pk = k => byEn(k) || XP[k];
const JSTORY = [
  { t: "Jonah's football match", d: 'Jonah spielt Fußball', img: 'football', cast: { Flitz: 'rounded', Coach: 'buttery' }, lines: [
    ['Flitz', "Today is Saturday. Jonah has got a football match."],
    ['Flitz', "His shirt is red. His number is nine."],
    ['Coach', "Come on, Jonah! Run, run, run!"],
    ['Flitz', "Jonah kicks the ball. Goal! One to zero!"],
    ['Flitz', "After the match, Jonah is hungry. He eats a banana."],
    ['Flitz', "His team wins. Jonah is very happy!"]],
    qs: [["What colour is Jonah's shirt?", 'Welche Farbe hat Jonahs Trikot?', ['red', 'blue', 'green']],
      ["What number has Jonah got?", 'Welche Nummer hat Jonah?', ['nine', 'seven', 'eleven']],
      ["What does Jonah eat?", 'Was isst Jonah?', ['banana', 'apple', 'pizza']],
      ["How is Jonah at the end?", 'Wie fühlt sich Jonah am Ende?', ['happy', 'sad', 'tired']]] },
  { t: 'Handball training', d: 'Jonah beim Handball', img: 'handball-jonah', cast: { Flitz: 'rounded', Coach: 'buttery' }, lines: [
    ['Flitz', "It's Tuesday. Jonah goes to handball training."],
    ['Flitz', "In his bag he has got his shoes, his socks and a T-shirt."],
    ['Coach', "Hello, team! Let's throw the ball. One, two, three!"],
    ['Flitz', "Jonah throws the ball. The goalkeeper jumps. Goal!"],
    ['Flitz', "Then the team plays a game. Jonah scores three goals."],
    ['Flitz', "After training, Jonah is tired. He goes home and drinks milk."]],
    qs: [["What is in Jonah's bag?", 'Was ist in Jonahs Tasche?', ['shoes', 'dress', 'kite']],
      ["How many goals does Jonah score?", 'Wie viele Tore wirft Jonah?', ['three', 'five', 'one']],
      ["How is Jonah after training?", 'Wie ist Jonah nach dem Training?', ['tired', 'happy', 'sad']],
      ["What does Jonah drink?", 'Was trinkt Jonah?', ['milk', 'cheese', 'bread']]] },
  { t: "Flitz's birthday", d: 'Party mit Kuchen und Geschenk', img: 'birthday', cast: { Flitz: 'rounded', Lion: 'buttery' }, lines: [
    ['Flitz', "Hooray! Today is my birthday. I'm three!"],
    ['Flitz', "My friends come to my party: a lion, a rabbit and a duck."],
    ['Lion', "Happy birthday, Flitz! Here is a present for you."],
    ['Flitz', "Oh, it's a red ball! Thank you!"],
    ['Flitz', "We eat cake and ice cream. Yummy!"],
    ['Flitz', "Then we play football in the garden. What a great day!"]],
    qs: [["How old is Flitz?", 'Wie alt ist Flitz?', ['three', 'six', 'ten']],
      ["Who comes to the party?", 'Wer kommt zur Party?', ['lion', 'cow', 'pig']],
      ["What is the present?", 'Was ist das Geschenk?', ['ball', 'teddy', 'car']],
      ["What colour is the present?", 'Welche Farbe hat das Geschenk?', ['red', 'blue', 'yellow']],
      ["What do they eat?", 'Was essen sie?', ['cake', 'pizza', 'carrot']]] },
  { t: 'At the zoo', d: 'Jonah und Marla im Zoo', img: 'zoo', cast: { Flitz: 'rounded', Marla: 'airy', Jonah: 'glassy' }, lines: [
    ['Flitz', "Jonah and Marla go to the zoo with Mum and Dad."],
    ['Flitz', "First they see an elephant. It's big and grey."],
    ['Marla', "Look, Jonah! The lion is sleeping."],
    ['Jonah', "And look there! The birds are blue and yellow."],
    ['Flitz', "In the zoo shop, Jonah buys a cap. It's green."],
    ['Jonah', "I love the zoo! Bye-bye, lion!"]],
    qs: [["Who goes to the zoo with Jonah and Marla?", 'Wer geht mit in den Zoo?', ['mum', 'grandma', 'baby']],
      ["What is big and grey?", 'Was ist groß und grau?', ['elephant', 'mouse', 'duck']],
      ["What is the lion doing?", 'Was macht der Löwe?', ['sleeping', 'eating', 'running']],
      ["What does Jonah buy?", 'Was kauft Jonah?', ['cap', 'socks', 'book']],
      ["What colour is the cap?", 'Welche Farbe hat die Kappe?', ['green', 'red', 'pink']]] }
];

/* ---------- Quizduell: Fragen (erste Antwort ist richtig, wird gemischt) ---------- */
const JQUIZ = [
  ['Wie sagt man „Guten Morgen“?', 'Good morning', 'Good night', 'Goodbye', 'Thank you'],
  ['Wie sagt man „Danke“?', 'Thank you', 'Please', 'Sorry', 'Hello'],
  ['Wie sagt man „Tschüss“?', 'Goodbye', 'Hello', 'Yes', 'Please'],
  ['Wie fragst du nach dem Namen?', "What's your name?", 'How old are you?', 'Where are you?', "What's this?"],
  ['Du bist 8 Jahre alt. Was sagst du?', "I'm eight.", "I'm fine.", "I'm Jonah.", 'I like eight.'],
  ['Jemand fragt: „How are you?“ Was antwortest du?', "I'm fine, thank you.", "I'm eight.", "It's blue.", 'Goodbye.'],
  ['Was heißt „I like football“?', 'Ich mag Fußball.', 'Ich spiele Handball.', 'Ich habe einen Ball.', 'Ich bin müde.'],
  ['Was heißt „Sorry“?', 'Entschuldigung', 'Bitte', 'Danke', 'Hallo'],
  ['Wie fragst du: „Was ist das?“', "What's this?", 'Who are you?', 'Where is it?', 'How are you?'],
  ['Wie sagt man „Ich habe Hunger“?', "I'm hungry.", "I'm happy.", "I'm hot.", "I'm here."],
  ['Was heißt „My favourite colour is red“?', 'Meine Lieblingsfarbe ist Rot.', 'Ich habe ein rotes Auto.', 'Rot ist doof.', 'Ich male rot.'],
  ['Wie sagt man „Ich habe einen Hund“?', "I've got a dog.", "I'm a dog.", 'I like dogs.', 'The dog is big.'],
  ['Was heißt „Let\'s play!“?', 'Lass uns spielen!', 'Ich bin müde!', 'Gute Nacht!', 'Hör zu!'],
  ['Wie sagt man „Gute Nacht“?', 'Good night', 'Good morning', 'Good day', 'Hello'],
  ['Was heißt „Goal!“ beim Fußball?', 'Tor!', 'Ball!', 'Foul!', 'Pause!']
];
const MQUIZ = [
  { n: 'School & Lessons', qs: [
    ["What do you call the plan of your lessons for the week?", "timetable", "calendar", "menu", "map"],
    ["The work you do at home for school is …", "homework", "housework", "schoolwork home", "workhome"],
    ["Your teacher says: „Work in pairs.“ You work …", "with a partner", "alone", "with the whole class", "at home"],
    ["You don't understand a word. What do you ask?", "What does this word mean?", "What is this word mean?", "Where is the word?", "Can I have the word?"],
    ["You want to go to the toilet. What do you ask?", "May I go to the toilet, please?", "I go to the toilet now.", "Where is my toilet?", "Can you toilet me?"],
    ["Your teacher speaks too fast. You say: „Can you speak more ___, please?“", "slowly", "slow", "slower", "quick"],
    ["Which subject is about numbers?", "Maths", "History", "Art", "Music"],
    ["In which subject do you learn about the past?", "History", "Biology", "Maths", "PE"],
    ["What is „PE“ at school?", "Sport", "Physik", "Englisch", "Erdkunde"],
    ["Which subject is about plants and animals?", "Biology", "Geography", "Maths", "Religion"],
    ["What is a „break“ at school?", "die Pause", "der Bruch", "die Bremse", "der Test"],
    ["You forgot your book. What do you say to your partner?", "Can I share your book, please?", "Give me your book.", "My book is forgetting.", "I have your book."],
    ["What is a „board“ in the classroom?", "die Tafel", "das Brett vorm Kopf", "der Tisch", "das Fenster"],
    ["Your teacher says: „Hand in your tests.“ You …", "give your test to the teacher", "write the test again", "take your test home", "put your hand up"],
    ["„Put your hand up“ means you …", "raise your hand", "stand up", "go outside", "clap"],
    ["What do you say when you have finished?", "I'm finished. What can I do next?", "I'm finish now go.", "Finished is me.", "I have finish."]
  ] },
  { n: 'Time & Numbers', qs: [
    ["„Quarter past seven“ is …", "7:15", "6:45", "7:45", "7:30"],
    ["„Half past three“ is …", "3:30", "2:30", "3:15", "3:50"],
    ["„Quarter to nine“ is …", "8:45", "9:15", "9:45", "8:15"],
    ["How do you say 13?", "thirteen", "thirty", "three-ten", "threeteen"],
    ["How do you say 50?", "fifty", "fifteen", "fivety", "five-ten"],
    ["How many days are there in a week?", "seven", "five", "ten", "twelve"],
    ["Which day comes after Wednesday?", "Thursday", "Tuesday", "Friday", "Monday"],
    ["What is the first month of the year?", "January", "June", "December", "March"],
    ["Your birthday is on 3rd May. You say: „My birthday is on the ___ of May.“", "third", "three", "thirty", "thirdth"],
    ["Twelve plus eight is …", "twenty", "eighteen", "twelve-eight", "thirty"],
    ["„I get up at seven o'clock.“ When does she get up?", "at 7:00", "at 11:00", "at 7:30", "at 17:00"],
    ["How many minutes are in an hour?", "sixty", "sixteen", "a hundred", "thirty"]
  ] },
  { n: 'Which answer fits?', qs: [
    ["„How are you?“", "I'm fine, thanks. And you?", "I'm twelve.", "I'm from Germany.", "It's Monday."],
    ["„Where are you from?“", "I'm from Germany.", "I'm fine.", "I'm at home.", "From the school is me."],
    ["„Thank you very much!“", "You're welcome.", "Yes, please.", "Me too.", "I'm sorry."],
    ["„Would you like some cake?“", "Yes, please!", "Yes, I would like.", "Yes, you are.", "No, I am cake."],
    ["„Can you help me?“", "Sure, what's the problem?", "Yes, I help.", "No, I'm a help.", "Help is good."],
    ["„What's the weather like?“", "It's sunny and warm.", "I like weather.", "It's Tuesday.", "Weather is a word."],
    ["„Sorry, I'm late!“", "That's okay. Come in.", "You're welcome.", "Me too!", "Yes, please."],
    ["„Have a nice weekend!“", "Thanks, you too!", "No, thank you.", "I'm sorry.", "Yes, I have."],
    ["„What time is it?“", "It's half past four.", "It's Tuesday.", "It's sunny.", "It's my watch."],
    ["„How old are you?“", "I'm twelve.", "I'm fine.", "I'm from Hamburg.", "I'm old."],
    ["„Do you like pizza?“", "Yes, I do!", "Yes, I like.", "Yes, I am.", "Yes, it does."],
    ["„Can I borrow your pen?“", "Of course. Here you are.", "Yes, you borrow.", "No, I am a pen.", "Here are you."]
  ] },
  { n: 'Grammar', qs: [
    ['She ___ to school every day.', 'goes', 'go', 'going', 'gone'],
    ['Yesterday we ___ handball.', 'played', 'play', 'plays', 'playing'],
    ['There ___ two cats in the garden.', 'are', 'is', 'am', 'be'],
    ['___ you like pizza?', 'Do', 'Does', 'Are', 'Is'],
    ['My brother ___ like fish.', "doesn't", "don't", "isn't", 'not'],
    ['Look! The baby ___.', 'is sleeping', 'sleeps', 'sleep', 'are sleeping'],
    ['The plural of „child“ is …', 'children', 'childs', 'childes', 'childrens'],
    ['The plural of „mouse“ is …', 'mice', 'mouses', 'mices', 'mousen'],
    ['An elephant is ___ than a dog.', 'bigger', 'more big', 'biggest', 'big'],
    ['This is the ___ day of my life!', 'best', 'goodest', 'better', 'most good'],
    ['Where ___ you yesterday?', 'were', 'was', 'are', 'did'],
    ['This is ___ bag. It belongs to Tom.', "Tom's", 'Toms', 'Tom', 'of Tom'],
    ['I ___ my grandma last weekend.', 'visited', 'visit', 'visits', 'am visiting'],
    ['We ___ go to bed late. It\'s a school day!', "mustn't", "don't must", 'not must', "mustn't to"],
    ["He ___ his homework every afternoon.", "does", "do", "make", "makes"],
    ["___ your sister like horses?", "Does", "Do", "Is", "Has"],
    ["I ___ TV when the phone rang.", "was watching", "watched", "am watching", "watch"],
    ["We didn't ___ to the party.", "go", "went", "goes", "going"],
    ["Can you ___ me, please?", "help", "helping", "helps", "to help"],
    ["There isn't ___ milk in the fridge.", "any", "some", "a", "many"],
    ["How ___ apples do you want?", "many", "much", "more", "lot"],
    ["How ___ is this T-shirt?", "much", "many", "lot", "price"],
    ["My bike is ___ than yours.", "faster", "more fast", "fastest", "fast"],
    ["Football is ___ than tennis for me.", "more exciting", "excitinger", "most exciting", "exciting more"],
    ["Look at those clouds! It ___ rain.", "is going to", "goes to", "will to", "is go"],
    ["She ___ got two brothers.", "has", "have", "is", "does"],
    ["I ___ never been to London.", "have", "has", "am", "did"],
    ["Did you ___ your friend yesterday?", "see", "saw", "seen", "seeing"]
  ] },
  { n: 'UK & London', qs: [
    ['What is the capital of the United Kingdom?', 'London', 'Manchester', 'Dublin', 'Liverpool'],
    ["What colour are London's famous double-decker buses?", 'red', 'blue', 'green', 'yellow'],
    ['Big Ben is the name of a …', 'big bell in a clock tower', 'king', 'bridge', 'park'],
    ['Which river flows through London?', 'the Thames', 'the Rhine', 'the Seine', 'the Danube'],
    ['What money do people use in the UK?', 'pounds', 'euros', 'dollars', 'francs'],
    ['The London Underground is also called …', 'the Tube', 'the Pipe', 'the Hole', 'the Tunnel'],
    ['On which side of the road do people drive in the UK?', 'on the left', 'on the right', 'in the middle', 'on the pavement'],
    ['Who lives in Buckingham Palace?', 'the King', 'the Prime Minister', 'Harry Potter', 'the Mayor'],
    ['Which country is NOT part of the UK?', 'France', 'Scotland', 'Wales', 'England'],
    ['Fish and chips is a typical British …', 'meal', 'drink', 'dance', 'song'],
    ["What is the capital of Scotland?", "Edinburgh", "Glasgow", "London", "Cardiff"],
    ["The flag of the UK is called the …", "Union Jack", "Stars and Stripes", "Red Cross", "Big Flag"],
    ["Which famous wheel can you ride in London?", "the London Eye", "the London Ring", "the Big Wheel Ben", "the Thames Circle"],
    ["Which famous bridge in London can open in the middle?", "Tower Bridge", "London Bridge", "Golden Gate Bridge", "Brooklyn Bridge"],
    ["What is the capital of Wales?", "Cardiff", "Edinburgh", "Belfast", "Bristol"],
    ["Which famous wizard went to school in Scotland in the books?", "Harry Potter", "Gandalf", "Merlin", "Robin Hood"],
    ["What do British people often say when they meet: „Lovely ___, isn't it?“", "weather", "water", "wetter", "winter"],
    ["What do British pupils often have to wear at school?", "a school uniform", "a costume", "a tracksuit", "pyjamas"]
  ] },
  { n: 'Sports & Hobbies', qs: [
    ['How many players of one team are on the court in handball?', 'seven', 'five', 'eleven', 'six'],
    ['In football, the player in the goal is the …', 'goalkeeper', 'striker', 'referee', 'coach'],
    ['The person who makes sure everybody follows the rules is the …', 'referee', 'fan', 'captain', 'goalie'],
    ['I ___ handball on Tuesdays.', 'play', 'do', 'go', 'make'],
    ['I ___ swimming every weekend.', 'go', 'play', 'make', 'do'],
    ['If the score is 2:2, the match is a …', 'draw', 'win', 'loss', 'goal'],
    ['At a dance show, the dancers perform on a …', 'stage', 'pitch', 'court', 'pool'],
    ['A team trains with its …', 'coach', 'cook', 'teacher', 'driver'],
    ['Before a match you should …', 'warm up', 'go to bed', 'eat a lot', 'look away'],
    ["In handball you throw the ball with your …", "hands", "feet", "head", "knees"],
    ["The place where you play football is called a …", "pitch", "pool", "track", "stage"],
    ["The place where you play handball is called a …", "court", "pitch", "lake", "ring"],
    ["What is the English word for „Trainer“ in a team?", "coach", "trainer shoe", "teacher", "boss"],
    ["„We won the match 25:20.“ That means we …", "were better", "lost", "played a draw", "didn't play"],
    ["Which hobby is NOT a sport?", "reading", "swimming", "running", "dancing"],
    ["What do fans do in the stadium?", "cheer", "sleep", "cook", "swim"],
    ["I'm good ___ handball.", "at", "in", "on", "for"]
  ] },
  { n: 'Food & Drink', qs: [
    ['What are „Pommes“ called in British English?', 'chips', 'crisps', 'cookies', 'pancakes'],
    ['What are „Kartoffelchips“ called in the UK?', 'crisps', 'chips', 'biscuits', 'crumbs'],
    ['Which one is a vegetable?', 'carrot', 'apple', 'cherry', 'banana'],
    ['Which one is NOT a drink?', 'sandwich', 'juice', 'water', 'lemonade'],
    ['How do you order politely in a café?', "I'd like a hot chocolate, please.", 'Give me hot chocolate.', 'Hot chocolate now!', 'I want hot chocolate, you.'],
    ['You want to pay in a restaurant. You say: „Can I have the ___, please?“', 'bill', 'money', 'menu', 'table'],
    ['A typical English breakfast has …', 'eggs and bacon', 'sushi', 'pizza', 'ice cream'],
    ['What do many British people drink in the afternoon?', 'tea', 'cola', 'milkshakes', 'hot water'],
    ["What do you call a „Brötchen“ in English?", "roll", "bread cake", "bun-bun", "biscuit"],
    ["What is a „biscuit“ in German?", "Keks", "Brötchen", "Kuchen", "Brezel"],
    ["Which one is a fruit?", "strawberry", "potato", "onion", "cucumber"],
    ["„Could I have some more water, please?“ – „___.“", "Of course. Here you are.", "No, thank you.", "I'm thirsty.", "Water is wet."],
    ["Which meal do you eat in the evening?", "dinner", "breakfast", "brunch", "snack time"],
    ["„I'm thirsty.“ What do you need?", "something to drink", "something to read", "a jacket", "a nap"],
    ["Sugar tastes …", "sweet", "salty", "sour", "bitter"],
    ["Lemons taste …", "sour", "sweet", "salty", "spicy"]
  ] },
  { n: 'Animals & Nature', qs: [
    ['Which animal is the fastest on land?', 'cheetah', 'elephant', 'turtle', 'cow'],
    ['A baby dog is a …', 'puppy', 'kitten', 'calf', 'chick'],
    ['A baby cat is a …', 'kitten', 'puppy', 'foal', 'lamb'],
    ['Owls are usually awake …', 'at night', 'in the morning', 'at lunchtime', 'never'],
    ['Which animal can fly?', 'eagle', 'horse', 'snake', 'cow'],
    ['Which season comes after summer?', 'autumn', 'winter', 'spring', 'June'],
    ['When it is very cold, water turns into …', 'ice', 'steam', 'sand', 'fire'],
    ['Which month is the shortest?', 'February', 'January', 'March', 'August'],
    ['Bees make …', 'honey', 'milk', 'jam', 'butter'],
    ["A baby sheep is a …", "lamb", "calf", "puppy", "foal"],
    ["Which animal lives in the sea?", "dolphin", "squirrel", "camel", "parrot"],
    ["Which animal has a very long neck?", "giraffe", "zebra", "lion", "hippo"],
    ["What colour are most leaves in summer?", "green", "red", "brown", "blue"],
    ["Which month comes after April?", "May", "March", "June", "August"],
    ["When does it often snow?", "in winter", "in summer", "in July", "in spring"],
    ["Birds build …", "nests", "houses", "caves", "webs"],
    ["Spiders make …", "webs", "nests", "honey", "holes"]
  ] },
  { n: 'Opposites', qs: [
    ['The opposite of „big“ is …', 'small', 'tall', 'long', 'fat'],
    ['The opposite of „early“ is …', 'late', 'soon', 'fast', 'never'],
    ['The opposite of „cheap“ is …', 'expensive', 'free', 'poor', 'small'],
    ['The opposite of „always“ is …', 'never', 'often', 'sometimes', 'usually'],
    ['The opposite of „arrive“ is …', 'leave', 'come', 'stay', 'reach'],
    ['The opposite of „easy“ is …', 'difficult', 'simple', 'light', 'quick'],
    ['The opposite of „remember“ is …', 'forget', 'remind', 'learn', 'think'],
    ['The opposite of „loud“ is …', 'quiet', 'slow', 'bright', 'short'],
    ['The opposite of „win“ is …', 'lose', 'miss', 'play', 'score'],
    ["The opposite of „old“ (a car) is …", "new", "young", "small", "nice"],
    ["The opposite of „old“ (a person) is …", "young", "new", "little", "fresh"],
    ["The opposite of „open“ is …", "closed", "empty", "off", "down"],
    ["The opposite of „buy“ is …", "sell", "pay", "spend", "shop"],
    ["The opposite of „question“ is …", "answer", "problem", "sentence", "word"],
    ["The opposite of „inside“ is …", "outside", "upside", "beside", "downside"],
    ["The opposite of „heavy“ is …", "light", "thin", "soft", "weak"],
    ["The opposite of „noisy“ is …", "quiet", "slow", "dark", "empty"]
  ] }
];

/* ---------- Exit Game (Marla): Räume mit je 4 Rätseln, jedes Rätsel gibt eine Code-Ziffer ---------- */
// type: choice (erste Antwort richtig) | type (eintippen, ok = erlaubte Antworten) | listen (Text wird nur vorgelesen, dann choice)
const ESCAPE = [
  { t: 'Locked in the classroom', d: 'Nach dem Unterricht eingeschlossen!', img: 'classroom',
    intro: "After the English lesson you fall asleep in the classroom. When you wake up, the door is locked! Mrs Taylor left four clues. Find the secret code before the caretaker goes home.",
    de: 'Du bist nach dem Unterricht eingeschlafen und die Tür ist zu. Löse die vier Rätsel, sammle die Code-Ziffern und öffne das Schloss!',
    puzzles: [
      { type: 'listen', say: "Hello, this is Mr Jones, the caretaker. I'm going home at six o'clock. If you need help, look for the first clue under the teacher's desk.", q: 'Where is the first clue?', a: ["under the teacher's desk", 'on the board', 'in the bin', 'behind the door'], hint: 'Hör auf das Ende der Nachricht: „look for the first clue …“' },
      { type: 'type', story: 'Under the desk you find a note with a riddle:', q: 'I have pages and a cover. You can read me, and you need me in every lesson. What am I?', ok: ['book', 'a book', 'schoolbook', 'textbook'], hint: 'Es ist auf Deutsch ein „Buch“.' },
      { type: 'choice', story: 'Inside the book there is a sentence with a mistake:', q: '„Yesterday Mrs Taylor go to London.“ Which word is wrong?', a: ['go', 'Yesterday', 'London', 'Taylor'], hint: '„Yesterday“ = Vergangenheit. Welches Verb müsste dann in der Vergangenheit stehen?' },
      { type: 'type', story: 'The last clue is written on the board, but the letters are mixed up:', q: 'R – O – O – D', ok: ['door'], hint: 'Da willst du raus! Auf Deutsch: Tür.' }
    ] },
  { t: 'Race at the station', d: 'Erwisch den Zug nach Oxford!', img: 'station',
    intro: "You are at a big train station in London. Your train to Oxford leaves soon, but your ticket is in a locked box! Find the code before the train leaves.",
    de: 'Dein Ticket liegt in einer verschlossenen Box. Löse die Rätsel am Bahnhof und knacke das Zahlenschloss, bevor der Zug fährt!',
    puzzles: [
      { type: 'listen', say: "Attention, please. The train to Oxford leaves from platform four at twenty past ten. Platform four.", q: 'Which platform does the train to Oxford leave from?', a: ['four', 'fourteen', 'forty', 'two'], hint: 'Die Durchsage nennt das Gleis zweimal.' },
      { type: 'type', story: 'You look at the big clock. It is ten o\'clock now. The train leaves at twenty past ten.', q: 'How many minutes do you have? (Schreib die Zahl als englisches Wort.)', ok: ['twenty', '20'], hint: 'Von 10:00 bis 10:20 Uhr …' },
      { type: 'choice', story: 'You read a sign at the ticket office:', q: '„Tickets to Oxford: Adults £12. Children half price.“ How much is a child ticket?', a: ['£6', '£12', '£24', '£2'], hint: '„half price“ = halber Preis.' },
      { type: 'choice', story: 'You can\'t find platform four. You want to ask a guard politely.', q: 'What do you say?', a: ['Excuse me, where is platform four, please?', 'Where platform four?', 'Hey you, platform four!', 'Excuse me, where are platform four?'], hint: 'Höflich fragen: „Excuse me, … please?“ – und „platform“ ist Einzahl.' }
    ] },
  { t: "Paula's lost diary", d: 'Finde Paulas Tagebuch im alten Schloss', img: 'castle',
    intro: "Paula lost her diary in an old castle! The diary is in a treasure chest with a lock. Paula remembers some clues. Help her find the code!",
    de: 'Paulas Tagebuch liegt in einer Schatztruhe im Schloss. Hilf ihr, den Code zu finden!',
    puzzles: [
      { type: 'listen', say: "Hmm, I think the chest is in the room with lots of books. Yes, I'm sure. It's next to the big window.", q: 'Where is the treasure chest?', a: ['in the library, next to the window', 'in the kitchen, next to the door', 'in the bedroom, under the bed', 'in the garden, behind a tree'], hint: '„the room with lots of books“ – wie heißt so ein Raum?' },
      { type: 'type', story: 'On the chest there is a riddle:', q: 'What has hands but cannot clap?', ok: ['clock', 'a clock', 'watch', 'a watch'], hint: 'Es hat Zeiger („hands“) und zeigt dir die Zeit.' },
      { type: 'type', story: 'A second note says:', q: 'The magic word is the opposite of „dark“.', ok: ['light', 'bright'], hint: 'Das Gegenteil von dunkel …' },
      { type: 'type', story: 'The last page of an old notebook says:', q: '„Last summer Paula (swim) in the lake.“ Type the correct form of „swim“.', ok: ['swam'], hint: '„swim“ ist unregelmäßig: swim – ___ – swum.' }
    ] }
];
