const catalogo=(()=>{const db={"version":1,"grupos":["Brazos","Hombros","Pecho","Espalda","Piernas","Glúteos","Abdomen"],"material":{"banco":"Banco de press con soportes","mancuernas":"Mancuernas","barra":"Barra y discos","alta":"Polea alta para espalda","baja":"Polea baja de tracción","dominadas":"Barra de dominadas","triceps":"Polea para tríceps","silla":"Silla estable sin ruedas","pared":"Pared","botellas":"Botellas","mochila":"Mochila","escalon":"Escalón fijo","palo":"Palo ligero","rack":"Soportes de sentadilla","inclinado":"Banco inclinado","declinado":"Banco declinado","predicador":"Banco predicador","doble":"Doble polea","z":"Barra Z","paralelas":"Barras paralelas","t":"Barra T","romano":"Banco romano","tobillo":"Tobillera de polea","espaldera":"Espaldera","abdominal":"Banco abdominal específico","prensa":"Prensa inclinada","hack":"Máquina de sentadilla hack","curl":"Máquina de bíceps","lateral":"Máquina de elevaciones laterales","pec":"Máquina de aperturas","inversa":"Máquina de aperturas inversas","trapecio":"Máquina de encogimientos","extension":"Extensión de rodilla en máquina","tumbado":"Curl femoral tumbado en máquina","pie":"Curl femoral de pie en máquina","sentado":"Curl femoral sentado en máquina","aductor":"Máquina de aductores","gemelo":"Máquina de gemelos de pie","burro":"Máquina de gemelos con tronco inclinado","soleo":"Máquina de gemelos sentado","cadera":"Máquina de extensión de cadera","abpie":"Máquina de abducción de pie","absentado":"Máquina de abducción sentada","abd":"Máquina de abdominales","giro":"Máquina de rotación de tronco"},"perfiles":{"Casa":["banco","mancuernas","barra","alta","baja","dominadas","triceps"],"Sin equipo":[],"Objetos de casa":["silla","pared","botellas","mochila","escalon","palo"],"Gimnasio":["banco","mancuernas","barra","alta","baja","dominadas","triceps","silla","pared","botellas","mochila","escalon","palo","rack","inclinado","declinado","predicador","doble","z","paralelas","t","romano","tobillo","espaldera","abdominal","prensa","hack","curl","lateral","pec","inversa","trapecio","extension","tumbado","pie","sentado","aductor","gemelo","burro","soleo","cadera","abpie","absentado","abd","giro"]},"ejercicios":[{"id":"D008","pagina":8,"grupo":"Brazos","nombre":"Curl con mancuernas","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D009","pagina":9,"grupo":"Brazos","nombre":"Curl concentrado","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D010","pagina":10,"grupo":"Brazos","nombre":"Curl martillo","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D011","pagina":11,"grupo":"Brazos","nombre":"Curl en polea baja","material":["baja"],"origen":"Lámina","piloto":null},{"id":"D012","pagina":12,"grupo":"Brazos","nombre":"Curl en polea alta","material":["doble"],"origen":"Lámina","piloto":null},{"id":"D013","pagina":13,"grupo":"Brazos","nombre":"Curl con barra","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D014","pagina":14,"grupo":"Brazos","nombre":"Curl en máquina","material":["curl"],"origen":"Lámina","piloto":null},{"id":"D015","pagina":15,"grupo":"Brazos","nombre":"Curl en banco predicador","material":["predicador","barra"],"origen":"Lámina","piloto":null},{"id":"D016","pagina":16,"grupo":"Brazos","nombre":"Curl inverso","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D017","pagina":17,"grupo":"Brazos","nombre":"Extensión de muñecas","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D018","pagina":18,"grupo":"Brazos","nombre":"Flexión de muñecas","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D019","pagina":19,"grupo":"Brazos","nombre":"Extensión de tríceps en polea","material":["triceps"],"origen":"Lámina","piloto":null},{"id":"D020","pagina":20,"grupo":"Brazos","nombre":"Extensión con agarre invertido","material":["triceps"],"origen":"Lámina","piloto":null},{"id":"D021","pagina":21,"grupo":"Brazos","nombre":"Extensión unilateral invertida","material":["triceps"],"origen":"Lámina","piloto":null},{"id":"D022","pagina":22,"grupo":"Brazos","nombre":"Extensión de tríceps con barra","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D023","pagina":23,"grupo":"Brazos","nombre":"Extensión de tríceps con mancuernas","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D024","pagina":24,"grupo":"Brazos","nombre":"Extensión sobre la cabeza a una mano","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D025","pagina":25,"grupo":"Brazos","nombre":"Extensión sentada con mancuerna","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D026","pagina":26,"grupo":"Brazos","nombre":"Extensión sentada con barra Z","material":["banco","z"],"origen":"Lámina","piloto":null},{"id":"D027","pagina":27,"grupo":"Brazos","nombre":"Patada de tríceps","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D028","pagina":28,"grupo":"Brazos","nombre":"Fondos de tríceps","material":["paralelas"],"origen":"Lámina","piloto":null},{"id":"D030","pagina":30,"grupo":"Hombros","nombre":"Press tras nuca","material":["barra","rack"],"origen":"Lámina","piloto":null},{"id":"D031","pagina":31,"grupo":"Hombros","nombre":"Press frontal","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D032","pagina":32,"grupo":"Hombros","nombre":"Press con mancuernas","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D033","pagina":33,"grupo":"Hombros","nombre":"Press unilateral","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D034","pagina":34,"grupo":"Hombros","nombre":"Elevaciones laterales","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D036","pagina":36,"grupo":"Hombros","nombre":"Elevaciones posteriores con tronco inclinado","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D037","pagina":37,"grupo":"Hombros","nombre":"Elevaciones frontales","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D038","pagina":38,"grupo":"Hombros","nombre":"Elevación lateral tumbado","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D039","pagina":39,"grupo":"Hombros","nombre":"Elevación lateral en polea baja","material":["baja"],"origen":"Lámina","piloto":null},{"id":"D040","pagina":40,"grupo":"Hombros","nombre":"Elevación frontal en polea baja","material":["baja"],"origen":"Lámina","piloto":null},{"id":"D041","pagina":41,"grupo":"Hombros","nombre":"Elevación posterior en polea baja","material":["baja"],"origen":"Lámina","piloto":null},{"id":"D042","pagina":42,"grupo":"Hombros","nombre":"Elevación frontal con una mancuerna","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D043","pagina":43,"grupo":"Hombros","nombre":"Elevación frontal con barra","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D044","pagina":44,"grupo":"Hombros","nombre":"Remo vertical","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D045","pagina":45,"grupo":"Hombros","nombre":"Elevación lateral en máquina","material":["lateral"],"origen":"Lámina","piloto":null},{"id":"D046","pagina":46,"grupo":"Hombros","nombre":"Aperturas inversas en máquina","material":["inversa"],"origen":"Lámina","piloto":null},{"id":"D048","pagina":48,"grupo":"Pecho","nombre":"Press de banca","material":["banco","barra"],"origen":"Lámina","piloto":4},{"id":"D050","pagina":50,"grupo":"Pecho","nombre":"Press con agarre estrecho","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D051","pagina":51,"grupo":"Pecho","nombre":"Press inclinado","material":["barra","inclinado"],"origen":"Lámina","piloto":null},{"id":"D052","pagina":52,"grupo":"Pecho","nombre":"Press declinado","material":["barra","declinado"],"origen":"Lámina","piloto":null},{"id":"D053","pagina":53,"grupo":"Pecho","nombre":"Flexiones","material":[],"origen":"Lámina","piloto":5},{"id":"D054","pagina":54,"grupo":"Pecho","nombre":"Fondos en paralelas","material":["paralelas"],"origen":"Lámina","piloto":10},{"id":"D055","pagina":55,"grupo":"Pecho","nombre":"Press con mancuernas en banco","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D056","pagina":56,"grupo":"Pecho","nombre":"Aperturas con mancuernas","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D057","pagina":57,"grupo":"Pecho","nombre":"Press inclinado con mancuernas","material":["inclinado","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D058","pagina":58,"grupo":"Pecho","nombre":"Aperturas inclinadas","material":["inclinado","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D059","pagina":59,"grupo":"Pecho","nombre":"Aperturas en máquina","material":["pec"],"origen":"Lámina","piloto":null},{"id":"D060","pagina":60,"grupo":"Pecho","nombre":"Cruces en polea","material":["doble"],"origen":"Lámina","piloto":null},{"id":"D061","pagina":61,"grupo":"Pecho","nombre":"Pullover con mancuerna","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D062","pagina":62,"grupo":"Pecho","nombre":"Pullover con barra","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D064","pagina":64,"grupo":"Espalda","nombre":"Dominadas","material":["dominadas"],"origen":"Lámina","piloto":6},{"id":"D066","pagina":66,"grupo":"Espalda","nombre":"Dominadas supinas","material":["dominadas"],"origen":"Lámina","piloto":null},{"id":"D067","pagina":67,"grupo":"Espalda","nombre":"Jalón al pecho","material":["alta"],"origen":"Lámina","piloto":null},{"id":"D068","pagina":68,"grupo":"Espalda","nombre":"Jalón tras nuca","material":["alta"],"origen":"Lámina","piloto":null},{"id":"D069","pagina":69,"grupo":"Espalda","nombre":"Jalón con agarre estrecho","material":["alta"],"origen":"Lámina","piloto":null},{"id":"D070","pagina":70,"grupo":"Espalda","nombre":"Jalón con brazos extendidos","material":["alta"],"origen":"Lámina","piloto":null},{"id":"D071","pagina":71,"grupo":"Espalda","nombre":"Remo sentado","material":["baja"],"origen":"Lámina","piloto":8},{"id":"D072","pagina":72,"grupo":"Espalda","nombre":"Remo unilateral con mancuerna","material":["banco","mancuernas"],"origen":"Lámina","piloto":null},{"id":"D073","pagina":73,"grupo":"Espalda","nombre":"Remo inclinado","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D074","pagina":74,"grupo":"Espalda","nombre":"Remo con barra T","material":["t"],"origen":"Lámina","piloto":null},{"id":"D075","pagina":75,"grupo":"Espalda","nombre":"Peso muerto con piernas rígidas","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D076","pagina":76,"grupo":"Espalda","nombre":"Peso muerto","material":["barra"],"origen":"Lámina","piloto":2},{"id":"D078","pagina":78,"grupo":"Espalda","nombre":"Peso muerto sumo","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D079","pagina":79,"grupo":"Espalda","nombre":"Extensión de espalda","material":["romano"],"origen":"Lámina","piloto":null},{"id":"D080","pagina":80,"grupo":"Espalda","nombre":"Remo vertical","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D081","pagina":81,"grupo":"Espalda","nombre":"Encogimientos con barra","material":["barra"],"origen":"Lámina","piloto":null},{"id":"D082","pagina":82,"grupo":"Espalda","nombre":"Encogimientos con mancuernas","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D083","pagina":83,"grupo":"Espalda","nombre":"Encogimientos en máquina","material":["trapecio"],"origen":"Lámina","piloto":null},{"id":"D085","pagina":85,"grupo":"Piernas","nombre":"Sentadilla con mancuernas","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D086","pagina":86,"grupo":"Piernas","nombre":"Sentadilla","material":["barra","rack"],"origen":"Lámina","piloto":1},{"id":"D088","pagina":88,"grupo":"Piernas","nombre":"Sentadilla frontal","material":["barra","rack"],"origen":"Lámina","piloto":null},{"id":"D089","pagina":89,"grupo":"Piernas","nombre":"Sentadilla de potencia","material":["barra","rack"],"origen":"Lámina","piloto":null},{"id":"D090","pagina":90,"grupo":"Piernas","nombre":"Prensa inclinada","material":["prensa"],"origen":"Lámina","piloto":9},{"id":"D091","pagina":91,"grupo":"Piernas","nombre":"Sentadilla hack","material":["hack"],"origen":"Lámina","piloto":null},{"id":"D092","pagina":92,"grupo":"Piernas","nombre":"Extensión de rodillas","material":["extension"],"origen":"Lámina","piloto":null},{"id":"D093","pagina":93,"grupo":"Piernas","nombre":"Curl femoral tumbado","material":["tumbado"],"origen":"Lámina","piloto":null},{"id":"D094","pagina":94,"grupo":"Piernas","nombre":"Curl femoral de pie","material":["pie"],"origen":"Lámina","piloto":null},{"id":"D095","pagina":95,"grupo":"Piernas","nombre":"Curl femoral sentado","material":["sentado"],"origen":"Lámina","piloto":null},{"id":"D096","pagina":96,"grupo":"Piernas","nombre":"Buenos días","material":["barra","rack"],"origen":"Lámina","piloto":null},{"id":"D097","pagina":97,"grupo":"Piernas","nombre":"Aducción en polea","material":["baja","tobillo"],"origen":"Lámina","piloto":null},{"id":"D098","pagina":98,"grupo":"Piernas","nombre":"Aducción en máquina","material":["aductor"],"origen":"Lámina","piloto":null},{"id":"D099","pagina":99,"grupo":"Piernas","nombre":"Elevación de talones de pie","material":["gemelo"],"origen":"Lámina","piloto":null},{"id":"D100","pagina":100,"grupo":"Piernas","nombre":"Elevación de talones unilateral","material":["mancuernas","escalon"],"origen":"Lámina","piloto":null},{"id":"D101","pagina":101,"grupo":"Piernas","nombre":"Elevación de talones con tronco inclinado","material":["burro"],"origen":"Lámina","piloto":null},{"id":"D102","pagina":102,"grupo":"Piernas","nombre":"Elevación de talones sentado","material":["soleo"],"origen":"Lámina","piloto":null},{"id":"D103","pagina":103,"grupo":"Piernas","nombre":"Elevación de talones sentado con barra","material":["banco","barra"],"origen":"Lámina","piloto":null},{"id":"D105","pagina":105,"grupo":"Glúteos","nombre":"Zancadas","material":["mancuernas"],"origen":"Lámina","piloto":3},{"id":"D106","pagina":106,"grupo":"Glúteos","nombre":"Patada atrás en polea","material":["baja","tobillo"],"origen":"Lámina","piloto":null},{"id":"D107","pagina":107,"grupo":"Glúteos","nombre":"Extensión de cadera en máquina","material":["cadera"],"origen":"Lámina","piloto":null},{"id":"D108","pagina":108,"grupo":"Glúteos","nombre":"Extensión de cadera en suelo","material":[],"origen":"Lámina","piloto":null},{"id":"D109","pagina":109,"grupo":"Glúteos","nombre":"Puente de glúteos","material":[],"origen":"Lámina","piloto":null},{"id":"D110","pagina":110,"grupo":"Glúteos","nombre":"Abducción en polea","material":["baja","tobillo"],"origen":"Lámina","piloto":null},{"id":"D111","pagina":111,"grupo":"Glúteos","nombre":"Abducción de pie en máquina","material":["abpie"],"origen":"Lámina","piloto":null},{"id":"D112","pagina":112,"grupo":"Glúteos","nombre":"Abducción en suelo","material":[],"origen":"Lámina","piloto":null},{"id":"D113","pagina":113,"grupo":"Glúteos","nombre":"Abducción sentado en máquina","material":["absentado"],"origen":"Lámina","piloto":null},{"id":"D116","pagina":116,"grupo":"Abdomen","nombre":"Flexión abdominal corta","material":[],"origen":"Lámina","piloto":null},{"id":"D117","pagina":117,"grupo":"Abdomen","nombre":"Incorporaciones","material":[],"origen":"Lámina","piloto":null},{"id":"D118","pagina":118,"grupo":"Abdomen","nombre":"Incorporaciones en espaldera","material":["espaldera"],"origen":"Lámina","piloto":null},{"id":"D119","pagina":119,"grupo":"Abdomen","nombre":"Incorporaciones con piernas sobre banco","material":["banco"],"origen":"Lámina","piloto":null},{"id":"D120","pagina":120,"grupo":"Abdomen","nombre":"Incorporaciones en banco inclinado","material":["inclinado"],"origen":"Lámina","piloto":null},{"id":"D121","pagina":121,"grupo":"Abdomen","nombre":"Incorporaciones en banco específico","material":["abdominal"],"origen":"Lámina","piloto":null},{"id":"D122","pagina":122,"grupo":"Abdomen","nombre":"Flexión abdominal en polea alta","material":["alta"],"origen":"Lámina","piloto":null},{"id":"D123","pagina":123,"grupo":"Abdomen","nombre":"Flexión abdominal en máquina","material":["abd"],"origen":"Lámina","piloto":null},{"id":"D124","pagina":124,"grupo":"Abdomen","nombre":"Elevación de piernas en banco inclinado","material":["inclinado"],"origen":"Lámina","piloto":null},{"id":"D125","pagina":125,"grupo":"Abdomen","nombre":"Elevación de piernas","material":[],"origen":"Lámina","piloto":null},{"id":"D126","pagina":126,"grupo":"Abdomen","nombre":"Elevación de piernas en suspensión","material":["dominadas"],"origen":"Lámina","piloto":7},{"id":"D127","pagina":127,"grupo":"Abdomen","nombre":"Rotación con bastón","material":["palo"],"origen":"Lámina","piloto":null},{"id":"D128","pagina":128,"grupo":"Abdomen","nombre":"Inclinación lateral con mancuerna","material":["mancuernas"],"origen":"Lámina","piloto":null},{"id":"D129","pagina":129,"grupo":"Abdomen","nombre":"Inclinación lateral en banco romano","material":["romano"],"origen":"Lámina","piloto":null},{"id":"D130","pagina":130,"grupo":"Abdomen","nombre":"Rotación de tronco en máquina","material":["giro"],"origen":"Lámina","piloto":null},{"id":"C001","pagina":null,"grupo":"Brazos","nombre":"Curl de bíceps con autorresistencia","material":[],"origen":"Doméstico","piloto":null},{"id":"C002","pagina":null,"grupo":"Brazos","nombre":"Curl martillo con botellas","material":["botellas"],"origen":"Doméstico","piloto":null},{"id":"C003","pagina":null,"grupo":"Brazos","nombre":"Extensión de tríceps contra la pared","material":["pared"],"origen":"Doméstico","piloto":null},{"id":"C004","pagina":null,"grupo":"Hombros","nombre":"Elevación de brazos en Y boca abajo","material":[],"origen":"Doméstico","piloto":null},{"id":"C005","pagina":null,"grupo":"Hombros","nombre":"Elevaciones laterales con botellas","material":["botellas"],"origen":"Doméstico","piloto":null},{"id":"C006","pagina":null,"grupo":"Hombros","nombre":"Deslizamientos de brazos en pared","material":["pared"],"origen":"Doméstico","piloto":null},{"id":"C007","pagina":null,"grupo":"Pecho","nombre":"Presión isométrica entre las palmas","material":[],"origen":"Doméstico","piloto":null},{"id":"C008","pagina":null,"grupo":"Pecho","nombre":"Flexiones contra la pared","material":["pared"],"origen":"Doméstico","piloto":null},{"id":"C009","pagina":null,"grupo":"Pecho","nombre":"Flexiones con rodillas apoyadas","material":[],"origen":"Doméstico","piloto":null},{"id":"C010","pagina":null,"grupo":"Espalda","nombre":"Retracción escapular de pie","material":[],"origen":"Doméstico","piloto":null},{"id":"C011","pagina":null,"grupo":"Espalda","nombre":"Remo inclinado con mochila","material":["mochila"],"origen":"Doméstico","piloto":null},{"id":"C012","pagina":null,"grupo":"Espalda","nombre":"Aperturas en W boca abajo","material":[],"origen":"Doméstico","piloto":null},{"id":"C013","pagina":null,"grupo":"Piernas","nombre":"Sentadilla sin carga","material":[],"origen":"Doméstico","piloto":null},{"id":"C014","pagina":null,"grupo":"Piernas","nombre":"Sentarse y levantarse de una silla","material":["silla"],"origen":"Doméstico","piloto":null},{"id":"C015","pagina":null,"grupo":"Piernas","nombre":"Subida al primer escalón","material":["escalon"],"origen":"Doméstico","piloto":null},{"id":"C016","pagina":null,"grupo":"Glúteos","nombre":"Zancada atrás sin carga","material":[],"origen":"Doméstico","piloto":null},{"id":"C017","pagina":null,"grupo":"Glúteos","nombre":"Extensión de cadera de pie con apoyo","material":["silla"],"origen":"Doméstico","piloto":null},{"id":"C018","pagina":null,"grupo":"Glúteos","nombre":"Puente con marcha alterna","material":[],"origen":"Doméstico","piloto":null},{"id":"C019","pagina":null,"grupo":"Abdomen","nombre":"Plancha sobre antebrazos","material":[],"origen":"Doméstico","piloto":null},{"id":"C020","pagina":null,"grupo":"Abdomen","nombre":"Extensión alterna de brazo y pierna boca arriba","material":[],"origen":"Doméstico","piloto":null},{"id":"C021","pagina":null,"grupo":"Abdomen","nombre":"Marcha sentada en silla","material":["silla"],"origen":"Doméstico","piloto":null}]};
'use strict';
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],O=[0,0,0],PI=Math.PI,
 add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,n)=>a.map(v=>v*n),
 at=(a,b,d)=>add(a,mul(b,d)),mix=(a,b,t)=>at(a,sub(b,a),t),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),
 len=a=>Math.hypot(...a),unit=a=>mul(a,1/(len(a)||1)),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],
 plane=(a,b)=>unit(at(a,b,-dot(a,b))),dir=t=>[0,Math.sin(t),Math.cos(t)],step=t=>t*t*t*(10+t*(-15+6*t));
