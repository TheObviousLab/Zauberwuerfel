const lessons=[
 {name:'Blume',title:'Die weiße Blume',
 intro:'Bring die vier weißen Kanten nach oben, rund um die gelbe Mitte.',
 tip:'Eine Kante hat zwei Farben. Die vier weißen Kanten sind deine Blütenblätter!',
 real:[
 'Halte die gelbe Mitte oben. Such eine weiße Kante. Das ist ein Stein mit zwei Farben, keine Ecke.',
 'Zeigt Weiß nach unten? Halte die Kante vorne unten. Dreh die Vorderseite eine halbe Runde. Zeigt Weiß in der mittleren Reihe zu dir? Dreh die Seite links oder rechts davon so, dass die Kante nach oben wandert.',
 'Zeigt Weiß in der unteren oder oberen Reihe zu dir? Dreh die Vorderseite einmal, damit der Stein in die mittlere Reihe kommt.',
 'Ist oben schon ein Blütenblatt im Weg? Dreh vorher die obere Reihe, bis der Platz frei ist. Mach weiter, bis alle vier Blätter da sind.'
 ]},
 {name:'Weißes Kreuz',title:'Das weiße Kreuz',
 intro:'Bring die Blütenblätter nach unten. Die zweite Farbe soll zur Mitte der Seite passen.',
 tip:'Schau auf die zweite Farbe unter jedem Blütenblatt. Sie verrät dir, wohin es gehört.',
 real:[
 'Lass Gelb oben. Such ein weißes Blütenblatt und schau, welche Farbe es an der Seite hat.',
 'Dreh nur die obere Ebene, bis diese Farbe über der gleichen Mitte steht. Grün über Grün, Rot über Rot und so weiter.',
 'Dreh die passende Seite eine halbe Runde. Weiß ist jetzt unten. Wiederhole das mit jedem Blütenblatt.',
 'Schau unter den Würfel. Siehst du ein weißes Kreuz? Auch an den Seiten müssen die Kanten zu den Mitten passen.'
 ]},
 {name:'Weiße Ecken',title:'Die weißen Ecken',
 intro:'Setz die letzte weiße Ecke unten ein. Dann ist die erste Ebene fertig.',
 tip:'Jede Ecke hat drei Farben. Die beiden bunten zeigen dir, zwischen welche Mitten die Ecke gehört.',
 real:[
 'Halte das weiße Kreuz unten. Such oben eine Ecke mit Weiß. Halte die beiden passenden bunten Mitten vorne und rechts.',
 'Dreh die obere Reihe, bis die Ecke vorne rechts oben über ihrem Platz steht.',
 'Weiß zeigt nach rechts? Dreh rechts hoch, oben nach links, rechts runter. Zeigt Weiß zu dir? Dreh oben nach links, rechts hoch, oben nach rechts, rechts runter.',
 'Zeigt Weiß nach oben? Mach die erste Folge, dreh die obere Reihe passend und schau neu. Steckt eine Ecke unten falsch? Halte sie vorne rechts und hol sie mit der ersten Folge hoch. Wiederhole das für alle weißen Ecken.'
 ]},
 {name:'Mittlere Ebene',title:'Die mittlere Ebene',
 intro:'Die grün-rote Kante soll nach rechts zwischen die grüne und die rote Mitte.',
 tip:'Für den mittleren Ring suchst du oben einen Kantenstein ohne Gelb.',
 real:[
 'Weiß bleibt unten. Such oben eine Kante ohne Gelb. Dreh die obere Reihe, bis die Farbe an der Seite zur Mitte passt. Halte diese Seite vorne.',
 'Die Farbe oben verrät, ob die Kante nach rechts oder links gehört. Nach rechts? Mach die acht Züge aus dieser Stufe.',
 'Nach links? Dreh oben nach rechts, links hoch, oben nach links, links runter. Dann oben nach links, vorne im Uhrzeigersinn, oben nach rechts, vorne zurück.',
 'Fehlt oben eine passende Kante? Setz mit der Folge eine andere Kante an die falsche Stelle in der Mitte. Die gesuchte Kante kommt dabei nach oben. Schau neu.'
 ]},
 {name:'Gelbes Kreuz',title:'Das gelbe Kreuz',
 intro:'Mach aus dem gelben Strich ein Kreuz. Die Ecken können noch warten.',
 tip:'Schau für das Kreuz nur auf die Mitte und die vier Kanten oben.',
 real:[
 'Halte Gelb oben. Schau genau von oben hin. Für diesen Schritt zählen die gelben Ecken nicht.',
 'Siehst du einen gelben Strich? Halte ihn quer, von links nach rechts. Mach die sechs Züge aus dieser Stufe.',
 'Siehst du einen Winkel? Halte seine Arme nach links und nach hinten. Mach die Folge einmal, prüfe den Strich und mach die Folge mit dem Strich quer noch einmal.',
 'Siehst du nur den Punkt in der Mitte? Mach die Folge einmal und schau neu. Ist das Kreuz schon da, bist du fertig.'
 ]},
 {name:'Kanten ordnen',title:'Kanten ordnen',
 intro:'Tausch die beiden Kanten vorne und links. Dann passt das gelbe Kreuz zu allen vier Seiten.',
 tip:'Die Farbe unter jedem gelben Arm soll zur Mitte dieser Seite passen.',
 real:[
 'Dreh die obere Reihe, bis an mindestens zwei Seiten die obere Kante zur Mitte passt. Passen alle vier, geht es gleich weiter.',
 'Liegen zwei passende Seiten nebeneinander? Halte den ganzen Würfel so, dass sie rechts und hinten sind. Gelb bleibt oben.',
 'Mach die Folge aus dieser Stufe. Der letzte Dreh oben gehört dazu.',
 'Liegen die beiden passenden Seiten gegenüber? Mach die Folge einmal. Dreh die obere Reihe, bis du ein passendes Paar nebeneinander findest. Starte damit neu.'
 ]},
 {name:'Ecken ordnen',title:'Ecken ordnen',
 intro:'Bring jede Ecke an ihren Platz. Das gelbe Feld darf noch zur Seite zeigen.',
 tip:'Die drei Farben der Ecke müssen zu den drei Mitten rundherum passen.',
 real:[
 'Lass das gelbe Kreuz oben. Such eine Ecke, deren drei Farben zu den drei Mitten rundherum passen. Es ist egal, wohin Gelb zeigt.',
 'Passt eine? Halte sie vorne rechts oben. Mach die acht Züge aus dieser Stufe. Die eine Ecke bleibt am Platz, die anderen drei tauschen.',
 'Prüfe wieder. Falls nötig, mach die Folge noch einmal mit derselben Ecke vorne rechts.',
 'Passt keine? Mach die Folge einmal und such neu. Passen alle vier, fehlt nur noch das Drehen.'
 ]},
 {name:'Ecken drehen',title:'Ecken drehen',
 intro:'Dreh die letzten gelben Ecken nach oben. Halte den Würfel dabei immer gleich.',
 tip:'Unten ist kurz alles durcheinander. Mach immer alle vier Züge fertig!',
 real:[
 'Halte eine verdrehte gelbe Ecke vorne rechts oben. Ab jetzt darfst du den ganzen Würfel nicht mehr umdrehen.',
 'Die vier Züge sind rechts runter, unten nach links, rechts hoch, unten nach rechts. Mach immer alle vier. Wiederhole sie, bis Gelb an dieser Ecke oben ist.',
 'Dreh nur die obere Reihe, bis die nächste verdrehte Ecke vorne rechts oben ist. Wiederhole dort die vier Züge, bis auch hier Gelb oben ist. Unten sieht es zwischendurch durcheinander aus. Das gehört dazu!',
 'Wenn oben alles gelb ist, dreh die obere Reihe, bis auch die Seiten passen. Geschafft!'
 ]}
];
const moveWords={R:'Dreh die rechte Seite nach oben.',"R'":'Dreh die rechte Seite nach unten.',L:'Dreh die linke Seite nach unten.',"L'":'Dreh die linke Seite nach oben.',U:'Dreh die obere Reihe nach links.',"U'":'Dreh die obere Reihe nach rechts.',D:'Dreh die untere Reihe nach rechts.',"D'":'Dreh die untere Reihe nach links.',F:'Dreh die Vorderseite im Uhrzeigersinn.',"F'":'Dreh die Vorderseite gegen den Uhrzeigersinn.',B:'Schau auf die Rückseite. Dreh die blaue Seite im Uhrzeigersinn.',"B'":'Schau auf die Rückseite. Dreh die blaue Seite gegen den Uhrzeigersinn.',F2:'Dreh die Vorderseite eine halbe Runde.',B2:'Dreh die blaue Seite hinten eine halbe Runde.',R2:'Dreh die rechte Seite eine halbe Runde.',L2:'Dreh die linke Seite eine halbe Runde.',U2:'Dreh die obere Reihe eine halbe Runde.'};
const goals=[
  'Die vier weißen Blütenblätter berühren die gelbe Mitte. Jede Kante hat zwei Farben.',
  'Unten ist ein weißes Kreuz. Die zweite Farbe jeder Kante passt zur seitlichen Mitte.',
  'Unten ist alles weiß. Schau auch auf die vier Seiten. Die unterste Reihe passt jeweils zur Mitte.',
  'Die beiden unteren Reihen jeder Seite haben jetzt die gleiche Farbe wie ihre Mitte.',
  'Vier gelbe Kanten bilden oben ein Kreuz. Schau nur auf die Kanten und die Mitte.',
  'Das Kreuz ist oben. Auch die vier Seitenfarben seiner Kanten passen zu den Mitten.',
  'Die Farben jeder Ecke passen zu den drei Mitten rundherum. Gelb kann zur Seite zeigen.',
  'Schau dir alle sechs Seiten an. Jede hat nur noch eine Farbe!'
];