const pilots=[
[86,'Sentadilla','Piernas','Barra','Cuádriceps y glúteos','Flexión','Extensión','Comprueba el apoyo de los pies y la trayectoria de la barra sobre el centro del pie.',[0,0,.94],2.22,66,'qg'],
[76,'Peso muerto','Espalda','Barra','Glúteos, isquiotibiales y espalda','Descenso','Elevación','Observa la distancia de la barra a las piernas y el movimiento conjunto de rodillas y cadera.',[0,0,.93],2.18,68,'ghl'],
[105,'Zancada estática','Glúteos','Peso corporal','Cuádriceps y glúteos','Descenso','Ascenso','Variante con posición fija. Compara los apoyos y la flexión de las dos piernas.',[0,0,.90],2.1,69,'qg'],
[48,'Press de banca','Pecho','Banco y barra','Pectorales y tríceps','Descenso','Empuje','Comprueba que ambas manos conservan la misma separación y observa los codos al bajar.',[0,-.12,.62],1.85,43,'pt'],
[53,'Flexiones','Pecho','Peso corporal','Pectorales y tríceps','Descenso','Empuje','Examina la línea de los tobillos a los hombros y los cuatro puntos de apoyo.',[0,.82,.39],1.54,76,'pt'],
[64,'Dominada','Espalda','Barra fija','Dorsales y bíceps','Tracción','Descenso','Revisa que las manos sigan ancladas y que la cara pase por detrás de la barra.',[0,-.12,1.19],2.78,136,'lb'],
[126,'Rodillas en suspensión','Abdomen','Barra fija','Abdomen y flexores de cadera','Elevación','Descenso','Compara el recorrido de las rodillas y el desplazamiento de la pelvis desde un lado.',[0,.02,1.1],2.52,68,'a'],
[71,'Remo sentado','Espalda','Polea baja','Dorsales y bíceps','Tracción','Retorno','Comprueba el cable, la posición de los codos y el apoyo de los pies.',[0,.39,.82],1.88,111,'lb'],
[90,'Prensa inclinada','Piernas','Prensa a 45°','Cuádriceps y glúteos','Flexión','Empuje','Comprueba que los pies viajan con la plataforma y la espalda sigue sobre el respaldo.',[0,.08,.77],1.92,71,'qg'],
[54,'Fondos en paralelas','Pecho','Barras paralelas','Tríceps y pectorales','Descenso','Empuje','Revisa los agarres, la inclinación del torso y el recorrido de los codos.',[0,-.06,1.06],2.42,57,'tp']
];
function joint(a,b,l,r,pole){
 let v=sub(b,a),d=len(v),n=unit(v),m=(l*l-r*r+d*d)/(2*d);
 if(d>l+r+.00001||d<Math.abs(l-r))throw Error('Alcance '+d);
 return at(at(a,n,m),plane(pole,n),Math.sqrt(Math.max(0,l*l-m*m)))
}
const ivory=[.82,.86,.81],dark=[.13,.24,.25],metal=[.46,.60,.59],band=[.84,.96,.4],pad=[.23,.38,.38],jointColor=[.52,.65,.6];
function scene(i,t,emit,check=()=>{}){
 let info=list[i],v=info[0],id=alias[v]||v,k=step(t<.5?t*2:2-2*t),H=[0,0,.95],lean=0,hot=g=>info[11].includes(g)?[.99,.36,.19]:ivory;
 const ball=(p,r,c=ivory)=>emit(0,p,X,Y,Z,r,c);
 function seg(a,b,w,h,c=ivory,kind=0,pole=X){
 let v=sub(b,a),z=unit(v),x=plane(Math.abs(dot(z,pole))>.995?Y:pole,z),y=cross(z,x);
 emit(kind,mix(a,b,.5),x,y,z,[w,h,len(v)/2],c)}
 const rod=(a,b,r,c=metal)=>seg(a,b,r,r,c,1),box=(a,b,w,h,c=dark)=>seg(a,b,w,h,c,2);
 function bar(p){
 rod(at(p,X,-.94),at(p,X,.94),.016,metal);
 for(let s of [-1,1]){
 let a=at(p,X,.72*s),r=id===76?.225:.17;
 rod(a,at(a,X,.095*s),r,pad);rod(at(a,X,.062*s),at(a,X,.083*s),r+.003,band);rod(at(a,X,.096*s),at(a,X,.12*s),.052,metal)}}
 const is=(...a)=>a.includes(v), isPilot=pilots.some(q=>q[0]===id);
 const sn=Math.sin,cs=Math.cos,rad=n=>n*PI/180,by=(a,b)=>a+(b-a)*k;
 let tilt=0,twist=0,roll=0,baseLean=0;
 const line=(p,a,l,r,c)=>rod(at(p,a,-l),at(p,a,l),r,c);
 function weight(p,a=X,bottle=false){
  if(bottle){line(p,a,.116,.032,[.22,.72,.76]);rod(at(p,a,.116),at(p,a,.147),.017,band);return}
  line(p,a,.14,.014,metal);
  for(let n of [-1,1]){line(at(p,a,n*.102),a,.03,.072,dark);line(at(p,a,n*.125),a,.006,.073,band)}
 }
 function cable(a,b){
  rod(a,b,.006,band);ball(b,[.036,.036,.036],metal);
  if(b[2]>.1)rod(b,[b[0],b[1],.01],.02,pad)
 }
 function seat(z=.36,y=0,width=.22){
  box([0,y-.20,z],[0,y+.19,z],width,.031,pad);
  for(let n of [-1,1])for(let q of [-1,1])rod([n*(width-.04),y+.14*q,.01],[n*(width-.04),y+.14*q,z],.017,metal)
 }
 function bench(angle,center){
  let p=at(center,dir(angle+PI/2),-.146),a=at(p,dir(angle),-.145),b=at(p,dir(angle),.886);
  box(a,b,.143,.035,pad);
  for(let m of [.08,.87]){let c=mix(a,b,m);rod(c,[0,c[1],.024],.037,dark);line([0,c[1],.025],X,.272,.024,metal)}
 }
 const ground=(p,size=.52)=>{let a=at(p,X,-size),b=at(p,X,size);rod(a,b,.006,metal)};
 let flat=false,prone=false,sit=false,sideLie=false,hipTurn=0;
 if(id===86){lean=.07+.51*k;H=[0,-.035-.252*k,.949-.378*k]}
 if(id===76){lean=.075+1.06*k;H=[0,-.04-.30*k,.953-.309*k]}
 if(id===105){lean=.09+.09*k;H=[0,.03+.065*k,.865-.32*k]}
 if(id===48){H=[0,0,.56];lean=-PI/2;box([0,-.89,.433],[0,.18,.433],.147,.038,pad);
 for(let y of [-.72,.1]){box([0,y,0],[0,y,.41],.035,.035);rod([-.35,y,.023],[.35,y,.023],.023)}}
 if(id===53){let a=Math.asin((.685-.46*k-.16)/1.43);lean=PI/2-a;H=at([0,.075,.16],dir(lean),.88)}
 if(id===64||id===126){lean=id===64?.045+.1*k:.035;H=at([0,-.115-(id===64?.07*k:0),1.535+(id===64?.49*k:0)],dir(lean),-.55);rod([-.68,0,2.15],[.68,0,2.15],.022);for(let s of [-1,1])rod([s*.64,0,2.15],[s*.64,0,2.42],.03,dark)}
 if(id===71){H=[0,0,.49];lean=.1-.17*k;box([0,-.28,.36],[0,.47,.36],.17,.045,pad);box([0,-.08,0],[0,-.08,.32],.15,.12);box([0,1.19,.01],[0,1.19,1.22],.19,.055);let grip=[0,.675-.49*k,1.01-.132*k];rod(at(grip,X,-.18),at(grip,X,.18),.018);rod(grip,[0,1.16,.65],.006,band);rod([-.07,1.12,.65],[.07,1.12,.65],.06)}
 let ramp=dir(.785398),toe=dir(-.785398),travel=.86-.37*k;
 if(id===90){H=[0,0,.425];lean=-.785398;box(at(H,ramp,-.13),at(at(H,ramp,-.13),toe,.86),.215,.034,pad);box([0,-.22,.295],[0,.18,.295],.19,.034,pad);
 let board=at(at(H,ramp,travel+.13),toe,.045);box(at(board,toe,-.245),at(board,toe,.245),.34,.045);
 for(let s of [-1,1]){let rail=at(at(H,X,s*.36),toe,-.116);rod(rail,at(rail,ramp,1.28),.026);rod(at(rail,ramp,travel+.07),at(rail,ramp,travel+.2),.052,band);box([s*.36,-.24,.03],[s*.36,.95,.03],.035,.03);rod(rail,[s*.36,rail[1],0],.035);rod(at(rail,ramp,1.2),[s*.36,at(rail,ramp,1.2)[1],0],.035)}}
 if(id===54){lean=.16+.25*k;H=at([0,.06+.145*k,1.834-.345*k],dir(lean),-.55);for(let s of [-1,1]){rod([s*.30,-.39,1.19],[s*.30,.46,1.19],.023);rod([s*.30,.45,.02],[s*.30,.45,1.19],.036,dark);rod([s*.30,-.44,.032],[s*.30,.59,.032],.032,dark)}}
  const chair=is(8,9,14,15,17,18,24,25,26,30,32,33,45,46,59,67,68,69,92,95,98,102,103,113,123,127,130,221);
 if(chair){sit=true;H=[0,0,.502];seat();if(is(9,14,15,17,18))lean=is(9,17,18)?.62:.32}
 if(is(22,23,38,51,52,55,56,57,58,61,62,120,121,124)){
 flat=true;lean=-PI/2+(is(51,57,58)?.50:is(52,120,121,124)?-.24:0);
 H=[0,0,is(52,120,121,124)?.69:.56];baseLean=lean;bench(lean,H);
 if(is(120,121))lean+=.93*k;
 }
 if(is(27,36,41,72,73,74,101,211)){lean=is(72,27)?1.21:is(101)?1.28:.89;H=[0,-.145,.875]}
 if(is(75,96)){lean=.05+1.23*k;H=[0,-.033-.226*k,.95-.116*k]}
 if(is(79,129)){
 H=[0,0,.772];lean=is(79)?1.72-.93*k:.43;tilt=v===129?.39-.75*k:0;
 box([0,-.46,.16],[0,-.035,.702],.141,.053,pad);line([0,-.505,.176],X,.24,.048,dark)
 }
 if(is(44,80))lean=.035;
 if(is(28)){H=[0,.304,.58-.212*k];lean=-.08;seat(.435,0);seat(.42,1.04)}
 if(is(63,67,68,69)){lean=-.105}
 if(is(93,108,109,112,116,117,118,119,125,204,212,218,219,220,209)){
 H=[0,0,.132];lean=-PI/2;
 if(is(93,204,212)){prone=true;lean=PI/2;if(v===93){H=[0,0,.588];box([0,-.42,.438],[0,.85,.438],.165,.038,pad);rod([0,0,0],[0,0,.43],.04)}}
 if(is(116,117,118,119)){lean+=k*(v===116?.36:1.04);if(v===119)seat(.42,.55)}
 if(is(109,218)){lean=-PI/2-.49*(v===218?1:k);H=[0,-.55, .136];H=at(H,dir(lean),-.55)}
 if(is(108)){lean=PI/2;H=[0,0,.534]}
 if(is(219,209)){lean=PI/2-(v===219?.17:.38-.24*k);H=v===219?at([0,.086,.164],dir(lean),.88):at([0,0,.06],dir(lean),.445)}
 }
 if(is(112,38)){sideLie=true;roll=PI/2;lean=0;H=[0,0,v===38?.683:.216];if(v===38){box([0,-.61,.426],[0,.90,.426],.154,.035,pad);for(let n of [-.5,.75])rod([0,n,0],[0,n,.414],.025)}}
 if(v===121){line([0,.42,.68],X,.265,.045,pad);line([0,.59,.45],X,.25,.034,pad)}
 if(is(127,130))twist=-.71+1.42*k;
 if(is(128))tilt=-.12+.55*k;
 if(is(123))lean=.02+.65*k;
 if(is(122)){sit=false;H=[0,.035,.512];lean=.28+.73*k}
 if(is(97,106,107,110,111,217))lean=.105;
 if(is(99,100,101,102,103)){H=at(H,Z,.056*k);if(is(102,103))H=[0,0,.502]}
 if(is(91)){lean=-PI/4;H=[0,.33*k,.763-.33*k];let h=at(H,dir(PI/4),-.14);box(at(h,dir(lean),-.065),at(h,dir(lean),.615),.22,.04,pad);for(let n of [-1,1])rod([n*.305,.494,.066],[n*.305,-.69,1.25],.024)}
 if(is(203,208)){
  lean=is(208)?.211+.24*k:.22+.175*k;H=at([0,0,.085],dir(lean),.87995);
  for(let n of [-1,1])rod([n*.51,.897,0],[n*.51,.897,2.035],.012,metal);
  for(let h of [0,.5,1,1.386,1.55,2.035])line([0,.897,h],X,.51,h===1.386||h===1.55?.015:.004,pad)
 }
 if(is(206))box([0,-.16,0],[0,-.16,2.14],.65,.018,pad);
 if(is(214))seat(.407,-.412);
 if(is(215)){H=[0,.005+.365*k,.937+.195*k];box([0,.238,.10],[0,.667,.10],.37,.1,pad)}
 if(is(216)){H=[0,.02-.19*k,.945-.375*k];lean=.085+.12*k}
 if(is(217)){seat(.398,.66);box([0,.448,.40],[0,.448,1.02],.22,.026,pad)}
 if(is(89))H[2]-=.027;
 if(is(78))H[2]-=.035;
 let U=dir(lean),F=dir(lean+PI/2),axis=X;
 if(tilt){let orig=U;U=add(mul(orig,cs(tilt)),mul(X,sn(tilt)));axis=add(mul(X,cs(tilt)),mul(orig,-sn(tilt)))}
 if(twist){axis=[cs(twist),sn(twist),0];F=[-sn(twist),cs(twist),0]}
 if(sideLie){U=Y;F=X;axis=Z}
 let B=at(H,U,.55),point=(x,y,z)=>at(at(at(H,axis,x),F,y),U,z);

 seg(point(0,0,-.03),point(0,0,.51),.151,.11);
 seg(point(0,0,.205),point(0,0,.622),.211,.123);
 seg(point(0,0,-.114),point(0,0,.104),.175,.121,dark);
 seg(point(0,0,.52),point(0,0,.708),.061,.066);
 seg(point(0,.01,.628),point(0,.01,.872),.094,.109);
 seg(point(0,.034,.624),point(0,.034,.76),.08,.09);
 ball(point(0,.123,.726),[.018,.018,.018],ivory);
 let barpos;
 if(id===86&&!is(85,213,214))barpos=point(0,v===88?.132:-.115,.577);
 if(id===76)barpos=[0,.157,B[2]-Math.sqrt(.66**2-(.157-B[1])**2-.068**2)];
 if(id===48)barpos=[0,-.55+.124*k,1.18-.455*k];
 if(barpos)bar(barpos);
 for(let s of [-1,1]){
 let side=mul(X,s),outer=mul(axis,s),hip=at(H,sideLie?outer:side,.105),sh=at(B,outer,.212),foot,K,fd=Y,up=Z,pole=Y;
 ball(point(.096*s,0,.736),[.015,.026,.032]);
 seg(point(.028*s,0,.644),sh,.053,.06);
 seg(point(.031*s,.092,.459),point(.185*s,.07,.485),.074,.042,hot('p'),0,U);
 seg(point(.086*s,-.056,.22),point(.16*s,-.062,.53),.072,.053,hot('l'));
 for(let h of [.20,.28,.36])seg(point(.04*s,.092,h-.043),point(.04*s,.095,h+.043),.038,.023,hot('a'));
 if(is(81,82,83))sh=at(sh,U,.075*k);
 if(v===210)sh=at(sh,F,-.065*k+.035);
 ball(sh,[.079,.077,.08],hot('d'));
 if(id===86||id===76){foot=[s*(id===86?.175:.136),0,.085];pole=[s*.18,1,0]}
 if(id===105){if(s===1)foot=[.13,.345,.085];else{fd=dir(2.48);up=dir(.91);foot=sub([-.13,-.41,0],add(mul(fd,.161),mul(up,-.085)))}}
 if(id===48)foot=[s*.245,.49,.085];
 if(id===53){foot=at(hip,U,-.8799);fd=dir(3.10);up=dir(1.53);pole=F}
 if(id===71){foot=[s*.13,.797,.363];fd=dir(.24);up=dir(.24-PI/2);pole=Z;let plate=at(foot,up,-.105);box(at(plate,fd,-.11),at(plate,fd,.21),.09,.02,pad)}
 if(id===90){foot=at(at(H,X,s*.148),ramp,travel);fd=toe;up=mul(ramp,-1);pole=toe}
 if(id===64||id===54||id===126){
 let a=id===126?.05+k*1.59:.15, b=id===126?-.04+.13*k:-.88;
 K=at(hip,dir(PI-a),.445);foot=at(K,dir(PI-b),.435);fd=dir(PI/2+b*-1+.29);up=dir(.29-b)}
  function leg(a,b){
  K=at(hip,unit(a),.445);foot=at(K,unit(b),.435);
  fd=unit(cross(sideLie?axis:X,unit(b)));up=unit(mul(b,-1))
 }
 function openLeg(angle,alpha=0){
  let d=add(mul(dir(PI-angle),cs(alpha)),mul(side,sn(alpha)));
  leg(d,d)
 }
 if(!foot){
  foot=[s*.148,.012,.085];
  if(sit){foot=[s*(is(9,17,18)?.28:.154),.446,.085];pole=Z}
  if(flat){foot=[s*.224,.478,.085];pole=Z}
  if(is(27,72)){
    if(s<0){K=[-.145,-.143,.43];foot=at(K,unit([0,-1,.123]),.435);K=at(hip,dir(PI),.445);foot=at(K,dir(4.815),.435);fd=dir(3.24);up=dir(1.67);box([-.138,-.66,.333],[-.138,.524,.333],.099,.04,pad);for(let y of [-.54,.4])rod([-.14,y,.03],[-.14,y,.31],.026)}
    else foot=[.235,-.262,.085]
  }
  if(is(79,129))leg(dir(3.82),dir(3.82));
  if(is(28)){foot=[s*.103,1.076,.54];pole=Z;fd=Z;up=mul(Y,-1)}
  if(is(91)){foot=[s*.155,.527,.085];pole=Y}
  if(is(92,95)){
   let phi=v===92?by(.02,1.48):by(1.5,-.32);
   leg(Y,dir(PI-phi));
   let support=at(mix(K,foot,.85),dir(PI/2-phi),v===92?.082:-.082);
   line(support,X,.109,.052,pad);rod(at(K,side,.17),at(support,side,.17),.018);rod(K,at(K,side,.17),.029)
  }
  if(is(93,94)&& (v===93||s>0)){
   let phi=v===93?PI*1.5-1.62*k:PI+1.79*k;
   leg(v===93?mul(Y,-1):dir(3.21),dir(phi));
   let r=at(mix(K,foot,.84),dir(phi+PI/2),.086);
   line(r,X,.101,.048,pad);rod(at(K,side,.182),at(r,side,.182),.021);rod(K,at(K,side,.182),.032);
   if(v===94)box([0,.42,0],[0,.42,1.29],.17,.03,pad)
  }
  if(is(98,113)){
   let a=v===98?.76-.71*k:.08+.71*k;
   leg(add(mul(Y,cs(a)),mul(side,sn(a))),mul(Z,-1));
   let target=at(K,side,v===98?-.088:.088);line(target,Z,.089,.043,pad);rod(at(H,Z,-.18),at(target,Z,-.18),.022);rod(target,at(target,Z,-.18),.018)
  }
  if(is(97,106,107,110,111,217)){
   if(s>0){
    if(is(97,110,111))openLeg(.15,v===97?.53-.60*k:.048+.63*k);
    else openLeg(-.105-.485*k,.065);
    if(is(97,106,110)){
     let anchor=v===97?[1.02,.18,.12]:v===110?[-.82,.20,.12]:[.16,1.08,.12];
     let cuff=mix(foot,K,.13);cable(cuff,anchor);line(cuff,unit(sub(foot,K)),.036,.055,dark);
     rod(anchor,at(anchor,Z,1.09),.02)
    }else if(v!==217){let a=at(foot,v===111?X:Y,v===111?.086:-.088);line(a,v===111?Y:X,.105,.05,pad);rod(at(hip,X,.235),a,.019);rod(at(hip,X,.235),[.34,0,0],.024)}
   }else foot=[-.114,0,.085]
  }
  if(is(99,100,101,102,103)){
   let a=.39*k;fd=dir(PI/2+a);up=dir(a);
   foot=sub([s*.132,v===102||v===103?.603:.15,0],add(mul(fd,.161),mul(up,-.085)));
   if(sit)pole=Z;
   if(v===100&&s>0)box([.14,.095,-.074],[.14,.32,-.074],.121,.074,pad);
   if(v===100&&s<0)leg(dir(PI+.11),dir(4.17));
   if(v===99){let y=sh[1];box(at(sh,Z,.101),at(sh,Z,.16),.087,.078,pad);rod([s*.34,y,0],[s*.34,y,1.87],.021);line(at(sh,Z,.132),X,.146,.019)}
   if(v===101){line(point(0,-.158,.085),X,.24,.046,pad);rod([s*.3,-.245,0],[s*.3,-.245,1.36],.021)}
  }
  if(is(108)){
   let b=s===1?k:0;leg(dir(PI+b*1.49),dir(4.712+b*1.49));
   if(!b){fd=mul(Z,-1);up=Y}
  }
  if(is(109,218)){foot=[s*.149,.489,.085];pole=Z;if(v===218){
   let lift=step(Math.max(0,Math.sin(t*PI*2*s)));
   foot=at(at(foot,Z,.292*lift),Y,-.176*lift)
  }}
  if(sideLie){leg(add(mul(Y,-1),mul(Z,s===1&&v===112?.03+.85*k:0)),add(mul(Y,-1),mul(Z,s===1&&v===112?.03+.85*k:0)));fd=X;up=Y}
  if(is(116,117,118,119,123,124,125,220)&&v!==123){
   foot=[s*.117,.53,.085];pole=Z;
   if(v===118){for(let z=.12;z<1.6;z+=.164)line([0,.66,z],X,.325,.016);rod([s*.303,.66,0],[s*.303,.66,1.67],.023)}
   if(v===119)leg(Z,Y);
   if(is(124,125)){let a=(v===124?-.126:.012)+1.2*k;leg(dir(PI/2-a),dir(PI/2-a+.09))}
   if(v===220){let a=s>0?k:0;leg(dir(a*1.29),dir(PI/2-a*.105))}
  }
  if(is(120,121)){foot=[s*.132,.57,.53];pole=Z;line(foot,X,.099,.044,pad);rod([s*.13,.62,0],[s*.13,.62,.65],.022)}
  if(is(122)){K=at(hip,dir(PI),.445);foot=at(K,dir(4.755),.435);fd=mul(Z,-1);up=Y}
  if(is(204,212)){leg(mul(Y,-1),mul(Y,-1));fd=Y;up=Z}
  if(is(203,208)){K=at(hip,U,-.445);foot=at(K,U,-.435)}
  if(is(209,219)){
    K=at(hip,U,-.445);foot=v===209?at(K,dir(5.18),.435):at(K,U,-.435);
    fd=dir(3.10);up=dir(1.53)
  }
  if(v===213)foot=[s*.16,.025,.085];
  if(v===214)foot=[s*.135,.065,.085];
  if(v===215){foot=s===1?[.145,.393,.285]:[-.145,.012+.359*k,.085+.22*k];pole=Y}
  if(v===216){foot=s===1?[.149,.007,.085]:[-.137,-.006-.65*k,.085+.115*k];if(s<0){fd=dir(PI/2+.92*k);up=dir(.92*k)}}
  if(v===221){let lift=step(Math.max(0,Math.sin(t*2*PI*s)));leg(dir(PI/2-.715*lift),dir(PI-.27*lift))}
 }
 if(v===89){foot=[s*.258,.028,.085];pole=[s*.55,1,0]}
 if(v===78){foot=[s*.285,.026,.085];pole=[s*.7,1,0]}

 if(!K)K=joint(hip,foot,.445,.435,pole);
 let thigh=unit(sub(K,hip)),front=unit(cross(sideLie?axis:X,thigh));
 if(id===105&&s<0)front=plane(Y,thigh);
 let shin=unit(sub(foot,K)),calf=unit(cross(sideLie?axis:X,shin));
 seg(at(hip,thigh,-.035),at(K,thigh,.01),.081,.078);
 seg(at(mix(hip,K,.15),front,.034),at(mix(hip,K,.94),front,.03),.069,.059,hot('q'));
 seg(at(mix(hip,K,.07),front,-.039),at(mix(hip,K,.83),front,-.034),.062,.052,hot('h'));
 seg(at(hip,U,.053),mix(hip,K,.34),.091,.089,dark,1);
 ball(at(hip,F,-.057),[.088,.079,.084],info[11].includes('g')?hot('g'):dark);
 ball(K,[.059,.06,.058],jointColor);
 seg(at(K,shin,-.018),at(foot,shin,.027),.045,.047);
 seg(at(mix(K,foot,.04),calf,-.024),at(mix(K,foot,.72),calf,-.023),.054,.051,hot('c'));
 ball(foot,[.037,.04,.043],jointColor);
 let sole=at(foot,up,-.066);
 box(at(sole,fd,-.053),at(sole,fd,.161),.052,.019,dark);
 seg(at(at(sole,up,.028),fd,-.062),at(at(sole,up,.028),fd,.166),.055,.046,pad);
 let hand,elbow,ep=[s*.3,-1,0];
 if(barpos){hand=at(barpos,side,id===86?.45:id===76?.28:v===50?.235:.403);ep=id===86?[s*.3,-.4,-1]:id===76?[s,0,0]:[s,.44,-.7]}
 if(id===105){hand=at(sh,[s*.064,-.09,-.64],1);if(v===105)weight(hand,Y)}
 if(id===53){hand=[s*.313,1.386,.05];ep=[s*.61,-1,.1]}
 if(id===64||id===126){hand=[s*.39,0,2.15];ep=[s,-.28,-.48]}
 if(id===71){hand=[s*.13,.675-.49*k,1.01-.132*k];ep=[s*.22,-.75,-1]}
 if(id===90){hand=[s*.264,.055,.364];ep=[s*.22,-1,-.38];rod([s*.264,-.06,.364],[s*.264,.22,.364],.019)}
 if(id===54){hand=[s*.3,0,1.19];ep=[s*.23,-1,-.04]}
  let wristPoint=null;
 const ax=(a,b=0,c=0)=>unit(add(add(mul(outer,a),mul(F,b)),mul(U,c))),sag=a=>ax(0,sn(a),-cs(a)),lat=a=>ax(sn(a),0,-cs(a));
 function arm(a,b){elbow=at(sh,unit(a),.315);hand=at(elbow,unit(b),.345)}
 function grip(p,bendDir){hand=p;ep=bendDir;elbow=null}
 function bell(a=X){weight(hand,a,is(202,205))}
 function sharedBar(){if(s===1)bar([0,hand[1],hand[2]])}
 function handle(a,b){line(a,X,.065,.016,dark);cable(a,b)}
 function rack(p,w=.32){line(p,X,w,.018);cable(p,[0,1.14,2.18]);rod([0,1.14,0],[0,1.14,2.18],.024)}
 function chest(){arm(ax(.21,.30,-1),ax(-.86,.31,.52))}
 function neutral(){arm([s*.08,0,-1],[s*.036,.115,-1])}
 function reach(a,b){let q=sub(a,sh);grip(at(sh,unit(q),Math.min(.659,len(q))),b)}
 if(is(8,9,10,11,12,13,14,15,16,201,202)){
  let a=is(14,15)?.92:v===9?.68:.1;
  let u=by(.12,2.15),b=a+u;
  arm([s*.048,sn(a),-cs(a)],[s*.02,sn(b),-cs(b)]);
  if(v===9&&s<0)grip(at(K,Z,.073),[s,-1,0]);
  if(is(8,9,10,202)&&(s>0||v!==9))bell(is(10,202)?dir(PI/2-b):X);
  if(is(13,15,16))sharedBar();
  if(is(11,14))line([0,hand[1],hand[2]],X,.31,.016,metal);
  if(v===11&&s===1)cable([0,hand[1],hand[2]],[0,1.12,.065]);
  if(v===12){arm(outer,ax(cs(u),0,sn(u)));handle(hand,[s*1.14,0,1.89])}
  if(is(14,15)){let support=at(elbow,dir(a),-.065);box(at(support,Y,-.132),at(support,Y,.053),.073,.026,pad);rod(support,[support[0],support[1],.02],.021);if(v===14)rod(at(elbow,side,.10),at(hand,side,.1),.019)}
  if(v===201&&s<0){let a=.1,b=a+u;
   let other=at(at(at(B,X,.212),unit([.048,sn(a),-cs(a)]),.315),unit([.02,sn(b),-cs(b)]),.345);
   reach(at(other,X,-.072),[-1,.31,-.23])
  }
 }
 if(is(17,18)){
  elbow=at(sh,unit([s*.038,.22,-1]),.315);
  wristPoint=at(elbow,Y,.283);
  hand=at(wristPoint,dir(PI/2+(.47-.94*k)*(v===17?1:-1)),.062);
  sharedBar()
 }
 if(is(19,20,21)){
  arm(sag(.086),sag(1.63-1.446*k));
  if(v===21&&s<0)neutral();
  else if(v===21)handle(hand,[.328,.65,2.14]);
  else if(s===1){line([0,hand[1],hand[2]],X,.31,.019);cable([0,hand[1],hand[2]],[0,.69,2.15])}
 }
 if(is(22,23,24,25,26)){
  let ang=by(1.52,.12);
  if(is(22,23))arm(sag(1.686),sag(1.686+ang));
  else arm(ax(.06,-.12,1),ax(is(25)?-.53:0,-sn(ang+.14),cs(ang+.14)));
  if(v===22)sharedBar();
  if(v===26&&s===1){
   line([0,hand[1],hand[2]-.044],X,.11,.015);
   for(let a of [-1,1]){
    let p=[.11*a,hand[1],hand[2]-.044],b=[.306*a,hand[1],hand[2]+.043];
    rod(p,b,.016);rod(b,[.553*a,hand[1],hand[2]+.043],.015);line([.482*a,hand[1],hand[2]+.043],X,.038,.113,pad)
   }
  }
  if(v===23)bell(unit(sub(hand,elbow))[0]===0?U:X);
  if(v===24){if(s===1)bell(X);else neutral()}
  if(v===25){grip([s*.045,-.125-.305*sn(ang),B[2]+.283+.305*cs(ang)],ax(1,0,1));if(s===1)weight([0,hand[1],hand[2]],Z)}
 }
 if(is(27,72)){
  if(s<0)grip([-.142,.415,.421],[-.32,-1,-.152]);
  else{
   if(v===27)arm([.13,-1,-.14],[0,-sn(1.48*k),-cs(1.48*k)]);
   else arm([.24,-sn(1.65*k),-cs(1.65*k)],[0,-.045,-1]);
   bell(Y)
  }
 }
 if(v===28)grip([s*.237,.116,.494],[s*.162,-1,-.1]);
 if(is(30,31,32,33)){
  let a=is(30,31)?.391:.397;
  if(v===33&&s<0)neutral();
  else{grip([s*a,(v===30?-1:1)*(.201-.151*step(Math.max(0,(k-.5)*2))),B[2]+.032+.584*k],[s,.42,-.75]);
  if(is(30,31))sharedBar();else bell()}
 }
 if(is(34,35,36,37,38,39,40,41,42,43,45,46,205)){
  let a=by(.116,1.48);
  if(is(36,41))arm([s*sn(a),.1,-cs(a)],[s*sn(a),.28,-cs(a)]);
  else if(is(37,40,42,43))arm(sag(a),sag(a+.102));
  else if(v===46)arm(ax(sn(a),cs(a),0),ax(sn(a-.17),cs(a-.17),0));
  else arm(lat(a),ax(sn(a),.16,-cs(a)));
  if(is(38,39,40,41)&&s<0){if(v===38)arm(ax(0,.27,1),ax(0,.45,1));else neutral()}
  else if(is(39,40,41))handle(hand,[-.59,.182,.094]);
  else if(v===42){grip([s*.05,.62*sn(a),B[2]-.62*cs(a)],ax(1,0,-1));if(s===1)weight([0,hand[1],hand[2]],Z)}
  else if(v===43)sharedBar();
  else if(is(45,46)){
   let pivot=at(sh,Z,.14);rod(pivot,[s*.21,-.254,.02],.023);rod(pivot,at(elbow,Z,.087),.018);line(elbow,Y,.091,.064,pad)
  }else bell(is(37,38)?X:Y)
 }
 if(is(44,80)){
  grip([s*(v===44?.172:.282),.166+.048*k,.878+.567*k],[s,0,.53]);sharedBar()
 }
 if(is(51,52,55,56,57,58,59,60)){
  let a=by(1.36,.122);
  if(is(51,52,55,57))grip(at(at(at(sh,outer,.176),F,.199+.407*k),U,-.114*(1-k)),ax(.92,-.77,-.4));
  else arm(ax(sn(a),cs(a),-.05),ax(sn(a-.32),cs(a-.32),-.03));
  if(is(51,52))sharedBar();
  else if(v===59){let pivot=at(sh,Z,.33);rod(pivot,[s*.212,-.23,0],.025);rod(pivot,hand,.021);line(hand,Z,.078,.017)}
  else if(v===60){grip([s*(.632-.562*k),.275+.218*k,1.38-.272*k],[s,-1,-.12]);handle(hand,[s*1.272,-.255,1.816])}
  else bell(is(56,58)?U:X)
 }
 if(is(61,62)){
  let a=by(.11,1.65);
  grip(point(s*(v===61?.045:.216),.615*cs(a),.55+.615*sn(a)),ax(.71,-sn(a),cs(a)));
  if(v===62)sharedBar();else if(s===1)weight(at(hand,X,-.045),Z)
 }
 if(v===66){hand=[s*.181,0,2.15];ep=[s*.31,.53,-1];elbow=null}
 if(is(67,68,69)){
  let y=v===68?-.216:.124,w=v===69?.119:.411;
  grip([s*w,y,B[2]+.585-.621*k],[s,-.074,-1]);
  if(s===1){let p=[0,y,hand[2]];line(p,X,w+.094,.015);cable(p,[0,y,1.946]);rod([0,y,1.946],[0,.784,1.946],.027);rod([0,.784,0],[0,.784,1.946],.026)}
 }
 if(is(70)){arm(sag(by(1.51,.18)),sag(by(1.58,.214)));if(s===1)rack([0,hand[1],hand[2]])}
 if(is(73,74,211)){
  let c=[0,B[1]-.23*k,B[2]-.62+.394*k];
  grip(at(c,side,v===73?.27:.115),[s*.32,-1,.58]);
  if(v===73)sharedBar();else if(s===1){line(c,X,.168,.017);if(v===74){rod(c,[0,-1.03,.026],.025);line(at(c,Y,.08),Y,.063,.133,pad)}
  else{box(at(c,Z,-.33),at(c,Z,-.065),.164,.109,pad);line(at(c,Z,-.16),X,.178,.014,band)}}
 }
 if(is(75,81,82,83)){
  arm([s*.133,0,-1],[0,.108,-1]);
  if(v===75){let r=.14-B[1];arm([s*.11,r/.66,-Math.sqrt(1-(r/.66)**2)],[0,r/.66,-Math.sqrt(1-(r/.66)**2)])}
  if(is(75,81))sharedBar();else if(v===82)bell(Y);else{line(hand,Y,.18,.025);rod(at(hand,Y,-.155),[s*.388,-.39,.10],.036)}
 }
 if(is(79,96,129)){
  if(v===96){grip(point(s*.426,-.12,.553),ax(.54,-.22,-1));sharedBar()}
  else chest()
 }
 if(is(85,88)){
  if(v===85){neutral();bell(Y)}else grip(at(barpos,side,.218),ax(.42,1,-.11))
 }
 if(is(91,92,93,94,95,97,98,99,100,101,102,103,106,107,108,109,110,111,112,113,116,117,118,119,120,121,122,123,124,125,127,128,130,213,214,215,216,217,218,219,220,221)){
  neutral();
  if(v===91){grip(point(s*.224,.093,.526),ax(.12,.65,-1));line(hand,Y,.11,.015)}
  if(is(92,95,98,102,113,221)){grip([s*.235,.07,.45],[s*.85,-1,.1]);if(v===102)line([s*.123,.373,K[2]+.081],X,.106,.045,pad)}
  if(v===103){grip([s*.276,.357,K[2]+.106],[s,-1,-.54]);if(s===1)bar([0,.357,K[2]+.074])}
  if(v===93){arm(sag(2.94),sag(3.12));line(hand,X,.063,.023)}
  if(is(94,106,107,111)){grip([s*.245,.414,1.283],[s,-1,-.6]);line(hand,Y,.128,.021);rod(hand,[s*.245,.48,0],.021)}
  if(v===99){grip(at(sh,Y,.17),[s,0,-1]);line(hand,Y,.14,.018)}
  if(v===100){if(s===1)bell(Y);else {grip([-.38,.391,1.29],[-1,-1,-1]);rod([-.38,.391,0],[-.38,.391,1.65],.021)}}
  if(v===101){grip([s*.24,.559,.605],[s,-1,-1]);rod(hand,[s*.24,.56,0],.032)}
  if(v===108)grip([s*.226,.95,.046],[s*.15,-1,0]);
  if(is(109,218,125)){arm([s*.12,.97,-.21],[s*.1,.99,-.03])}
  if(v===112){if(s<0)arm(ax(.22,0,1),ax(-.15,.06,1));else arm(sag(.08),sag(.04))}
  if(is(116,117,118,119,120,121,123))chest();
  if(v===122){grip(point(s*.145,.085,.646),ax(.12,1,-1));cable(hand,[s*.14,.812,1.837])}
  if(v===123){line(sh,X,.12,.064,pad);rod(at(sh,side,.12),[s*.36,-.22,.21],.021)}
  if(v===124){arm(sag(3.06),sag(3.123))}
  if(v===127){grip(point(s*.534,-.094,.57),ax(.36,.1,-1));line(point(0,-.094,.57),axis,.71,.015,metal)}
  if(v===128){arm(ax(.13,.04,-1),ax(.06,.03,-1));if(s===1)bell(Y);else chest()}
  if(v===130){chest();line(sh,axis,.137,.064,pad);rod(at(sh,outer,.13),at(H,outer,.34),.028)}
  if(is(213,214))arm(sag(1.22),sag(1.41));
  if(is(215,216))arm(sag(s*.43*k),sag(.55+s*.54*k));
  if(v===217)grip([s*.222,.437,1.041],[s*.34,-1,-1]);
  if(v===219){arm([0,.17,-1],[0,.999,-.034])}
  if(v===220){let a=s<0?1.57*k:0;arm(sag(1.57+a),sag(1.57+a))}
 }
 if(is(203,208)){grip([s*(v===208?.275:.2),.842,v===208?1.386:1.55],v===208?[s,-1,-.55]:[s*.25,-.66,-1])}
 if(is(204,212)){let a=v===204?.47:.91;arm(ax(sn(a),.055-.37*k,cs(a)),ax(v===204?.44:-.43,.046-.42*k,.92))}
 if(v===206){grip([s*(.43-.13*k),-.101,1.741+.347*k],[s,-.14,-1])}
 if(v===207){grip([s*.038,.319-.012*k,1.369],[s,0,-1])}
 if(v===209)grip([s*.307,1.027,.049],[s*.61,-1,.1]);
 if(v===210)arm(ax(.19,.035,-1),ax(.05,.074,-1));

 if(!elbow)elbow=joint(sh,hand,.315,.345,ep);
 if(!hand)throw Error('Sin manos '+v);
 let z=unit(sub(elbow,sh)),bend=plane(sub(hand,elbow),z);
 seg(at(sh,z,-.022),at(elbow,z,.019),.053,.051);
 for(let j of [-1,1])seg(at(mix(sh,elbow,.11),bend,j*.025),at(mix(sh,elbow,.93),bend,j*.022),.041,.039,hot(j===1?'b':'t'));
 ball(elbow,[.041,.041,.041],jointColor);
 let wrist=wristPoint||mix(elbow,hand,.82);
 seg(mix(elbow,wrist,-.075),mix(elbow,wrist,1.06),.042,.044);
 seg(elbow,mix(elbow,wrist,.74),.048,.047);
 ball(wrist,[.033,.032,.033],jointColor);
 if(is(17,18))seg(elbow,wristPoint,.039,.037,hot('w'));
 if(is(97,98))seg(at(mix(hip,K,.19),side,-.053),at(mix(hip,K,.89),side,-.037),.042,.05,hot('i'));
 if(is(13,16,17,18,19,20,21,64,66)){
 let reverse=is(16,17,19,64),off=reverse?-1:1;
 let thumb=at(hand,side,off*.042);ball(at(thumb,Z,.019),[.019,.025,.032],ivory);
 line(mix(wrist,hand,.23),unit(sub(hand,wrist)),.011,.036,reverse?metal:band);
 }
 seg(wrist,mix(elbow,hand,1.117),.044,.039);
 if(id===53){ball(at(hand,Z,-.019),[.044,.064,.031]);for(let digit=-1.5;digit<=1.5;digit++){let p=at(at(hand,X,digit*.018),Z,-.038);seg(at(p,Y,.033),at(p,Y,.117-.007*Math.abs(digit)),.009,.011)}}
 else ball(hand,[.048,.047,.048]);
 check(hip,K,foot,sh,elbow,hand,wristPoint,s,U,F,fd,up,H)
 }
}

const alias={50:48,66:64,78:76,85:86,88:86,89:86,213:86,214:86};
const code=x=>x.pagina||200+Number(x.id.slice(1));
function meta(x){
 const n=code(x),pilot=pilots.find(q=>q[0]===n);
 if(pilot)return pilot;
 const has=(...a)=>a.includes(n);
 let target=[0,0,.96],height=2.14,view=53;
 let g=['b','d','p','l','q','g','a'][db.grupos.indexOf(x.grupo)];
 if(n>=19&&n<=28||n===203)g='t';
 if(has(17,18))g='w';
 if(has(44,80,81,82,83,210))g='l';
 if(has(30,31,32,33))g='dt';
 if(has(50,51,52,55,57,208,209))g='pt';
 if(has(61,62,70))g='pl';
 if(has(66,67,68,69,73,74,211))g='lb';
 if(has(75,78,79,96))g='ghl';
 if(has(85,88,89,91,213,214,215,216))g='qg';
 if(has(93,94,95))g='h';
 if(has(97,98))g='i';
 if(n>=99&&n<=103)g='c';
 if(has(17,18,8,9,14,15,24,25,26,30,32,33,45,46,59,92,95,98,102,103,113,123,127,130,221)){height=1.84;target=[0,.16,.815]}
 if(has(30,31,32,33,24,25,26,206,70,12,19,20,21)){height=2.45;target=[0,.13,1.12]}
 if(has(67,68,69,122)){height=2.16;target=[0,.22,1]}
 if(has(22,23,38,50,51,52,55,56,57,58,61,62,93,108,109,112,116,117,118,119,120,121,124,125,204,209,212,218,219,220,28)){
 height=1.98;target=[0,has(28)?.46:has(209,219)?.72:has(108)?.2:has(61,62,124)?-.29:0,has(204,212,112,116,125,209,219)?.39:.66];view=66
 }
 if(has(66)){height=2.78;target=[0,-.12,1.19]}
 if(has(36,41,46,59,64,67,68,69,73,74,79,80,81,82,83,106,107,110,111,113,210,212,217))view=139;
 if(has(203,208)){view=102;target=[0,.414,.94]}
 if(has(34,39,45,97,98,128,205,206,207,127,130))view=24;
 if(has(17,18)){target=[0,.37,.796];height=1.36;view=76}
 if(has(204,212)){view=44}
 if(has(38,112)){view=20}
 let name={b:'Bíceps',t:'Tríceps',w:'Antebrazos',d:'Hombros',p:'Pectorales',l:'Espalda',q:'Cuádriceps',g:'Glúteos',a:'Abdomen',h:'Isquiotibiales',i:'Aductores',c:'Gemelos'};
 let review={Brazos:'Revisa la posición de los codos, el agarre y la trayectoria de las manos.',Hombros:'Comprueba el plano de elevación, la simetría y la relación de las manos con la cabeza.',Pecho:'Observa el recorrido de los codos y las manos y el apoyo del tronco.',Espalda:'Revisa la tracción, el agarre y la inclinación del tronco.',Piernas:'Revisa el apoyo de los pies y el recorrido de las rodillas y las caderas.',Glúteos:'Compara el recorrido de la cadera con la estabilidad del tronco.',Abdomen:'Observa la posición de la pelvis y el movimiento del tronco.'};
 if(has(13,66,20,21))review[x.grupo]='Observa el agarre en supinación, con la palma orientada hacia el cuerpo al flexionar. El pulgar ayuda a distinguir la orientación.';
 if(has(16,19))review[x.grupo]='Observa el agarre en pronación y la posición del pulgar respecto a la barra.';
 let phases=has(50,51,52,78,85,88,89,91,96,208,209,213,214,216)?['Descenso','Ascenso']:has(207,219)?['Mantener','Mantener']:has(218,221)?['Una pierna','Otra pierna']:['Movimiento','Retorno'];
 return [n,x.nombre,x.grupo,x.material.map(m=>db.material[m]).join(' · ')||'Sin material',g.split('').map(c=>name[c]).join(' · '),...phases,review[x.grupo],target,height,view,g]
}
const list=db.ejercicios.map(meta)
;return {db,list,scene}})();