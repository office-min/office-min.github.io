{
const LANGS=[["ru","Русский"],["kk","Қазақша"],["en","English"],["es","Español"],["pt","Português"],["fr","Français"],["de","Deutsch"],["tr","Türkçe"],["zh","中文"],["hi","हिन्दी"]];
const I18N={
brand:["Перерыв","Үзіліс","Break time","Pausa","Pausa","La pause","Pause","Mola","休息一下","ब्रेक टाइम"],
site_sub:["Пятнадцать классических игр на пару минут. Без рекламы, регистрации и звука: всё работает прямо в браузере, а рекорды хранятся только у вас.","Бірнеше минутқа арналған он бес классикалық ойын. Жарнамасыз, тіркеусіз және дыбыссыз: бәрі браузерде жұмыс істейді, ал рекордтар тек сізде сақталады.","Fifteen classic games for a two-minute break. No ads, no sign-up, no sound: everything runs in your browser and your records stay on your device.","Quince juegos clásicos para un descanso de dos minutos. Sin anuncios, sin registro y sin sonido: todo funciona en el navegador y tus récords se quedan en tu dispositivo.","Quinze jogos clássicos para uma pausa de dois minutos. Sem anúncios, sem cadastro e sem som: tudo funciona no navegador e seus recordes ficam só no seu aparelho.","Quinze jeux classiques pour une pause de deux minutes. Sans pub, sans inscription et sans son : tout fonctionne dans le navigateur et vos records restent chez vous.","Fünfzehn klassische Spiele für die kurze Pause. Ohne Werbung, ohne Anmeldung, ohne Ton: alles läuft im Browser, und deine Rekorde bleiben auf deinem Gerät.","İki dakikalık mola için on beş klasik oyun. Reklam yok, kayıt yok, ses yok: her şey tarayıcıda çalışır ve rekorlarınız yalnızca sizde kalır.","十五款经典小游戏，适合两分钟的休息。无广告、无需注册、无声音：一切都在浏览器中运行，记录只保存在你的设备上。","दो मिनट के ब्रेक के लिए पंद्रह क्लासिक गेम। कोई विज्ञापन नहीं, कोई साइन-अप नहीं, कोई आवाज़ नहीं: सब कुछ ब्राउज़र में चलता है और आपके रिकॉर्ड सिर्फ़ आपके डिवाइस पर रहते हैं।"],
lang:["Язык","Тіл","Language","Idioma","Idioma","Langue","Sprache","Dil","语言","भाषा"],
g_solitaire:["Косынка","Пасьянс «Косынка»","Solitaire","Solitario","Paciência","Solitaire","Solitär","Solitaire","纸牌接龙","सॉलिटेयर"],
g_mines:["Сапёр","Сапёр","Minesweeper","Buscaminas","Campo minado","Démineur","Minesweeper","Mayın Tarlası","扫雷","माइनस्वीपर"],
g_2048:["2048","2048","2048","2048","2048","2048","2048","2048","2048","2048"],
g_tetris:["Тетрис","Тетрис","Tetris","Tetris","Tetris","Tetris","Tetris","Tetris","俄罗斯方块","टेट्रिस"],
g_snake:["Змейка","Жылан","Snake","Serpiente","Cobrinha","Snake","Snake","Yılan","贪吃蛇","स्नेक"],
g_sudoku:["Судоку","Судоку","Sudoku","Sudoku","Sudoku","Sudoku","Sudoku","Sudoku","数独","सुडोकू"],
g_spider:["Паук","Өрмекші","Spider","Spider","Paciência Spider","Spider","Spider","Örümcek","蜘蛛纸牌","स्पाइडर"],
g_lines:["Линии","Сызықтар","Lines","Líneas","Linhas","Lines","Lines","Çizgiler","彩色连珠","लाइन्स"],
g_ttt:["Крестики-нолики","Крестик-нөлік","Tic-tac-toe","Tres en raya","Jogo da velha","Morpion","Tic-Tac-Toe","XOX","井字棋","टिक-टैक-टो"],
g_sea:["Морской бой","Теңіз шайқасы","Battleship","Batalla naval","Batalha naval","Bataille navale","Schiffe versenken","Amiral Battı","海战棋","बैटलशिप"],
g_four:["4 в ряд","Қатарынан 4","Connect Four","Conecta 4","Lig 4","Puissance 4","Vier gewinnt","Dört Bağla","四子棋","कनेक्ट फ़ोर"],
g_fifteen:["Пятнашки","Он бес","15 puzzle","Puzle 15","Jogo do 15","Taquin","15er-Puzzle","15 Bulmacası","数字华容道","15 पज़ल"],
g_memory:["Найди пару","Жұбын тап","Memory","Memoria","Jogo da memória","Memory","Memory","Hafıza","记忆翻牌","मेमोरी"],
g_ark:["Арканоид","Арканоид","Breakout","Arkanoid","Arkanoid","Casse-briques","Breakout","Tuğla Kırma","打砖块","ब्रेकआउट"],
g_word:["5 букв","5 әріп","5 letters","5 letras","5 letras","5 lettres","5 Buchstaben","5 harf","五字母","5 अक्षर"],
s_moves:["Ходы","Жүрістер","Moves","Movimientos","Jogadas","Coups","Züge","Hamle","步数","चालें"],
s_wins:["Побед","Жеңіс","Wins","Victorias","Vitórias","Victoires","Siege","Galibiyet","胜局","जीत"],
s_mleft:["Мин осталось","Қалған мина","Mines left","Minas","Minas","Mines","Minen","Kalan mayın","剩余地雷","बची माइन"],
s_time:["Время, с","Уақыт, с","Time, s","Tiempo, s","Tempo, s","Temps, s","Zeit, s","Süre, sn","时间（秒）","समय, से."],
s_best:["Рекорд","Рекорд","Best","Récord","Recorde","Record","Rekord","Rekor","最佳","रिकॉर्ड"],
s_score:["Счёт","Ұпай","Score","Puntos","Pontos","Score","Punkte","Puan","得分","स्कोर"],
s_points:["Очки","Ұпай","Points","Puntos","Pontos","Points","Punkte","Puan","分数","अंक"],
s_rows:["Линии","Жолдар","Lines","Líneas","Linhas","Lignes","Reihen","Satır","行数","लाइनें"],
s_level:["Уровень","Деңгей","Level","Nivel","Nível","Niveau","Level","Seviye","等级","स्तर"],
s_apples:["Яблоки","Алма","Apples","Manzanas","Maçãs","Pommes","Äpfel","Elma","苹果","सेब"],
s_errors:["Ошибки","Қателер","Mistakes","Errores","Erros","Erreurs","Fehler","Hata","错误","गलतियाँ"],
s_nexts:["Следующие","Келесі","Next","Siguientes","Próximas","Suivantes","Nächste","Sıradaki","下一组","अगले"],
s_next:["Следующая","Келесі","Next","Siguiente","Próxima","Suivante","Nächste","Sıradaki","下一个","अगला"],
s_won:["Победы","Жеңіс","Wins","Victorias","Vitórias","Victoires","Siege","Galibiyet","胜","जीत"],
s_draws:["Ничьи","Тең","Draws","Empates","Empates","Nuls","Remis","Beraberlik","平","ड्रॉ"],
s_losses:["Поражения","Жеңіліс","Losses","Derrotas","Derrotas","Défaites","Niederlagen","Mağlubiyet","负","हार"],
s_enemy:["Кораблей у противника","Қарсыластың кемелері","Enemy ships","Barcos enemigos","Navios inimigos","Navires ennemis","Feindliche Schiffe","Düşman gemisi","敌方舰船","दुश्मन के जहाज़"],
s_mine:["Ваших кораблей","Сіздің кемелеріңіз","Your ships","Tus barcos","Seus navios","Vos navires","Deine Schiffe","Sizin gemileriniz","我方舰船","आपके जहाज़"],
s_pairs:["Пары","Жұптар","Pairs","Parejas","Pares","Paires","Paare","Çiftler","配对","जोड़े"],
s_lives:["Жизни","Өмір","Lives","Vidas","Vidas","Vies","Leben","Can","生命","जीवन"],
s_guessed:["Угадано","Табылды","Solved","Acertadas","Acertos","Trouvés","Gelöst","Bilinen","猜中","सही"],
s_played:["Сыграно","Ойналды","Played","Jugadas","Jogadas","Parties","Gespielt","Oynanan","已玩","खेले"],
b_undo:["Отменить","Болдырмау","Undo","Deshacer","Desfazer","Annuler","Rückgängig","Geri al","撤销","वापस लें"],
b_home:["Всё в дом","Бәрін үйге","Auto-finish","Completar","Completar","Tout ranger","Ablegen","Hepsini yerleştir","自动收牌","सब ऊपर भेजें"],
b_deal:["Новая раздача","Жаңа тарату","New deal","Nueva partida","Nova partida","Nouvelle donne","Neu geben","Yeni dağıt","重新发牌","नया खेल"],
b_again:["Заново","Қайтадан","Restart","Reiniciar","Reiniciar","Recommencer","Neu starten","Yeniden","重新开始","फिर से"],
b_flags:["⚑ Флажки","⚑ Жалаушалар","⚑ Flags","⚑ Banderas","⚑ Bandeiras","⚑ Drapeaux","⚑ Flaggen","⚑ Bayraklar","⚑ 插旗","⚑ झंडे"],
b_undomove:["Отменить ход","Жүрісті болдырмау","Undo move","Deshacer","Desfazer","Annuler le coup","Zug zurück","Hamleyi geri al","撤销一步","चाल वापस"],
b_newgame:["Новая игра","Жаңа ойын","New game","Nuevo juego","Novo jogo","Nouvelle partie","Neues Spiel","Yeni oyun","新游戏","नया गेम"],
b_pause:["Пауза","Үзіліс","Pause","Pausa","Pausar","Pause","Pause","Duraklat","暂停","रोकें"],
b_resume:["Продолжить","Жалғастыру","Resume","Continuar","Continuar","Reprendre","Weiter","Devam","继续","जारी रखें"],
b_start:["Старт","Бастау","Start","Empezar","Começar","Jouer","Start","Başla","开始","शुरू"],
b_new:["Новая","Жаңа","New","Nuevo","Novo","Nouveau","Neu","Yeni","新题","नया"],
b_match:["Новая партия","Жаңа ойын","New game","Nueva partida","Nova partida","Nouvelle partie","Neue Partie","Yeni oyun","再来一局","नया गेम"],
b_ships:["Переставить корабли","Кемелерді қайта қою","Reshuffle ships","Recolocar barcos","Reposicionar navios","Replacer les navires","Schiffe neu setzen","Gemileri karıştır","重新布阵","जहाज़ फिर से रखें"],
b_shuffle:["Перемешать","Араластыру","Shuffle","Mezclar","Embaralhar","Mélanger","Mischen","Karıştır","打乱","फेंटें"],
b_newword:["Новое слово","Жаңа сөз","New word","Nueva palabra","Nova palavra","Nouveau mot","Neues Wort","Yeni kelime","换一个词","नया शब्द"],
o_beg:["Новичок 9×9","Бастаушы 9×9","Beginner 9×9","Principiante 9×9","Iniciante 9×9","Débutant 9×9","Anfänger 9×9","Başlangıç 9×9","初级 9×9","शुरुआती 9×9"],
o_int:["Любитель 16×16","Әуесқой 16×16","Intermediate 16×16","Intermedio 16×16","Intermediário 16×16","Intermédiaire 16×16","Fortgeschritten 16×16","Orta 16×16","中级 16×16","मध्यम 16×16"],
o_easy:["Лёгкий","Жеңіл","Easy","Fácil","Fácil","Facile","Leicht","Kolay","简单","आसान"],
o_med:["Средний","Орташа","Medium","Medio","Médio","Moyen","Mittel","Orta","中等","मध्यम"],
o_hard:["Сложный","Қиын","Hard","Difícil","Difícil","Difficile","Schwer","Zor","困难","कठिन"],
o_unb:["Непобедимый","Жеңілмейтін","Unbeatable","Imbatible","Imbatível","Imbattable","Unschlagbar","Yenilmez","不可战胜","अजेय"],
o_s1:["1 масть","1 түс","1 suit","1 palo","1 naipe","1 couleur","1 Farbe","1 renk","单花色","1 सूट"],
o_s2:["2 масти","2 түс","2 suits","2 palos","2 naipes","2 couleurs","2 Farben","2 renk","双花色","2 सूट"],
sea_mine:["Ваш флот","Сіздің флотыңыз","Your fleet","Tu flota","Sua frota","Votre flotte","Deine Flotte","Filonuz","我方舰队","आपका बेड़ा"],
sea_enemy:["Флот противника","Қарсылас флоты","Enemy fleet","Flota enemiga","Frota inimiga","Flotte ennemie","Feindliche Flotte","Düşman filosu","敌方舰队","दुश्मन का बेड़ा"],
h_solitaire:["Щёлкните карту, затем место, куда её положить. Повторный щелчок по выбранной карте отправит её в дом. Колода — левый верхний угол.","Картаны, содан кейін оны қоятын орынды басыңыз. Таңдалған картаны қайта бассаңыз, ол үйге кетеді. Колода сол жақ жоғарғы бұрышта.","Click a card, then the place to put it. Click a selected card again to send it to the foundation. The stock is in the top-left corner.","Haz clic en una carta y luego donde quieres ponerla. Un segundo clic la envía a la base. El mazo está arriba a la izquierda.","Clique numa carta e depois no lugar onde quer colocá-la. Um segundo clique a envia para a fundação. O monte fica no canto superior esquerdo.","Cliquez sur une carte, puis sur l’endroit où la poser. Un second clic l’envoie vers les fondations. La pioche est en haut à gauche.","Karte anklicken, dann den Zielplatz. Ein zweiter Klick legt sie auf den Ablagestapel. Der Talon liegt oben links.","Bir karta, sonra koymak istediğiniz yere tıklayın. Seçili karta tekrar tıklarsanız temele gider. Deste sol üst köşede.","点击一张牌，再点击要放的位置。再次点击已选中的牌会把它送到收牌区。牌堆在左上角。","एक कार्ड पर क्लिक करें, फिर उस जगह पर जहाँ उसे रखना है। चुने हुए कार्ड पर दोबारा क्लिक करने से वह ऊपर के ढेर में चला जाता है। गड्डी ऊपर बाईं ओर है।"],
h_mines:["Щелчок открывает клетку, правая кнопка или долгое нажатие ставит флажок. Щелчок по открытой цифре открывает соседей, если флажков вокруг достаточно.","Басу ұяшықты ашады, оң батырма немесе ұзақ басу жалауша қояды. Ашық санды бассаңыз, айналасында жалауша жеткілікті болса, көршілері ашылады.","Click to open a cell; right-click or long-press to place a flag. Clicking an open number opens its neighbours when enough flags surround it.","Clic para abrir una casilla; clic derecho o pulsación larga para poner una bandera. Clic en un número abierto abre sus vecinas si ya hay suficientes banderas.","Clique para abrir uma casa; botão direito ou toque longo para marcar bandeira. Clicar num número aberto abre as vizinhas se houver bandeiras suficientes.","Clic pour ouvrir une case ; clic droit ou appui long pour poser un drapeau. Un clic sur un chiffre ouvre ses voisines s’il y a assez de drapeaux autour.","Klick öffnet ein Feld, Rechtsklick oder langes Drücken setzt eine Flagge. Ein Klick auf eine offene Zahl öffnet die Nachbarn, wenn genug Flaggen gesetzt sind.","Tıklama hücreyi açar; sağ tık veya uzun basma bayrak koyar. Açık bir sayıya tıklamak, etrafında yeterli bayrak varsa komşularını açar.","单击打开格子，右键或长按插旗。周围旗子数量足够时，点击已打开的数字会打开相邻格子。","क्लिक से खाना खुलता है; राइट-क्लिक या देर तक दबाने से झंडा लगता है। खुली संख्या पर क्लिक करने से, आसपास पर्याप्त झंडे हों तो, पड़ोसी खाने खुल जाते हैं।"],
h_2048:["Стрелки или WASD на клавиатуре, свайпы на телефоне. Соединяйте одинаковые плитки и доберитесь до 2048.","Пернетақтадағы бағыттамалар немесе WASD, телефонда сырғыту. Бірдей тақтайшаларды біріктіріп, 2048-ге жетіңіз.","Use arrow keys or WASD, or swipe on a phone. Merge equal tiles and reach 2048.","Flechas o WASD en el teclado, deslizar en el móvil. Une fichas iguales y llega a 2048.","Setas ou WASD no teclado, deslize no celular. Junte peças iguais e chegue a 2048.","Flèches ou WASD au clavier, glissez sur mobile. Fusionnez les tuiles identiques jusqu’à 2048.","Pfeiltasten oder WASD, auf dem Handy wischen. Gleiche Kacheln verbinden und 2048 erreichen.","Klavyede ok tuşları veya WASD, telefonda kaydırma. Aynı karoları birleştirip 2048’e ulaşın.","使用方向键或 WASD，手机上滑动。合并相同的方块，凑出 2048。","कीबोर्ड पर तीर या WASD, फ़ोन पर स्वाइप करें। एक जैसी टाइलें जोड़ें और 2048 तक पहुँचें।"],
h_tetris:["← → двигать, ↑ повернуть, ↓ ускорить, пробел — сбросить, P — пауза.","← → жылжыту, ↑ бұру, ↓ жылдамдату, бос орын — тастау, P — үзіліс.","← → move, ↑ rotate, ↓ soft drop, Space hard drop, P pause.","← → mover, ↑ girar, ↓ bajar, espacio soltar, P pausa.","← → mover, ↑ girar, ↓ descer, espaço soltar, P pausa.","← → déplacer, ↑ tourner, ↓ accélérer, Espace lâcher, P pause.","← → bewegen, ↑ drehen, ↓ schneller, Leertaste fallen lassen, P Pause.","← → hareket, ↑ döndür, ↓ hızlandır, boşluk bırak, P duraklat.","← → 移动，↑ 旋转，↓ 加速，空格 直接落下，P 暂停。","← → खिसकाएँ, ↑ घुमाएँ, ↓ तेज़, स्पेस गिराएँ, P रोकें।"],
h_snake:["Стрелки или WASD, свайпы по полю на телефоне. С каждым яблоком змейка чуть быстрее. P — пауза.","Бағыттамалар немесе WASD, телефонда алаңды сырғыту. Әр алмадан кейін жылан сәл жылдамдайды. P — үзіліс.","Arrow keys or WASD, or swipe on the board. The snake speeds up with every apple. P to pause.","Flechas o WASD, o desliza sobre el tablero. La serpiente acelera con cada manzana. P para pausar.","Setas ou WASD, ou deslize no tabuleiro. A cobrinha acelera a cada maçã. P para pausar.","Flèches ou WASD, ou glissez sur le plateau. Le serpent accélère à chaque pomme. P pour la pause.","Pfeiltasten oder WASD, oder auf dem Feld wischen. Mit jedem Apfel wird die Schlange schneller. P für Pause.","Ok tuşları veya WASD, ya da alanda kaydırın. Yılan her elmada biraz hızlanır. P ile duraklatın.","方向键或 WASD，手机上在棋盘上滑动。每吃一个苹果蛇会变快。P 暂停。","तीर या WASD, या बोर्ड पर स्वाइप करें। हर सेब के साथ साँप थोड़ा तेज़ होता है। P से रोकें।"],
h_sudoku:["Выберите клетку и цифру на панели или на клавиатуре. Стрелки двигают выделение, Backspace стирает. Повторяющиеся цифры подсвечиваются красным.","Ұяшықты және тақтадан немесе пернетақтадан санды таңдаңыз. Бағыттамалар таңдауды жылжытады, Backspace өшіреді. Қайталанған сандар қызылмен белгіленеді.","Pick a cell and a digit from the pad or keyboard. Arrows move the selection, Backspace erases. Repeated digits turn red.","Elige una casilla y un número en el panel o el teclado. Las flechas mueven la selección y Retroceso borra. Los números repetidos se marcan en rojo.","Escolha uma casa e um número no painel ou no teclado. As setas movem a seleção e Backspace apaga. Números repetidos ficam em vermelho.","Choisissez une case et un chiffre sur le pavé ou au clavier. Les flèches déplacent la sélection, Retour arrière efface. Les doublons s’affichent en rouge.","Feld wählen und Ziffer über das Feld oder die Tastatur eingeben. Pfeile bewegen die Auswahl, Rücktaste löscht. Doppelte Ziffern werden rot.","Bir hücre ve panelden ya da klavyeden bir rakam seçin. Oklar seçimi taşır, Backspace siler. Tekrar eden rakamlar kırmızı olur.","选择格子，再从数字面板或键盘输入数字。方向键移动选择，退格键清除。重复的数字会标红。","एक खाना चुनें और पैड या कीबोर्ड से अंक डालें। तीर से चयन बदलें, Backspace से मिटाएँ। दोहराए गए अंक लाल हो जाते हैं।"],
h_spider:["Собирайте убывающие ряды от короля до туза одной масти. Щёлкните карту, затем столбец; повторный щелчок сам найдёт подходящий столбец. Колода слева сдаёт по карте в каждый столбец.","Бір түстегі патшадан тузға дейінгі кемімелі қатарларды жинаңыз. Картаны, содан кейін бағанды басыңыз; қайта басу лайықты бағанды өзі табады. Сол жақтағы колода әр бағанға бір картадан таратады.","Build descending runs from King to Ace in one suit. Click a card, then a column; clicking it again finds a fitting column. The stock on the left deals one card to every column.","Forma escaleras descendentes del Rey al As del mismo palo. Haz clic en una carta y luego en una columna; un segundo clic busca una columna adecuada. El mazo de la izquierda reparte una carta a cada columna.","Monte sequências decrescentes do Rei ao Ás do mesmo naipe. Clique numa carta e depois numa coluna; um segundo clique encontra uma coluna adequada. O monte à esquerda dá uma carta para cada coluna.","Formez des suites décroissantes du Roi à l’As d’une même couleur. Cliquez sur une carte puis sur une colonne ; un second clic trouve une colonne adaptée. La pioche à gauche distribue une carte par colonne.","Bilde absteigende Reihen vom König bis zum Ass in einer Farbe. Karte anklicken, dann Spalte; ein zweiter Klick sucht eine passende Spalte. Der Stapel links gibt jeder Spalte eine Karte.","Aynı renkte Papaz’dan As’a azalan diziler kurun. Bir karta, sonra bir sütuna tıklayın; ikinci tık uygun sütunu kendisi bulur. Soldaki deste her sütuna bir kart dağıtır.","按同一花色从 K 到 A 依次递减排列。点击一张牌，再点击一列；再次点击会自动找到合适的列。左侧牌堆会给每列各发一张牌。","एक ही सूट में बादशाह से इक्के तक घटते क्रम बनाएँ। कार्ड पर क्लिक करें, फिर कॉलम पर; दोबारा क्लिक करने से सही कॉलम अपने आप मिल जाता है। बाईं ओर की गड्डी हर कॉलम में एक कार्ड बाँटती है।"],
h_lines:["Щёлкните шарик и пустую клетку, куда его переставить: путь должен быть свободен. Пять и больше шариков одного цвета в линию исчезают. Если линия не собралась, появляются три новых шарика.","Шарды және оны қоятын бос ұяшықты басыңыз: жол бос болуы керек. Бір түсті бес не одан көп шар қатарға тұрса, жоғалады. Қатар жиналмаса, үш жаңа шар пайда болады.","Click a ball, then an empty cell to move it to; the path must be clear. Five or more balls of one colour in a line disappear. If no line forms, three new balls appear.","Haz clic en una bola y luego en una casilla vacía; el camino debe estar libre. Cinco o más bolas del mismo color en línea desaparecen. Si no se forma línea, aparecen tres bolas nuevas.","Clique numa bola e depois numa casa vazia; o caminho precisa estar livre. Cinco ou mais bolas da mesma cor em linha somem. Se não formar linha, surgem três bolas novas.","Cliquez sur une bille puis sur une case vide ; le chemin doit être libre. Cinq billes ou plus de même couleur alignées disparaissent. Sinon, trois nouvelles billes apparaissent.","Kugel anklicken, dann ein freies Feld; der Weg muss frei sein. Fünf oder mehr gleichfarbige Kugeln in einer Reihe verschwinden. Sonst erscheinen drei neue Kugeln.","Bir topa, sonra boş bir hücreye tıklayın; yol açık olmalı. Aynı renkte beş veya daha fazla top yan yana gelince kaybolur. Sıra oluşmazsa üç yeni top gelir.","点击一个球，再点击要移动到的空格；路径必须畅通。同色五个及以上连成一线会消除。若未消除，会出现三个新球。","एक गेंद पर क्लिक करें, फिर खाली खाने पर; रास्ता खाली होना चाहिए। एक रंग की पाँच या अधिक गेंदें एक लाइन में आने पर गायब हो जाती हैं। लाइन न बने तो तीन नई गेंदें आती हैं।"],
h_ttt:["Вы играете крестиками против компьютера. Первый ход переходит по очереди.","Сіз компьютерге қарсы крестикпен ойнайсыз. Бірінші жүріс кезекпен ауысады.","You play X against the computer. The first move alternates between games.","Juegas con X contra el ordenador. El primer turno se alterna en cada partida.","Você joga com X contra o computador. A primeira jogada alterna a cada partida.","Vous jouez les X contre l’ordinateur. Le premier coup alterne à chaque partie.","Du spielst X gegen den Computer. Der erste Zug wechselt jede Partie.","Bilgisayara karşı X ile oynarsınız. İlk hamle her oyunda sırayla değişir.","你执 X 与电脑对战，每局轮流先手。","आप कंप्यूटर के ख़िलाफ़ X से खेलते हैं। पहली चाल हर गेम में बदलती है।"],
h_sea:["Стреляйте по полю противника. Попали — стреляете ещё. Корабли не касаются друг друга, поэтому клетки вокруг потопленного отмечаются сами.","Қарсылас алаңына оқ атыңыз. Тигізсеңіз — тағы атасыз. Кемелер бір-біріне тимейді, сондықтан батырылған кеменің айналасы өзі белгіленеді.","Fire at the enemy board. A hit gives you another shot. Ships never touch, so cells around a sunk ship are marked automatically.","Dispara al tablero enemigo. Si aciertas, vuelves a disparar. Los barcos no se tocan, así que las casillas alrededor de uno hundido se marcan solas.","Atire no tabuleiro inimigo. Acertou, atira de novo. Os navios não se tocam, então as casas em volta de um afundado são marcadas sozinhas.","Tirez sur la grille ennemie. Touché : vous rejouez. Les navires ne se touchent pas, donc les cases autour d’un navire coulé sont marquées d’office.","Schieße auf das feindliche Feld. Bei einem Treffer schießt du erneut. Schiffe berühren sich nie, daher werden Felder um ein versenktes Schiff automatisch markiert.","Düşman alanına ateş edin. İsabet ederseniz tekrar atarsınız. Gemiler birbirine değmez, bu yüzden batan geminin çevresi kendiliğinden işaretlenir.","向敌方海域开炮。命中可以继续射击。舰船互不相邻，所以被击沉舰船周围的格子会自动标记。","दुश्मन के बोर्ड पर गोली चलाएँ। निशाना लगने पर फिर से चलाएँ। जहाज़ एक-दूसरे को नहीं छूते, इसलिए डूबे जहाज़ के आसपास के खाने अपने आप चिह्नित हो जाते हैं।"],
h_four:["Щёлкните по столбцу, чтобы бросить оранжевую фишку. Соберите четыре в ряд по горизонтали, вертикали или диагонали раньше компьютера.","Қызғылт сары фишканы тастау үшін бағанды басыңыз. Компьютерден бұрын көлденең, тік немесе диагональ бойынша төртеуін қатарға жинаңыз.","Click a column to drop an orange disc. Get four in a row horizontally, vertically or diagonally before the computer does.","Haz clic en una columna para soltar una ficha naranja. Consigue cuatro en línea en horizontal, vertical o diagonal antes que el ordenador.","Clique numa coluna para soltar uma peça laranja. Faça quatro em linha na horizontal, vertical ou diagonal antes do computador.","Cliquez sur une colonne pour lâcher un jeton orange. Alignez-en quatre à l’horizontale, à la verticale ou en diagonale avant l’ordinateur.","Klicke auf eine Spalte, um einen orangen Stein fallen zu lassen. Bilde vor dem Computer vier in einer Reihe – waagerecht, senkrecht oder diagonal.","Turuncu pulu bırakmak için bir sütuna tıklayın. Bilgisayardan önce yatay, dikey veya çapraz dört pul dizin.","点击一列投下橙色棋子。抢在电脑之前横、竖或斜连成四个。","नारंगी गोटी गिराने के लिए किसी कॉलम पर क्लिक करें। कंप्यूटर से पहले आड़ी, खड़ी या तिरछी चार की लाइन बनाएँ।"],
h_fifteen:["Расставьте фишки по порядку от 1 до 15. Щёлкните фишку рядом с пустой клеткой или двигайте стрелками. Фишки на своих местах становятся оранжевыми.","Фишкаларды 1-ден 15-ке дейін ретімен қойыңыз. Бос ұяшықтың жанындағы фишканы басыңыз немесе бағыттамалармен жылжытыңыз. Өз орнындағы фишкалар қызғылт сары болады.","Put the tiles in order from 1 to 15. Click a tile next to the gap or use the arrow keys. Tiles in their place turn orange.","Ordena las fichas del 1 al 15. Haz clic en una ficha junto al hueco o usa las flechas. Las fichas en su sitio se ponen naranjas.","Coloque as peças em ordem de 1 a 15. Clique numa peça ao lado do espaço vazio ou use as setas. Peças no lugar certo ficam laranja.","Rangez les pièces de 1 à 15. Cliquez sur une pièce voisine du trou ou utilisez les flèches. Les pièces bien placées deviennent orange.","Ordne die Steine von 1 bis 15. Klicke einen Stein neben der Lücke an oder nutze die Pfeiltasten. Richtig liegende Steine werden orange.","Taşları 1’den 15’e sıralayın. Boşluğun yanındaki taşa tıklayın veya ok tuşlarını kullanın. Yerindeki taşlar turuncu olur.","把方块按 1 到 15 排好。点击空格旁的方块或使用方向键。放对位置的方块会变成橙色。","टाइलों को 1 से 15 तक क्रम में लगाएँ। खाली जगह के पास की टाइल पर क्लिक करें या तीर वाली कुंजियाँ इस्तेमाल करें। सही जगह की टाइलें नारंगी हो जाती हैं।"],
h_memory:["Открывайте по две карты и запоминайте символы. Найдите все 10 пар за наименьшее число ходов.","Екі картадан ашып, белгілерді есте сақтаңыз. Барлық 10 жұпты ең аз жүріспен табыңыз.","Turn over two cards at a time and remember the symbols. Find all 10 pairs in as few moves as possible.","Gira dos cartas cada vez y recuerda los símbolos. Encuentra las 10 parejas con el menor número de movimientos.","Vire duas cartas por vez e memorize os símbolos. Encontre os 10 pares com o mínimo de jogadas.","Retournez deux cartes à la fois et retenez les symboles. Trouvez les 10 paires en un minimum de coups.","Decke jeweils zwei Karten auf und merke dir die Symbole. Finde alle 10 Paare mit möglichst wenigen Zügen.","Her seferinde iki kart açın ve sembolleri aklınızda tutun. 10 çiftin hepsini en az hamlede bulun.","每次翻开两张牌并记住图案。用最少的步数找出全部 10 对。","एक बार में दो कार्ड पलटें और चिह्न याद रखें। कम से कम चालों में सभी 10 जोड़े खोजें।"],
h_ark:["Двигайте платформу мышью, пальцем или стрелками. Щелчок или пробел запускает мяч, P — пауза.","Платформаны тінтуірмен, саусақпен немесе бағыттамалармен жылжытыңыз. Басу немесе бос орын допты ұшырады, P — үзіліс.","Move the paddle with the mouse, your finger or the arrow keys. Click or press Space to launch the ball, P to pause.","Mueve la pala con el ratón, el dedo o las flechas. Clic o espacio lanza la bola; P pausa.","Mova a raquete com o mouse, o dedo ou as setas. Clique ou espaço lança a bola; P pausa.","Déplacez la raquette à la souris, au doigt ou aux flèches. Clic ou Espace lance la balle, P pour la pause.","Bewege den Schläger mit Maus, Finger oder Pfeiltasten. Klick oder Leertaste startet den Ball, P pausiert.","Raketi fare, parmak veya ok tuşlarıyla hareket ettirin. Tıklama veya boşluk topu fırlatır, P duraklatır.","用鼠标、手指或方向键移动挡板。单击或空格发球，P 暂停。","पैडल को माउस, उँगली या तीर से चलाएँ। क्लिक या स्पेस से गेंद छोड़ें, P से रोकें।"],
h_word_ru:["Угадайте существительное из 5 букв за 6 попыток. Зелёная буква стоит на своём месте, жёлтая есть в слове, но в другом месте. Ё пишется как Е.","5 әріптен тұратын орысша зат есімді 6 әрекетте табыңыз. Жасыл әріп өз орнында, сарысы сөзде бар, бірақ басқа орында. Ё әрпі Е деп жазылады.","","","","","","","",""],
h_word_en:["","","Guess the 5-letter English word in 6 tries. Green letters are in the right spot; yellow ones are in the word but elsewhere.","Adivina la palabra inglesa de 5 letras en 6 intentos. Verde: letra en su sitio; amarillo: está en la palabra, pero en otro lugar.","Adivinhe a palavra em inglês de 5 letras em 6 tentativas. Verde: letra no lugar certo; amarelo: está na palavra, mas em outra posição.","Devinez le mot anglais de 5 lettres en 6 essais. Vert : bonne place ; jaune : la lettre est dans le mot, mais ailleurs.","Errate das englische Wort mit 5 Buchstaben in 6 Versuchen. Grün: richtige Stelle; gelb: im Wort, aber an anderer Stelle.","5 harfli İngilizce kelimeyi 6 denemede bulun. Yeşil harf doğru yerde; sarı harf kelimede var ama başka yerde.","在 6 次内猜出一个 5 个字母的英文单词。绿色表示字母位置正确，黄色表示字母在单词中但位置不对。","6 कोशिशों में 5 अक्षरों का अंग्रेज़ी शब्द बूझें। हरा अक्षर सही जगह पर है; पीला शब्द में है, पर दूसरी जगह।"],
foot:["Игры сами встают на паузу, когда вы переключаетесь на другую вкладку или игру. Рекорды хранятся в этом браузере и никуда не отправляются.","Басқа бетке немесе ойынға ауысқанда ойындар өздігінен тоқтайды. Рекордтар осы браузерде сақталады және ешқайда жіберілмейді.","Games pause automatically when you switch to another tab or game. Records are stored in this browser and never sent anywhere.","Los juegos se pausan solos al cambiar de pestaña o de juego. Los récords se guardan en este navegador y no se envían a ningún sitio.","Os jogos pausam sozinhos quando você muda de aba ou de jogo. Os recordes ficam neste navegador e não são enviados a lugar nenhum.","Les jeux se mettent en pause quand vous changez d’onglet ou de jeu. Les records restent dans ce navigateur et ne sont envoyés nulle part.","Spiele pausieren automatisch, wenn du den Tab oder das Spiel wechselst. Rekorde bleiben in diesem Browser und werden nirgendwohin gesendet.","Başka sekmeye veya oyuna geçtiğinizde oyunlar kendiliğinden durur. Rekorlar bu tarayıcıda saklanır ve hiçbir yere gönderilmez.","切换到其他标签页或游戏时，游戏会自动暂停。记录保存在本浏览器中，不会发送到任何地方。","दूसरे टैब या गेम पर जाने पर गेम अपने आप रुक जाते हैं। रिकॉर्ड इसी ब्राउज़र में रहते हैं और कहीं नहीं भेजे जाते।"],
m_sol_win:["Пасьянс сошёлся за {n} ходов!","Пасьянс {n} жүрісте жиналды!","Solved in {n} moves!","¡Resuelto en {n} movimientos!","Resolvido em {n} jogadas!","Réussi en {n} coups !","Gelöst in {n} Zügen!","{n} hamlede çözüldü!","{n} 步完成！","{n} चालों में पूरा!"],
m_boom:["Мина! Попробуйте ещё раз.","Мина! Қайта көріңіз.","Boom! Try again.","¡Mina! Inténtalo de nuevo.","Mina! Tente de novo.","Boum ! Réessayez.","Mine! Versuch es noch mal.","Mayın! Tekrar deneyin.","踩雷了！再试一次。","माइन! फिर से कोशिश करें।"],
m_mines_win:["Победа за {t} с","{t} с ішінде жеңіс","Cleared in {t} s","Ganaste en {t} s","Vitória em {t} s","Gagné en {t} s","Geschafft in {t} s","{t} sn’de kazandınız","{t} 秒获胜","{t} से. में जीत"],
m_rec:[" — новый рекорд!"," — жаңа рекорд!"," — new record!"," — ¡nuevo récord!"," — novo recorde!"," — nouveau record !"," — neuer Rekord!"," — yeni rekor!"," — 新纪录！"," — नया रिकॉर्ड!"],
m_2048:["2048! Можно играть дальше.","2048! Әрі қарай ойнай беруге болады.","2048! You can keep playing.","¡2048! Puedes seguir jugando.","2048! Você pode continuar jogando.","2048 ! Vous pouvez continuer.","2048! Du kannst weiterspielen.","2048! Oynamaya devam edebilirsiniz.","2048！可以继续玩。","2048! आप खेलना जारी रख सकते हैं।"],
m_2048_over:["Ходов больше нет. Счёт: {n}","Жүріс қалмады. Ұпай: {n}","No moves left. Score: {n}","No quedan movimientos. Puntos: {n}","Sem jogadas. Pontos: {n}","Plus de coups possibles. Score : {n}","Keine Züge mehr. Punkte: {n}","Hamle kalmadı. Puan: {n}","无路可走。得分：{n}","कोई चाल नहीं बची। स्कोर: {n}"],
m_over_pts:["Игра окончена. Очки: {n}","Ойын аяқталды. Ұпай: {n}","Game over. Points: {n}","Fin del juego. Puntos: {n}","Fim de jogo. Pontos: {n}","Partie terminée. Points : {n}","Spiel vorbei. Punkte: {n}","Oyun bitti. Puan: {n}","游戏结束。分数：{n}","गेम ख़त्म। अंक: {n}"],
m_newrec:["Новый рекорд: {n}!","Жаңа рекорд: {n}!","New record: {n}!","¡Nuevo récord: {n}!","Novo recorde: {n}!","Nouveau record : {n} !","Neuer Rekord: {n}!","Yeni rekor: {n}!","新纪录：{n}！","नया रिकॉर्ड: {n}!"],
m_snake_over:["Игра окончена. Яблок: {n}","Ойын аяқталды. Алма: {n}","Game over. Apples: {n}","Fin del juego. Manzanas: {n}","Fim de jogo. Maçãs: {n}","Partie terminée. Pommes : {n}","Spiel vorbei. Äpfel: {n}","Oyun bitti. Elma: {n}","游戏结束。苹果：{n}","गेम ख़त्म। सेब: {n}"],
c_over:["Игра окончена","Ойын аяқталды","Game over","Fin del juego","Fim de jogo","Partie terminée","Spiel vorbei","Oyun bitti","游戏结束","गेम ख़त्म"],
c_pause:["Пауза","Үзіліс","Paused","Pausa","Pausado","Pause","Pause","Duraklatıldı","已暂停","रुका हुआ"],
c_resume:["P — продолжить","P — жалғастыру","P to resume","P para continuar","P para continuar","P pour reprendre","P zum Fortsetzen","Devam için P","按 P 继续","P दबाकर जारी रखें"],
c_start:["Нажмите «Старт» или Enter","«Бастау» немесе Enter басыңыз","Press Start or Enter","Pulsa Empezar o Enter","Toque em Começar ou Enter","Appuyez sur Jouer ou Entrée","Start oder Enter drücken","Başla’ya ya da Enter’a basın","点击开始或按 Enter","शुरू या Enter दबाएँ"],
c_tap:["Щёлкните по полю или нажмите пробел","Алаңды басыңыз немесе бос орынды басыңыз","Click the field or press Space","Haz clic en el campo o pulsa espacio","Clique no campo ou aperte espaço","Cliquez sur le terrain ou appuyez sur Espace","Aufs Feld klicken oder Leertaste drücken","Alana tıklayın veya boşluğa basın","点击场地或按空格","मैदान पर क्लिक करें या स्पेस दबाएँ"],
c_launch:["Щелчок или пробел — запустить мяч","Басу немесе бос орын — допты ұшыру","Click or Space to launch the ball","Clic o espacio para lanzar la bola","Clique ou espaço para lançar a bola","Clic ou Espace pour lancer la balle","Klick oder Leertaste startet den Ball","Topu fırlatmak için tıklayın veya boşluk","单击或空格发球","गेंद छोड़ने के लिए क्लिक या स्पेस"],
m_su_win:["Решено за {m} мин {s} с!","{m} мин {s} с ішінде шешілді!","Solved in {m} min {s} s!","¡Resuelto en {m} min {s} s!","Resolvido em {m} min {s} s!","Résolu en {m} min {s} s !","Gelöst in {m} min {s} s!","{m} dk {s} sn’de çözüldü!","用时 {m} 分 {s} 秒完成！","{m} मिनट {s} सेकंड में हल!"],
sp_info:["Раздач осталось: {a} · Собрано: {b} из 8","Қалған тарату: {a} · Жиналды: {b} / 8","Deals left: {a} · Completed: {b} of 8","Repartos: {a} · Completadas: {b} de 8","Distribuições: {a} · Completas: {b} de 8","Donnes restantes : {a} · Complétées : {b} sur 8","Restliche Austeilungen: {a} · Fertig: {b} von 8","Kalan dağıtım: {a} · Tamamlanan: {b}/8","剩余发牌：{a} · 已完成：{b}/8","बचे बँटवारे: {a} · पूरे: 8 में से {b}"],
m_sp_empty:["Перед раздачей заполните пустые столбцы.","Таратар алдында бос бағандарды толтырыңыз.","Fill the empty columns before dealing.","Llena las columnas vacías antes de repartir.","Preencha as colunas vazias antes de distribuir.","Remplissez les colonnes vides avant de distribuer.","Fülle erst die leeren Spalten.","Dağıtmadan önce boş sütunları doldurun.","发牌前请先填满空列。","बाँटने से पहले खाली कॉलम भरें।"],
m_sp_win:["Пасьянс собран за {n} ходов!","Пасьянс {n} жүрісте жиналды!","Solved in {n} moves!","¡Resuelto en {n} movimientos!","Resolvido em {n} jogadas!","Réussi en {n} coups !","Gelöst in {n} Zügen!","{n} hamlede çözüldü!","{n} 步完成！","{n} चालों में पूरा!"],
m_ln_block:["Туда не пройти: путь перекрыт.","Ол жаққа өту мүмкін емес: жол жабық.","Can’t get there: the path is blocked.","No se puede llegar: el camino está bloqueado.","Não dá para chegar: o caminho está bloqueado.","Impossible d’y aller : le chemin est bloqué.","Dorthin geht es nicht: der Weg ist versperrt.","Oraya gidilemez: yol kapalı.","无法到达：路径被挡住了。","वहाँ नहीं जा सकते: रास्ता बंद है।"],
m_ln_over:["Поле заполнено. Итог: {n} очков.","Алаң толды. Нәтиже: {n} ұпай.","The board is full. Final score: {n}.","Tablero lleno. Resultado: {n} puntos.","Tabuleiro cheio. Resultado: {n} pontos.","Plateau plein. Score final : {n}.","Das Feld ist voll. Ergebnis: {n} Punkte.","Alan doldu. Sonuç: {n} puan.","棋盘已满。最终得分：{n}。","बोर्ड भर गया। अंतिम स्कोर: {n}।"],
m_youwin:["Вы победили!","Сіз жеңдіңіз!","You win!","¡Has ganado!","Você venceu!","Vous avez gagné !","Du hast gewonnen!","Kazandınız!","你赢了！","आप जीत गए!"],
m_cpuwin:["Компьютер выиграл.","Компьютер жеңді.","The computer wins.","Gana el ordenador.","O computador venceu.","L’ordinateur gagne.","Der Computer gewinnt.","Bilgisayar kazandı.","电脑获胜。","कंप्यूटर जीत गया।"],
m_draw:["Ничья.","Тең.","Draw.","Empate.","Empate.","Match nul.","Unentschieden.","Berabere.","平局。","ड्रॉ।"],
m_yourturn:["Ваш ход.","Сіздің жүрісіңіз.","Your move.","Tu turno.","Sua vez.","À vous de jouer.","Du bist dran.","Sıra sizde.","轮到你了。","आपकी चाल।"],
m_cpufirst:["Компьютер ходит первым.","Компьютер бірінші жүреді.","The computer moves first.","El ordenador empieza.","O computador começa.","L’ordinateur commence.","Der Computer beginnt.","Bilgisayar başlıyor.","电脑先手。","कंप्यूटर पहले चलेगा।"],
st_start:["Ваш ход: стреляйте по полю противника.","Сіздің жүрісіңіз: қарсылас алаңына атыңыз.","Your turn: fire at the enemy board.","Tu turno: dispara al tablero enemigo.","Sua vez: atire no tabuleiro inimigo.","À vous : tirez sur la grille ennemie.","Du bist dran: schieße auf das feindliche Feld.","Sıra sizde: düşman alanına ateş edin.","轮到你：向敌方海域开炮。","आपकी बारी: दुश्मन के बोर्ड पर गोली चलाएँ।"],
st_miss:["Мимо. Ход противника…","Тимеді. Қарсыластың жүрісі…","Miss. Enemy’s turn…","Agua. Turno del enemigo…","Água. Vez do inimigo…","Raté. Au tour de l’ennemi…","Daneben. Der Gegner ist dran…","Iska. Sıra düşmanda…","未命中。敌方回合……","चूक गए। दुश्मन की बारी…"],
st_sunk:["Корабль потоплен! Стреляйте ещё.","Кеме батырылды! Тағы атыңыз.","Ship sunk! Fire again.","¡Barco hundido! Dispara otra vez.","Navio afundado! Atire de novo.","Navire coulé ! Tirez encore.","Schiff versenkt! Schieß noch mal.","Gemi battı! Tekrar ateş edin.","击沉一艘！继续开炮。","जहाज़ डूब गया! फिर से चलाएँ।"],
st_hit:["Попадание! Стреляйте ещё.","Тиді! Тағы атыңыз.","Hit! Fire again.","¡Tocado! Dispara otra vez.","Acertou! Atire de novo.","Touché ! Tirez encore.","Treffer! Schieß noch mal.","İsabet! Tekrar ateş edin.","命中！继续开炮。","निशाना लगा! फिर से चलाएँ।"],
st_cmiss:["Противник промахнулся. Ваш ход.","Қарсылас тигізе алмады. Сіздің жүрісіңіз.","The enemy missed. Your turn.","El enemigo falló. Tu turno.","O inimigo errou. Sua vez.","L’ennemi a raté. À vous.","Der Gegner hat verfehlt. Du bist dran.","Düşman ıskaladı. Sıra sizde.","敌方未命中。轮到你。","दुश्मन चूक गया। आपकी बारी।"],
st_csunk:["Противник потопил ваш корабль!","Қарсылас сіздің кемеңізді батырды!","The enemy sank your ship!","¡El enemigo hundió tu barco!","O inimigo afundou seu navio!","L’ennemi a coulé votre navire !","Der Gegner hat dein Schiff versenkt!","Düşman geminizi batırdı!","敌方击沉了你的一艘船！","दुश्मन ने आपका जहाज़ डुबो दिया!"],
st_chit:["Противник попал!","Қарсылас тигізді!","The enemy hit you!","¡El enemigo te ha dado!","O inimigo acertou!","L’ennemi vous a touché !","Der Gegner hat getroffen!","Düşman isabet ettirdi!","敌方命中！","दुश्मन का निशाना लगा!"],
m_sea_lose:["Противник потопил весь ваш флот. Попробуйте ещё раз!","Қарсылас бүкіл флотыңызды батырды. Қайта көріңіз!","The enemy sank your whole fleet. Try again!","El enemigo hundió toda tu flota. ¡Inténtalo de nuevo!","O inimigo afundou toda a sua frota. Tente de novo!","L’ennemi a coulé toute votre flotte. Réessayez !","Der Gegner hat deine ganze Flotte versenkt. Versuch es noch mal!","Düşman tüm filonuzu batırdı. Tekrar deneyin!","敌方击沉了你的全部舰队。再试一次！","दुश्मन ने आपका पूरा बेड़ा डुबो दिया। फिर से कोशिश करें!"],
m_sea_win:["Победа! Флот противника потоплен за {n} выстрелов.","Жеңіс! Қарсылас флоты {n} атыспен батырылды.","Victory! Enemy fleet sunk in {n} shots.","¡Victoria! Flota enemiga hundida en {n} disparos.","Vitória! Frota inimiga afundada em {n} tiros.","Victoire ! Flotte ennemie coulée en {n} tirs.","Sieg! Feindliche Flotte mit {n} Schüssen versenkt.","Zafer! Düşman filosu {n} atışta batırıldı.","胜利！用 {n} 炮击沉了敌方舰队。","जीत! {n} शॉट में दुश्मन का बेड़ा डुबो दिया।"],
m_sea_noshuf:["Переставить корабли можно только до первого выстрела.","Кемелерді тек алғашқы атысқа дейін қайта қоюға болады.","Ships can only be reshuffled before the first shot.","Solo puedes recolocar los barcos antes del primer disparo.","Só é possível reposicionar os navios antes do primeiro tiro.","Les navires ne peuvent être replacés qu’avant le premier tir.","Schiffe lassen sich nur vor dem ersten Schuss neu setzen.","Gemiler yalnızca ilk atıştan önce karıştırılabilir.","只能在第一炮之前重新布阵。","जहाज़ सिर्फ़ पहली गोली से पहले दोबारा रखे जा सकते हैं।"],
m_f15_win:["Собрано за {n} ходов и {t} с","{n} жүріс пен {t} с ішінде жиналды","Solved in {n} moves and {t} s","Resuelto en {n} movimientos y {t} s","Resolvido em {n} jogadas e {t} s","Résolu en {n} coups et {t} s","Gelöst in {n} Zügen und {t} s","{n} hamle ve {t} sn’de çözüldü","{n} 步、{t} 秒完成","{n} चालों और {t} सेकंड में हल"],
m_mem_win:["Все пары найдены за {n} ходов","Барлық жұп {n} жүрісте табылды","All pairs found in {n} moves","Todas las parejas en {n} movimientos","Todos os pares em {n} jogadas","Toutes les paires trouvées en {n} coups","Alle Paare in {n} Zügen gefunden","Tüm çiftler {n} hamlede bulundu","用 {n} 步找到全部配对","{n} चालों में सारे जोड़े मिले"],
m_ark_lvl:["Уровень {n}! Мяч стал быстрее.","{n}-деңгей! Доп жылдамдады.","Level {n}! The ball is faster now.","¡Nivel {n}! La bola va más rápido.","Nível {n}! A bola ficou mais rápida.","Niveau {n} ! La balle accélère.","Level {n}! Der Ball ist schneller.","Seviye {n}! Top hızlandı.","第 {n} 关！球速加快了。","स्तर {n}! गेंद अब तेज़ है।"],
m_wd_5:["Нужно 5 букв.","5 әріп керек.","Enter 5 letters.","Faltan letras: son 5.","São necessárias 5 letras.","Il faut 5 lettres.","Bitte 5 Buchstaben.","5 harf gerekli.","需要 5 个字母。","5 अक्षर चाहिए।"],
m_wd_win:["Верно! Слово угадано с попытки №{n}.","Дұрыс! Сөз {n}-әрекетте табылды.","Correct! Solved on try {n}.","¡Correcto! Acertaste en el intento {n}.","Certo! Acertou na tentativa {n}.","Bravo ! Trouvé à l’essai {n}.","Richtig! Gelöst im {n}. Versuch.","Doğru! {n}. denemede bildiniz.","答对了！第 {n} 次猜中。","सही! {n}वीं कोशिश में बूझ लिया।"],
m_wd_lose:["Не угадано. Было слово «{w}».","Табылмады. Сөз «{w}» еді.","Out of tries. The word was “{w}”.","Sin intentos. La palabra era «{w}».","Acabaram as tentativas. A palavra era “{w}”.","Perdu. Le mot était « {w} ».","Leider nicht. Das Wort war „{w}“.","Bilemediniz. Kelime “{w}” idi.","没猜中。答案是“{w}”。","नहीं बूझ पाए। शब्द था “{w}”।"],
u_mv:["{n} х.","{n} жүр.","{n} mv","{n} mov.","{n} jog.","{n} coups","{n} Züge","{n} hm.","{n} 步","{n} चालें"],
u_s:["{n} с","{n} с","{n} s","{n} s","{n} s","{n} s","{n} s","{n} sn","{n} 秒","{n} से."],
fb_t:["Обратная связь","Кері байланыс","Feedback","Comentarios","Feedback","Vos retours","Feedback","Geri bildirim","意见反馈","प्रतिक्रिया"],
fb_p:["Нашли ошибку или хотите новую игру? Напишите — мы читаем каждое сообщение.","Қате таптыңыз ба, әлде жаңа ойын керек пе? Жазыңыз — әр хатты оқимыз.","Found a bug or want a new game? Tell us — we read every message.","¿Has encontrado un error o quieres un juego nuevo? Escríbenos: leemos todos los mensajes.","Achou um erro ou quer um jogo novo? Escreva — lemos todas as mensagens.","Un bug ou une idée de jeu ? Écrivez-nous : nous lisons chaque message.","Fehler gefunden oder Wunsch nach einem neuen Spiel? Schreib uns – wir lesen jede Nachricht.","Bir hata mı buldunuz, yoksa yeni bir oyun mu istiyorsunuz? Yazın — her mesajı okuyoruz.","发现了问题或想要新游戏？告诉我们，每条留言我们都会看。","कोई गड़बड़ी मिली या नया गेम चाहिए? लिखें — हम हर संदेश पढ़ते हैं।"],
fb_msg:["Сообщение","Хабарлама","Message","Mensaje","Mensagem","Message","Nachricht","Mesaj","留言","संदेश"],
fb_mail:["Email для ответа (необязательно)","Жауап үшін email (міндетті емес)","Email for a reply (optional)","Email para responderte (opcional)","Email para resposta (opcional)","E-mail pour vous répondre (facultatif)","E-Mail für eine Antwort (optional)","Yanıt için e-posta (isteğe bağlı)","回复邮箱（可选）","जवाब के लिए ईमेल (वैकल्पिक)"],
fb_send:["Отправить","Жіберу","Send","Enviar","Enviar","Envoyer","Senden","Gönder","发送","भेजें"],
fb_ok:["Спасибо! Сообщение отправлено.","Рахмет! Хабарлама жіберілді.","Thank you! Your message has been sent.","¡Gracias! Mensaje enviado.","Obrigado! Mensagem enviada.","Merci ! Message envoyé.","Danke! Nachricht gesendet.","Teşekkürler! Mesajınız gönderildi.","谢谢！留言已发送。","धन्यवाद! संदेश भेज दिया गया।"],
fb_err:["Не удалось отправить. Попробуйте позже.","Жіберу мүмкін болмады. Кейінірек көріңіз.","Couldn’t send. Please try again later.","No se pudo enviar. Inténtalo más tarde.","Não foi possível enviar. Tente mais tarde.","Envoi impossible. Réessayez plus tard.","Senden fehlgeschlagen. Bitte später erneut versuchen.","Gönderilemedi. Lütfen daha sonra deneyin.","发送失败，请稍后再试。","भेजा नहीं जा सका। बाद में कोशिश करें।"],
fb_off:["Форма скоро заработает.","Форма жақында іске қосылады.","The form will be available soon.","El formulario estará disponible pronto.","O formulário estará disponível em breve.","Le formulaire sera bientôt disponible.","Das Formular ist bald verfügbar.","Form yakında kullanılabilir olacak.","表单即将开放。","फ़ॉर्म जल्द उपलब्ध होगा।"],
fb_sending:["Отправляем…","Жіберілуде…","Sending…","Enviando…","Enviando…","Envoi…","Wird gesendet…","Gönderiliyor…","发送中……","भेजा जा रहा है…"],
dn_t:["Поддержать проект","Жобаны қолдау","Support the project","Apoya el proyecto","Apoie o projeto","Soutenir le projet","Projekt unterstützen","Projeyi destekleyin","支持本项目","प्रोजेक्ट का साथ दें"],
dn_p:["Сайт бесплатный и без рекламы. Если игры скрашивают ваши перерывы, можно поддержать его развитие — по желанию.","Сайт тегін және жарнамасыз. Ойындар үзілістеріңізді көңілді етсе, оның дамуына өз қалауыңызбен қолдау көрсете аласыз.","The site is free and ad-free. If the games brighten your breaks, you can support it — entirely optional.","El sitio es gratuito y sin anuncios. Si los juegos alegran tus descansos, puedes apoyarlo, solo si quieres.","O site é gratuito e sem anúncios. Se os jogos alegram suas pausas, você pode apoiá-lo — só se quiser.","Le site est gratuit et sans pub. Si les jeux égayent vos pauses, vous pouvez le soutenir — c’est facultatif.","Die Seite ist kostenlos und werbefrei. Wenn dir die Spiele die Pause versüßen, kannst du sie freiwillig unterstützen.","Site ücretsiz ve reklamsızdır. Oyunlar molalarınızı güzelleştiriyorsa, dilerseniz destek olabilirsiniz.","本站免费且无广告。如果这些游戏让你的休息更愉快，欢迎自愿支持。","साइट मुफ़्त है और बिना विज्ञापन के। अगर गेम आपके ब्रेक को बेहतर बनाते हैं, तो आप चाहें तो सहयोग कर सकते हैं।"],
dn_copy:["Копировать","Көшіру","Copy","Copiar","Copiar","Copier","Kopieren","Kopyala","复制","कॉपी करें"],
dn_copied:["Скопировано","Көшірілді","Copied","Copiado","Copiado","Copié","Kopiert","Kopyalandı","已复制","कॉपी हो गया"]
};

const LI=(()=>{let l=document.documentElement.dataset.lang||null;if(!l)try{l=localStorage.getItem('pereryv_lang')}catch(e){}if(!l||!LANGS.some(x=>x[0]===l)){const n=(navigator.language||'en').slice(0,2).toLowerCase();l=LANGS.some(x=>x[0]===n)?n:'en'}return LANGS.findIndex(x=>x[0]===l)})();
const LANG=LANGS[LI][0];
if(document.documentElement.dataset.lang)try{localStorage.setItem('pereryv_lang',LANG)}catch(e){}
if(document.documentElement.dataset.root!==undefined){const h=location.hash.slice(1);location.replace('/'+LANG+'/'+(h?h+'/':''))}
function T(k,v){const a=I18N[k];let s=a?(a[LI]||a[2]||a[0]):k;if(v)for(const p in v)s=s.split('{'+p+'}').join(v[p]);return s}
const $=s=>document.querySelector(s);
const store={get(k,d){try{const v=localStorage.getItem('pereryv_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pereryv_'+k,JSON.stringify(v))}catch(e){}}};
const msg=(id,t)=>{$('#'+id).textContent=t};
const games={};let cur=null;

function swipe(el,cb){let x0=null,y0=0;
  el.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
  el.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;cb(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'))});
}

/* ---------- Косынка ---------- */
games.solitaire=(()=>{
  const S='♠♥♦♣',RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const top=$('#sol-top'),tab=$('#sol-tab');
  let st,hist=[],sel=null,moves=0,done=false,wins=store.get('solwins',0);
  const red=c=>c.s===1||c.s===2;
  const pile=p=>p==='stock'?st.stock:p==='waste'?st.waste:p[0]==='f'?st.f[+p[1]]:st.t[+p[1]];
  function deal(){
    const d=[];for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({s,r,up:false});
    for(let i=d.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}
    st={stock:[],waste:[],f:[[],[],[],[]],t:[[],[],[],[],[],[],[]]};
    for(let i=0;i<7;i++)for(let j=i;j<7;j++){const c=d.pop();c.up=j===i;st.t[j].push(c)}
    st.stock=d;hist=[];sel=null;moves=0;done=false;msg('sol-msg','');render();
  }
  const save=()=>{hist.push(JSON.stringify(st));if(hist.length>300)hist.shift()};
  function canT(c,dst){const t=dst[dst.length-1];return t?(t.up&&red(t)!==red(c)&&t.r===c.r+1):c.r===13}
  function canF(c,dst){const t=dst[dst.length-1];return t?(t.s===c.s&&t.r+1===c.r):c.r===1}
  function move(from,i,to){
    if(from===to)return false;
    const src=pile(from),dst=pile(to),cs=src.slice(i);
    if(!cs.length)return false;
    if(to[0]==='f'){if(cs.length!==1||!canF(cs[0],dst))return false}
    else if(to[0]==='t'){if(!canT(cs[0],dst))return false}
    else return false;
    save();src.splice(i);dst.push(...cs);
    const n=src[src.length-1];if(from[0]==='t'&&n&&!n.up)n.up=true;
    moves++;return true;
  }
  function toFound(from,i){const src=pile(from);if(!src.length||i!==src.length-1)return false;for(let k=0;k<4;k++)if(move(from,i,'f'+k))return true;return false}
  function click(p,i){
    if(p==='stock'){
      if(!st.stock.length&&!st.waste.length)return;
      save();
      if(st.stock.length){const c=st.stock.pop();c.up=true;st.waste.push(c)}
      else{st.stock=st.waste.reverse();st.stock.forEach(c=>c.up=false);st.waste=[]}
      sel=null;moves++;render();return;
    }
    const pl=pile(p);
    if(sel){
      const w=sel;sel=null;
      if(w.p===p&&(w.i===i||p[0]!=='t')){toFound(w.p,w.i);render();return}
      if(move(w.p,w.i,p)){render();return}
    }
    if(i<0||!pl.length){render();return}
    if(p[0]!=='t')i=pl.length-1;
    if(!pl[i].up){render();return}
    sel={p,i};render();
  }
  function auto(){let any=true;while(any){any=false;for(const p of ['waste','t0','t1','t2','t3','t4','t5','t6']){const pl=pile(p);if(pl.length&&toFound(p,pl.length-1))any=true}}sel=null;render()}
  function cardH(c,p,i){
    if(!c.up)return `<div class="card back" data-p="${p}" data-i="${i}"></div>`;
    const s=sel&&sel.p===p&&i>=sel.i?' sel':'';
    return `<div class="card${red(c)?' red':''}${s}" data-p="${p}" data-i="${i}"><span>${RN[c.r]}${S[c.s]}</span><b>${S[c.s]}</b></div>`;
  }
  const slot=(p,inner,label)=>`<div class="slot" data-p="${p}" data-i="-1">${inner||`<i>${label}</i>`}</div>`;
  function render(){
    top.innerHTML=slot('stock',st.stock.length?`<div class="card back" data-p="stock" data-i="0"></div>`:'','↻')
      +slot('waste',st.waste.length?cardH(st.waste[st.waste.length-1],'waste',st.waste.length-1):'','')
      +'<div></div>'
      +st.f.map((f,k)=>slot('f'+k,f.length?cardH(f[f.length-1],'f'+k,f.length-1):'',S[k])).join('');
    tab.innerHTML=st.t.map((col,k)=>`<div class="slot col" data-p="t${k}" data-i="-1">${col.map((c,i)=>cardH(c,'t'+k,i)).join('')}</div>`).join('');
    $('#sol-moves').textContent=moves;$('#sol-wins').textContent=wins;
    if(!done&&st.f.every(f=>f.length===13)){done=true;wins++;store.set('solwins',wins);$('#sol-wins').textContent=wins;msg('sol-msg',T('m_sol_win',{n:moves}))}
  }
  $('#sol').addEventListener('click',e=>{const el=e.target.closest('[data-p]');if(el)click(el.dataset.p,+el.dataset.i)});
  $('#sol-new').addEventListener('click',deal);
  $('#sol-undo').addEventListener('click',()=>{if(hist.length){st=JSON.parse(hist.pop());sel=null;moves=Math.max(0,moves-1);render()}});
  $('#sol-auto').addEventListener('click',auto);
  deal();
  return {};
})();

/* ---------- Сапёр ---------- */
games.mines=(()=>{
  const grid=$('#ms-grid'),L={easy:[9,9,10],mid:[16,16,40]};
  let W,H,N,cells,over,first,flags,tm,t0,flagMode=false,lp,lpFired=false,best=store.get('minesbest',{});
  function init(){
    [W,H,N]=L[$('#ms-lvl').value];
    cells=Array.from({length:W*H},()=>({m:0,o:0,f:0,n:0}));
    over=false;first=true;flags=0;clearInterval(tm);$('#ms-time').textContent='0';
    grid.style.setProperty('--w',W);msg('ms-msg','');render();
  }
  function nb(i){const x=i%W,y=i/W|0,r=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const a=x+dx,b=y+dy;if(a>=0&&a<W&&b>=0&&b<H)r.push(b*W+a)}return r}
  function plant(safe){const ban=new Set([safe,...nb(safe)]);let k=0;while(k<N){const i=Math.random()*W*H|0;if(ban.has(i)||cells[i].m)continue;cells[i].m=1;k++}cells.forEach((c,i)=>c.n=nb(i).filter(j=>cells[j].m).length)}
  function reveal(i){const q=[i];while(q.length){const j=q.pop(),c=cells[j];if(c.o||c.f)continue;c.o=1;if(!c.n&&!c.m)q.push(...nb(j))}}
  function boom(i){over=true;clearInterval(tm);cells.forEach(c=>{if(c.m)c.o=1});cells[i].hit=1;msg('ms-msg',T('m_boom'))}
  function act(i,flag){
    if(over)return;const c=cells[i];
    if(flag){if(!c.o){c.f^=1;flags+=c.f?1:-1}render();return}
    if(c.f)return;
    if(first){first=false;plant(i);t0=Date.now();tm=setInterval(()=>{$('#ms-time').textContent=(Date.now()-t0)/1000|0},250)}
    if(c.o){if(c.n){const ns=nb(i);if(ns.filter(j=>cells[j].f).length===c.n)for(const j of ns){if(over)break;if(!cells[j].f&&!cells[j].o){if(cells[j].m)boom(j);else reveal(j)}}}}
    else if(c.m)boom(i);else reveal(i);
    if(!over&&cells.every(c=>c.o||c.m)){
      over=true;clearInterval(tm);const t=Math.round((Date.now()-t0)/100)/10,lv=$('#ms-lvl').value;
      cells.forEach(c=>{if(c.m&&!c.f){c.f=1;flags++}});
      const rec=!best[lv]||t<best[lv];if(rec){best[lv]=t;store.set('minesbest',best)}
      msg('ms-msg',T('m_mines_win',{t})+(rec?T('m_rec'):''));
    }
    render();
  }
  function render(){
    grid.innerHTML=cells.map((c,i)=>`<button data-i="${i}" class="${c.o?'o':''}${c.hit?' hit':''}" data-n="${c.o&&!c.m?c.n:''}" aria-label="Клетка ${i%W+1}, ${(i/W|0)+1}">${c.o?(c.m?'✹':(c.n||'')):(c.f?'⚑':'')}</button>`).join('');
    $('#ms-left').textContent=N-flags;const b=best[$('#ms-lvl').value];$('#ms-best').textContent=b?T('u_s',{n:b}):'—';
  }
  grid.addEventListener('pointerdown',e=>{lpFired=false;if(e.pointerType==='mouse')return;const b=e.target.closest('button');if(!b)return;lp=setTimeout(()=>{lpFired=true;act(+b.dataset.i,true)},420)});
  ['pointerup','pointerleave','pointercancel'].forEach(t=>grid.addEventListener(t,()=>clearTimeout(lp)));
  grid.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||lpFired){lpFired=false;return}act(+b.dataset.i,flagMode)});
  grid.addEventListener('contextmenu',e=>{e.preventDefault();const b=e.target.closest('button');if(b&&!lpFired)act(+b.dataset.i,true)});
  $('#ms-new').addEventListener('click',init);$('#ms-lvl').addEventListener('change',init);
  $('#ms-flag').addEventListener('click',e=>{flagMode=!flagMode;e.currentTarget.setAttribute('aria-pressed',flagMode)});
  init();
  return {};
})();

/* ---------- 2048 ---------- */
games['2048']=(()=>{
  const el=$('#t-grid');
  const COL={2:['#f2f2f3','#16171a'],4:['#dcdee2','#16171a'],8:['#ffd2b8','#16171a'],16:['#ffb38a','#16171a'],32:['#ff905a','#fff'],64:['#ff6a26','#fff'],128:['#ff4f00','#fff'],256:['#e04500','#fff'],512:['#c23b00','#fff'],1024:['#9e3000','#fff'],2048:['#ffd23f','#16171a']};
  let g,score,prev=null,won,best=store.get('2048',0);
  function add(){const e=[];g.forEach((v,i)=>{if(!v)e.push(i)});if(e.length)g[e[Math.random()*e.length|0]]=Math.random()<.9?2:4}
  function init(){g=Array(16).fill(0);score=0;won=false;prev=null;add();add();msg('t-msg','');render()}
  function line(a){const b=a.filter(v=>v),r=[];for(let i=0;i<b.length;i++){if(b[i]===b[i+1]){const v=b[i]*2;r.push(v);score+=v;if(v===2048&&!won){won=true;msg('t-msg',T('m_2048'))}i++}else r.push(b[i])}while(r.length<4)r.push(0);return r}
  function dead(){for(let i=0;i<16;i++){if(!g[i])return false;if(i%4<3&&g[i]===g[i+1])return false;if(i<12&&g[i]===g[i+4])return false}return true}
  function mv(d){
    const snap={g:g.slice(),score,won};let moved=false;
    for(let k=0;k<4;k++){const ix=[0,1,2,3].map(j=>d==='L'||d==='R'?k*4+j:j*4+k);if(d==='R'||d==='D')ix.reverse();const nv=line(ix.map(i=>g[i]));ix.forEach((i,j)=>{if(g[i]!==nv[j])moved=true;g[i]=nv[j]})}
    if(!moved){score=snap.score;return}
    prev=snap;add();if(score>best){best=score;store.set('2048',best)}render();
    if(dead())msg('t-msg',T('m_2048_over',{n:score}));
  }
  function render(){
    el.innerHTML=g.map(v=>{const c=COL[v]||['#16171a','#ffd23f'];return v?`<div class="tile" style="background:${c[0]};color:${c[1]};${v>=1024?'font-size:clamp(16px,5vw,30px)':''}">${v}</div>`:'<div class="tile"></div>'}).join('');
    $('#t-score').textContent=score;$('#t-best').textContent=best;
  }
  swipe(el,mv);
  $('#t-new').addEventListener('click',init);
  $('#t-undo').addEventListener('click',()=>{if(prev){g=prev.g;score=prev.score;won=prev.won;prev=null;msg('t-msg','');render()}});
  init();
  return {key(k){if('LRUD'.includes(k)&&k.length===1){mv(k);return true}return false}};
})();

/* ---------- Тетрис ---------- */
games.tetris=(()=>{
  const cv=$('#tt-cv'),cx=cv.getContext('2d'),nx=$('#tt-next').getContext('2d'),C=30,W=10,H=20;
  const SH={I:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],O:[[1,1],[1,1]],T:[[0,1,0],[1,1,1],[0,0,0]],S:[[0,1,1],[1,1,0],[0,0,0]],Z:[[1,1,0],[0,1,1],[0,0,0]],J:[[1,0,0],[1,1,1],[0,0,0]],L:[[0,0,1],[1,1,1],[0,0,0]]};
  const COL={I:'#3ec7e6',O:'#ffd23f',T:'#b06cf0',S:'#4cd07d',Z:'#ff4f5e',J:'#4f7dff',L:'#ff8a1f'};
  let B=null,p=null,nxt=null,score=0,lines=0,level=1,state='idle',gen=0,bag=[],best=store.get('tetris',0);
  const rot=m=>m[0].map((_,i)=>m.map(r=>r[i]).reverse());
  function rnd(){if(!bag.length)bag=Object.keys(SH).sort(()=>Math.random()-.5);const k=bag.pop();return{k,m:SH[k],x:k==='O'?4:3,y:k==='I'?-1:0}}
  function hit(m,x,y){for(let i=0;i<m.length;i++)for(let j=0;j<m[i].length;j++)if(m[i][j]){const a=x+j,b=y+i;if(a<0||a>=W||b>=H||(b>=0&&B[b][a]))return true}return false}
  function upd(){$('#tt-score').textContent=score;$('#tt-lines').textContent=lines;$('#tt-level').textContent=level;$('#tt-best').textContent=best;$('#tt-pause').textContent=state==='pause'?T('b_resume'):T('b_pause')}
  function over(){state='over';if(score>best){best=score;store.set('tetris',best);msg('tt-msg',T('m_newrec',{n:score}))}else msg('tt-msg',T('m_over_pts',{n:score}));upd()}
  function spawn(){p=nxt;nxt=rnd();if(hit(p.m,p.x,p.y))over()}
  function lock(){
    let out=false;
    p.m.forEach((r,i)=>r.forEach((v,j)=>{if(v){if(p.y+i<0)out=true;else B[p.y+i][p.x+j]=p.k}}));
    if(out){over();return}
    let n=0;for(let y=H-1;y>=0;y--){if(B[y].every(v=>v)){B.splice(y,1);B.unshift(Array(W).fill(0));n++;y++}}
    if(n){lines+=n;score+=[0,100,300,500,800][n]*level;level=1+(lines/10|0)}
    spawn();upd();
  }
  function drop(){if(!hit(p.m,p.x,p.y+1)){p.y++;return true}lock();return false}
  function run(){const id=++gen;let last=performance.now(),acc=0;
    const f=t=>{if(id!==gen)return;if(state!=='run'){draw();return}acc+=t-last;last=t;const sp=Math.max(90,720-(level-1)*65);while(acc>sp&&state==='run'){acc-=sp;drop()}draw();requestAnimationFrame(f)};
    requestAnimationFrame(f)}
  function start(){B=Array.from({length:H},()=>Array(W).fill(0));score=0;lines=0;level=1;bag=[];nxt=rnd();spawn();state='run';msg('tt-msg','');upd();run()}
  function pause(){if(state==='run'){state='pause';upd();draw()}}
  function toggle(){if(state==='run')pause();else if(state==='pause'){state='run';upd();run()}}
  function blk(c,x,y,col,s){c.fillStyle=col;c.fillRect(x*s+1,y*s+1,s-2,s-2);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x*s+1,y*s+1,s-2,Math.max(3,s/7))}
  function piece(m,x,y,col){m.forEach((r,i)=>r.forEach((v,j)=>{if(v&&y+i>=0)blk(cx,x+j,y+i,col,C)}))}
  function draw(){
    cx.fillStyle='#0b0c0e';cx.fillRect(0,0,300,600);
    cx.strokeStyle='#181a1d';cx.lineWidth=1;for(let x=1;x<W;x++){cx.beginPath();cx.moveTo(x*C+.5,0);cx.lineTo(x*C+.5,600);cx.stroke()}for(let y=1;y<H;y++){cx.beginPath();cx.moveTo(0,y*C+.5);cx.lineTo(300,y*C+.5);cx.stroke()}
    if(B){B.forEach((r,y)=>r.forEach((v,x)=>{if(v)blk(cx,x,y,COL[v],C)}));
      if(p&&state!=='over'){let gy=p.y;while(!hit(p.m,p.x,gy+1))gy++;cx.globalAlpha=.22;piece(p.m,p.x,gy,COL[p.k]);cx.globalAlpha=1;piece(p.m,p.x,p.y,COL[p.k])}}
    if(state!=='run'){cx.fillStyle='rgba(11,12,14,.72)';cx.fillRect(0,0,300,600);cx.fillStyle='#fff';cx.font='700 26px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';cx.textAlign='center';
      cx.fillText(state==='idle'?T('g_tetris'):state==='pause'?T('c_pause'):T('c_over'),150,280);cx.font='16px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';cx.fillStyle='#ff4f00';cx.fillText(state==='pause'?T('c_resume'):T('c_start'),150,312)}
    nx.fillStyle='#0b0c0e';nx.fillRect(0,0,120,96);
    if(nxt){const m=nxt.m.filter(r=>r.some(v=>v)),s=22,ox=(120-m[0].length*s)/2,oy=(96-m.length*s)/2;nx.save();nx.translate(ox,oy);m.forEach((r,i)=>r.forEach((v,j)=>{if(v)blk(nx,j,i,COL[nxt.k],s)}));nx.restore()}
  }
  function key(k){
    if(k==='p'||k==='з'||k==='Escape'){toggle();return true}
    if(state!=='run'){if(k==='Enter'||k===' '){if(state==='pause')toggle();else start();return true}return 'LRUD'.includes(k)&&k.length===1}
    if(k==='L'){if(!hit(p.m,p.x-1,p.y))p.x--}
    else if(k==='R'){if(!hit(p.m,p.x+1,p.y))p.x++}
    else if(k==='D'){if(drop())score+=1;upd()}
    else if(k==='U'){const m=rot(p.m);for(const o of [0,-1,1,-2,2])if(!hit(m,p.x+o,p.y)){p.m=m;p.x+=o;break}}
    else if(k===' '){let n=0;while(!hit(p.m,p.x,p.y+1)){p.y++;n++}score+=2*n;lock()}
    else return false;
    draw();return true;
  }
  $('#tt-start').addEventListener('click',start);
  $('#tt-pause').addEventListener('click',toggle);
  $('#tt-pad').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();key(b.dataset.k)}});
  upd();draw();
  return {key,pause};
})();

/* ---------- Змейка ---------- */
games.snake=(()=>{
  const cv=$('#sn-cv'),cx=cv.getContext('2d'),N=20,C=20;
  const D={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]},OPP={L:'R',R:'L',U:'D',D:'U'};
  let s=[],dir='R',q=[],food=null,score=0,state='idle',tm,best=store.get('snake',0);
  function upd(){$('#sn-score').textContent=score;$('#sn-best').textContent=best;$('#sn-pause').textContent=state==='pause'?T('b_resume'):T('b_pause')}
  function place(){do{food={x:Math.random()*N|0,y:Math.random()*N|0}}while(s.some(c=>c.x===food.x&&c.y===food.y))}
  function tick(){clearInterval(tm);tm=setInterval(step,Math.max(60,140-score*3))}
  function start(){s=[{x:8,y:10},{x:7,y:10},{x:6,y:10}];dir='R';q=[];score=0;place();state='run';msg('sn-msg','');upd();tick();draw()}
  function step(){
    if(q.length)dir=q.shift();
    const h={x:s[0].x+D[dir][0],y:s[0].y+D[dir][1]},eat=food&&h.x===food.x&&h.y===food.y;
    const body=eat?s:s.slice(0,-1);
    if(h.x<0||h.y<0||h.x>=N||h.y>=N||body.some(c=>c.x===h.x&&c.y===h.y)){
      state='over';clearInterval(tm);
      if(score>best){best=score;store.set('snake',best);msg('sn-msg',T('m_newrec',{n:score}))}else msg('sn-msg',T('m_snake_over',{n:score}));
      upd();draw();return;
    }
    s.unshift(h);if(eat){score++;place();tick()}else s.pop();upd();draw();
  }
  function turn(k){const last=q.length?q[q.length-1]:dir;if(k!==last&&k!==OPP[last]&&q.length<3)q.push(k)}
  function pause(){if(state==='run'){state='pause';clearInterval(tm);upd();draw()}}
  function toggle(){if(state==='run')pause();else if(state==='pause'){state='run';upd();tick();draw()}}
  function draw(){
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){cx.fillStyle=(x+y)%2?'#0e0f11':'#131417';cx.fillRect(x*C,y*C,C,C)}
    if(food){cx.fillStyle='#ff4f5e';cx.beginPath();cx.arc(food.x*C+10,food.y*C+11,7,0,7);cx.fill();cx.fillStyle='#4cd07d';cx.fillRect(food.x*C+10,food.y*C+1,5,4)}
    s.forEach((c,i)=>{cx.fillStyle=i?'#d9dbde':'#ff4f00';cx.beginPath();cx.roundRect?cx.roundRect(c.x*C+1,c.y*C+1,C-2,C-2,5):cx.rect(c.x*C+1,c.y*C+1,C-2,C-2);cx.fill()});
    if(s.length){const h=s[0],[dx,dy]=D[dir];cx.fillStyle='#111';[[-1,1],[1,1]].forEach(([a])=>{const ex=h.x*C+10+dx*4+(dy?a*4:0),ey=h.y*C+10+dy*4+(dx?a*4:0);cx.beginPath();cx.arc(ex,ey,2,0,7);cx.fill()})}
    if(state!=='run'){cx.fillStyle='rgba(11,12,14,.7)';cx.fillRect(0,0,400,400);cx.fillStyle='#fff';cx.font='700 28px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';cx.textAlign='center';
      cx.fillText(state==='idle'?T('g_snake'):state==='pause'?T('c_pause'):T('c_over'),200,190);cx.font='16px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';cx.fillStyle='#ff4f00';cx.fillText(state==='pause'?T('c_resume'):T('c_start'),200,222)}
  }
  function key(k){
    if(k==='p'||k==='з'||k==='Escape'){toggle();return true}
    if(state!=='run'){if(k==='Enter'||k===' '){if(state==='pause')toggle();else start();return true}return 'LRUD'.includes(k)&&k.length===1}
    if('LRUD'.includes(k)&&k.length===1){turn(k);return true}return false;
  }
  swipe(cv,k=>{if(state==='run')turn(k)});
  $('#sn-start').addEventListener('click',start);
  $('#sn-pause').addEventListener('click',toggle);
  $('#sn-pad').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){e.preventDefault();if(state==='run')turn(b.dataset.k)}});
  upd();draw();
  return {key,pause};
})();


const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Судоку ---------- */
games.sudoku=(()=>{
  const el=$('#su-grid'),pad=$('#su-pad');
  const R=i=>i/9|0,C=i=>i%9,X=i=>(R(i)/3|0)*3+(C(i)/3|0);
  let sol,giv,cur,sel=-1,t0=0,tm,done=false,errs=0;
  function solve(g,limit){
    const rm=Array(9).fill(0),cm=Array(9).fill(0),bm=Array(9).fill(0);
    for(let i=0;i<81;i++)if(g[i]){const b=1<<g[i];rm[R(i)]|=b;cm[C(i)]|=b;bm[X(i)]|=b}
    let cnt=0;
    const rec=()=>{
      let best=-1,bc=10,mask=0;
      for(let i=0;i<81;i++)if(!g[i]){const m=0x3FE&~(rm[R(i)]|cm[C(i)]|bm[X(i)]);let c=0;for(let v=1;v<=9;v++)if(m>>v&1)c++;if(c<bc){bc=c;best=i;mask=m;if(!c)return false}}
      if(best<0){cnt++;return cnt>=limit}
      const vs=[];for(let v=1;v<=9;v++)if(mask>>v&1)vs.push(v);
      if(limit===1)shuffle(vs);
      const r=R(best),c=C(best),x=X(best);
      for(const v of vs){
        const b=1<<v;g[best]=v;rm[r]|=b;cm[c]|=b;bm[x]|=b;
        const stop=rec();
        if(stop&&limit===1)return true;
        g[best]=0;rm[r]&=~b;cm[c]&=~b;bm[x]&=~b;
        if(stop)return true;
      }
      return false;
    };
    rec();return cnt;
  }
  function init(){
    sol=Array(81).fill(0);solve(sol,1);
    const p=sol.slice(),target=+$('#su-lvl').value;let rem=0;
    for(const i of shuffle([...Array(81).keys()])){if(rem>=target)break;const v=p[i];p[i]=0;if(solve(p.slice(),2)!==1)p[i]=v;else rem++}
    giv=p.map(v=>v>0);cur=p.slice();sel=-1;done=false;errs=0;
    clearInterval(tm);t0=Date.now();$('#su-time').textContent='0';
    tm=setInterval(()=>{if(!done)$('#su-time').textContent=(Date.now()-t0)/1000|0},500);
    msg('su-msg','');render();
  }
  function conflicts(){const bad=new Set();for(let i=0;i<81;i++)if(cur[i])for(let j=i+1;j<81;j++)if(cur[j]===cur[i]&&(R(i)===R(j)||C(i)===C(j)||X(i)===X(j))){bad.add(i);bad.add(j)}return bad}
  function render(){
    const bad=conflicts(),sv=sel>=0?cur[sel]:0;
    el.innerHTML=cur.map((v,i)=>{
      const c=[];if(giv[i])c.push('g');
      if(i===sel)c.push('s');else if(sv&&v===sv)c.push('m');else if(sel>=0&&(R(i)===R(sel)||C(i)===C(sel)||X(i)===X(sel)))c.push('p');
      if(bad.has(i))c.push('e');if(C(i)===2||C(i)===5)c.push('br');if(R(i)===2||R(i)===5)c.push('bb');
      return `<button data-i="${i}" class="${c.join(' ')}" aria-label="Строка ${R(i)+1}, столбец ${C(i)+1}">${v||''}</button>`;
    }).join('');
    $('#su-err').textContent=errs;
  }
  function put(v){
    if(done||sel<0||giv[sel])return;
    if(v&&v!==sol[sel]&&cur[sel]!==v)errs++;
    cur[sel]=v;
    if(cur.every((x,i)=>x===sol[i])){done=true;clearInterval(tm);const t=(Date.now()-t0)/1000|0;msg('su-msg',T('m_su_win',{m:Math.floor(t/60),s:t%60}))}
    render();
  }
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.i;render()}});
  pad.innerHTML=[1,2,3,4,5,6,7,8,9].map(n=>`<button data-v="${n}">${n}</button>`).join('')+'<button data-v="0" aria-label="Стереть">⌫</button>';
  pad.addEventListener('click',e=>{const b=e.target.closest('button');if(b)put(+b.dataset.v)});
  $('#su-new').addEventListener('click',init);$('#su-lvl').addEventListener('change',init);
  init();
  return {key(k){
    if(/^[1-9]$/.test(k)){put(+k);return true}
    if(k==='Backspace'||k==='Delete'||k==='0'){put(0);return true}
    if('LRUD'.includes(k)&&k.length===1){
      if(sel<0)sel=0;
      else if(k==='L'&&C(sel)>0)sel--;else if(k==='R'&&C(sel)<8)sel++;else if(k==='U'&&sel>8)sel-=9;else if(k==='D'&&sel<72)sel+=9;
      render();return true;
    }
    return false;
  }};
})();

/* ---------- Паук ---------- */
games.spider=(()=>{
  const S='♠♥',RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let st,hist=[],sel=null,moves=0,fin=false,wins=store.get('spwins',0);
  function deal(){
    const ns=+$('#sp-suits').value,d=[];
    for(let k=0;k<8;k++)for(let r=1;r<=13;r++)d.push({s:ns===1?0:k%2,r,up:false});
    shuffle(d);
    st={t:Array.from({length:10},()=>[]),stock:d,done:0};
    for(let i=0;i<54;i++)st.t[i%10].push(st.stock.pop());
    st.t.forEach(c=>{c[c.length-1].up=true});
    hist=[];sel=null;moves=0;fin=false;msg('sp-msg','');render();
  }
  const save=()=>{hist.push(JSON.stringify(st));if(hist.length>200)hist.shift()};
  function runOK(col,i){if(i<0||i>=col.length||!col[i].up)return false;for(let k=i;k<col.length-1;k++)if(col[k+1].s!==col[k].s||col[k+1].r!==col[k].r-1)return false;return true}
  function canPut(c,col){const t=col[col.length-1];return !t||(t.up&&t.r===c.r+1)}
  function flipTop(col){const t=col[col.length-1];if(t&&!t.up)t.up=true}
  function collect(col){const i=col.length-13;if(i>=0&&col[i].r===13&&runOK(col,i)){col.splice(i);st.done++;flipTop(col)}}
  function move(a,i,b){
    if(a===b)return false;const A=st.t[a],B=st.t[b];
    if(!runOK(A,i)||!canPut(A[i],B))return false;
    save();B.push(...A.splice(i));flipTop(A);collect(B);moves++;return true;
  }
  function autoMove(a,i){
    const c=st.t[a][i],tops=st.t.map(col=>col[col.length-1]);
    let b=tops.findIndex((t,k)=>k!==a&&t&&t.up&&t.r===c.r+1&&t.s===c.s);
    if(b<0)b=tops.findIndex((t,k)=>k!==a&&t&&t.up&&t.r===c.r+1);
    if(b<0&&i>0)b=st.t.findIndex((col,k)=>k!==a&&!col.length);
    return b>=0&&move(a,i,b);
  }
  function dealRow(){
    if(!st.stock.length)return;
    if(st.t.some(c=>!c.length)){msg('sp-msg',T('m_sp_empty'));return}
    save();st.t.forEach(c=>{const x=st.stock.pop();x.up=true;c.push(x)});st.t.forEach(collect);
    moves++;sel=null;msg('sp-msg','');render();
  }
  function click(p,i){
    if(p==='stock'){dealRow();return}
    const a=+p.slice(1),A=st.t[a];
    if(sel){const w=sel;sel=null;
      if(w.a===a){if(w.i===i)autoMove(a,i);render();return}
      if(move(w.a,w.i,a)){render();return}
    }
    if(i>=0&&runOK(A,i))sel={a,i};
    render();
  }
  function card(c,p,i,on){
    if(!c.up)return `<div class="card back" data-p="${p}" data-i="${i}"></div>`;
    return `<div class="card${c.s?' red':''}${on?' sel':''}" data-p="${p}" data-i="${i}"><span>${RN[c.r]}</span><b>${S[c.s]}</b></div>`;
  }
  function render(){
    $('#sp-top').innerHTML=`<div class="slot" data-p="stock" data-i="0">${st.stock.length?'<div class="card back" data-p="stock" data-i="0"></div>':'<i>·</i>'}</div><div class="sp-info">${T('sp_info',{a:'<b>'+st.stock.length/10+'</b>',b:'<b>'+st.done+'</b>'})}</div>`;
    $('#sp-tab').innerHTML=st.t.map((col,k)=>`<div class="slot col" data-p="t${k}" data-i="-1">${col.map((c,i)=>card(c,'t'+k,i,sel&&sel.a===k&&i>=sel.i)).join('')}</div>`).join('');
    $('#sp-moves').textContent=moves;$('#sp-wins').textContent=wins;
    if(!fin&&st.done===8){fin=true;wins++;store.set('spwins',wins);$('#sp-wins').textContent=wins;msg('sp-msg',T('m_sp_win',{n:moves}))}
  }
  $('#sp').addEventListener('click',e=>{const el=e.target.closest('[data-p]');if(el)click(el.dataset.p,+el.dataset.i)});
  $('#sp-new').addEventListener('click',deal);$('#sp-suits').addEventListener('change',deal);
  $('#sp-undo').addEventListener('click',()=>{if(hist.length){st=JSON.parse(hist.pop());sel=null;moves=Math.max(0,moves-1);msg('sp-msg','');render()}});
  deal();
  return {};
})();

/* ---------- Линии ---------- */
games.lines=(()=>{
  const N=9,COL=['#ff4f5e','#ffd23f','#4cd07d','#4f7dff','#b06cf0','#3ec7e6','#ff8a1f'];
  const el=$('#ln-grid');let b,next,sel,score,over,best=store.get('lines',0);
  const empties=()=>{const e=[];b.forEach((v,i)=>{if(v<0)e.push(i)});return e};
  const gen=()=>{next=[0,0,0].map(()=>Math.random()*COL.length|0)};
  function lineAt(i){
    const c=b[i],x=i%N,y=i/N|0,out=new Set();if(c<0)return out;
    for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){
      const cells=[i];
      for(const s of[1,-1]){let a=x+dx*s,z=y+dy*s;while(a>=0&&a<N&&z>=0&&z<N&&b[z*N+a]===c){cells.push(z*N+a);a+=dx*s;z+=dy*s}}
      if(cells.length>=5)cells.forEach(j=>out.add(j));
    }
    return out;
  }
  function clear(i){const s=lineAt(i);if(!s.size)return 0;s.forEach(j=>{b[j]=-1});const n=s.size;score+=n*2+(n-5)*(n-4);return n}
  function spawn(){for(const c of next){const e=empties();if(!e.length)break;const i=e[Math.random()*e.length|0];b[i]=c;clear(i)}gen()}
  function reach(a,t){
    const seen=new Uint8Array(N*N),q=[a];seen[a]=1;
    while(q.length){const i=q.shift();if(i===t)return true;const x=i%N,y=i/N|0;
      for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;const j=ny*N+nx;if(!seen[j]&&b[j]<0){seen[j]=1;q.push(j)}}}
    return false;
  }
  function init(){b=Array(N*N).fill(-1);score=0;sel=-1;over=false;gen();spawn();spawn();msg('ln-msg','');render()}
  function click(i){
    if(over)return;
    if(b[i]>=0){sel=i;msg('ln-msg','');render();return}
    if(sel<0)return;
    if(!reach(sel,i)){msg('ln-msg',T('m_ln_block'));return}
    b[i]=b[sel];b[sel]=-1;sel=-1;msg('ln-msg','');
    if(!clear(i))spawn();
    if(score>best){best=score;store.set('lines',best)}
    if(!empties().length){over=true;msg('ln-msg',T('m_ln_over',{n:score}))}
    render();
  }
  function render(){
    el.innerHTML=b.map((v,i)=>`<button data-i="${i}" class="${i===sel?'sel':''}" aria-label="Клетка ${i%N+1}, ${(i/N|0)+1}">${v>=0?`<i style="background:${COL[v]}"></i>`:''}</button>`).join('');
    $('#ln-score').textContent=score;$('#ln-best').textContent=best;
    $('#ln-next').innerHTML=next.map(c=>`<i style="background:${COL[c]}"></i>`).join('');
  }
  el.addEventListener('click',e=>{const t=e.target.closest('button');if(t)click(+t.dataset.i)});
  $('#ln-new').addEventListener('click',init);
  init();
  return {};
})();

/* ---------- Крестики-нолики ---------- */
games.ttt=(()=>{
  const el=$('#xo'),L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let b,turn,over,first='O',gid=0,win=null,sc=store.get('xo',{w:0,d:0,l:0});
  const line=b=>{for(const l of L)if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[0]]===b[l[2]])return l;return null};
  function mm(b,p,d){const l=line(b);if(l)return b[l[0]]==='O'?10-d:d-10;if(b.every(v=>v))return 0;
    let best=p==='O'?-99:99;for(let i=0;i<9;i++)if(!b[i]){b[i]=p;const v=mm(b,p==='O'?'X':'O',d+1);b[i]='';best=p==='O'?Math.max(best,v):Math.min(best,v)}return best}
  function ai(){
    const free=b.map((v,i)=>v?-1:i).filter(i=>i>=0);let pick=free[Math.random()*free.length|0];
    if(!($('#xo-lvl').value==='easy'&&Math.random()<.45)){let best=-99;for(const i of shuffle(free.slice())){b[i]='O';const v=mm(b,'X',1);b[i]='';if(v>best){best=v;pick=i}}}
    b[pick]='O';after();
  }
  function after(){
    win=line(b);
    if(win){over=true;if(b[win[0]]==='X'){sc.w++;msg('xo-msg',T('m_youwin'))}else{sc.l++;msg('xo-msg',T('m_cpuwin'))}store.set('xo',sc)}
    else if(b.every(v=>v)){over=true;sc.d++;store.set('xo',sc);msg('xo-msg',T('m_draw'))}
    else{turn=turn==='X'?'O':'X';if(turn==='O'){const g=gid;setTimeout(()=>{if(g===gid)ai()},350)}}
    render();
  }
  function init(){b=Array(9).fill('');over=false;win=null;gid++;first=first==='X'?'O':'X';turn=first;msg('xo-msg',turn==='X'?T('m_yourturn'):T('m_cpufirst'));render();if(turn==='O'){const g=gid;setTimeout(()=>{if(g===gid)ai()},450)}}
  function render(){
    el.innerHTML=b.map((v,i)=>`<button data-i="${i}" class="${v==='X'?'x':v==='O'?'o':''}${win&&win.includes(i)?' w':''}" aria-label="Клетка ${i+1}">${v==='X'?'×':v==='O'?'○':''}</button>`).join('');
    $('#xo-w').textContent=sc.w;$('#xo-d').textContent=sc.d;$('#xo-l').textContent=sc.l;
  }
  el.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||over||turn!=='X')return;const i=+t.dataset.i;if(b[i])return;b[i]='X';msg('xo-msg','');after()});
  $('#xo-new').addEventListener('click',init);
  init();
  return {};
})();

/* ---------- Морской бой ---------- */
games.sea=(()=>{
  const N=10,SH=[4,3,3,2,2,2,1,1,1,1];
  let me,en,turn,over,shots,gid=0;
  const status=t=>{$('#sea-st').textContent=t};
  const around=c=>{const x=c%N,y=c/N|0,r=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=x+dx,z=y+dy;if(a>=0&&z>=0&&a<N&&z<N)r.push(z*N+a)}return r};
  function fleet(){
    for(;;){
      const ship=Array(N*N).fill(-1),ships=[];
      for(const L of SH){
        for(let t=0;t<500;t++){
          const h=Math.random()<.5,x=Math.random()*(h?N-L+1:N)|0,y=Math.random()*(h?N:N-L+1)|0,cells=[];
          for(let k=0;k<L;k++)cells.push((y+(h?0:k))*N+x+(h?k:0));
          if(cells.every(c=>around(c).every(a=>ship[a]<0))){cells.forEach(c=>{ship[c]=ships.length});ships.push({cells,hits:0});break}
        }
      }
      if(ships.length===SH.length)return{ship,ships,shot:Array(N*N).fill(0),sunk:0};
    }
  }
  function fire(B,i){
    if(B.shot[i])return null;const s=B.ship[i];
    if(s<0){B.shot[i]=1;return'miss'}
    B.shot[i]=2;const sh=B.ships[s];
    if(++sh.hits===sh.cells.length){B.sunk++;sh.cells.forEach(c=>around(c).forEach(a=>{if(!B.shot[a])B.shot[a]=1}));return'sunk'}
    return'hit';
  }
  function pick(){
    const hits=[];for(let i=0;i<N*N;i++)if(me.shot[i]===2){const sh=me.ships[me.ship[i]];if(sh.hits<sh.cells.length)hits.push(i)}
    let cand=[];
    if(hits.length>1){
      const xs=hits.map(c=>c%N),ys=hits.map(c=>c/N|0);
      if(ys.every(y=>y===ys[0])){const y=ys[0],a=Math.min(...xs),z=Math.max(...xs);if(a>0)cand.push(y*N+a-1);if(z<N-1)cand.push(y*N+z+1)}
      else{const x=xs[0],a=Math.min(...ys),z=Math.max(...ys);if(a>0)cand.push((a-1)*N+x);if(z<N-1)cand.push((z+1)*N+x)}
    }else if(hits.length===1){const c=hits[0],x=c%N;if(x>0)cand.push(c-1);if(x<N-1)cand.push(c+1);if(c>=N)cand.push(c-N);if(c<N*N-N)cand.push(c+N)}
    cand=cand.filter(c=>!me.shot[c]);
    if(!cand.length){const all=[];for(let i=0;i<N*N;i++)if(!me.shot[i])all.push(i);const par=all.filter(i=>(i%N+(i/N|0))%2===0);cand=par.length?par:all}
    return cand[Math.random()*cand.length|0];
  }
  const later=fn=>{const g=gid;setTimeout(()=>{if(g===gid)fn()},650)};
  function ai(){
    if(over)return;const r=fire(me,pick());render();
    if(me.sunk===SH.length){over=true;render();status('');msg('sea-msg',T('m_sea_lose'));return}
    if(r==='miss'){turn='me';status(T('st_cmiss'))}
    else{status(r==='sunk'?T('st_csunk'):T('st_chit'));later(ai)}
  }
  function init(){me=fleet();en=fleet();turn='me';over=false;shots=0;gid++;msg('sea-msg','');status(T('st_start'));render()}
  function cls(B,i,show){const s=B.ship[i],sh=s>=0?B.ships[s]:null,sunk=sh&&sh.hits===sh.cells.length;let c='';if(sh&&(show||sunk))c+=' ship';if(B.shot[i]===2)c+=' hit';else if(B.shot[i]===1)c+=' miss';return c}
  function render(){
    $('#sea-me').innerHTML=me.ship.map((_,i)=>`<div class="${cls(me,i,true)}"></div>`).join('');
    $('#sea-en').innerHTML=en.ship.map((_,i)=>`<button data-i="${i}" class="${cls(en,i,over)}" aria-label="${'АБВГДЕЖЗИК'[i%N]}${(i/N|0)+1}"></button>`).join('');
    $('#sea-left').textContent=SH.length-en.sunk;$('#sea-mine').textContent=SH.length-me.sunk;
  }
  $('#sea-en').addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t||over||turn!=='me')return;
    const r=fire(en,+t.dataset.i);if(!r)return;shots++;msg('sea-msg','');
    if(en.sunk===SH.length){over=true;render();status('');msg('sea-msg',T('m_sea_win',{n:shots}));return}
    if(r==='miss'){turn='ai';status(T('st_miss'));render();later(ai)}
    else{status(r==='sunk'?T('st_sunk'):T('st_hit'));render()}
  });
  $('#sea-new').addEventListener('click',init);
  $('#sea-shuffle').addEventListener('click',()=>{if(shots||over){msg('sea-msg',T('m_sea_noshuf'));return}me=fleet();render()});
  init();
  return {};
})();

/* ---------- 4 в ряд ---------- */
games.four=(()=>{
  const W=7,H=6,el=$('#c4'),ORD=[3,2,4,1,5,0,6],DIR=[[0,1],[1,0],[1,1],[1,-1]];
  let b,over,busy,wl=null,gid=0,sc=store.get('c4',{w:0,d:0,l:0});
  const top=(b,c)=>{for(let r=H-1;r>=0;r--)if(!b[r*W+c])return r;return -1};
  function line(b,p){
    for(let r=0;r<H;r++)for(let c=0;c<W;c++)for(const[dr,dc]of DIR){
      const r3=r+3*dr,c3=c+3*dc;if(r3<0||r3>=H||c3<0||c3>=W)continue;
      let ok=true;for(let k=0;k<4;k++)if(b[(r+k*dr)*W+c+k*dc]!==p){ok=false;break}
      if(ok)return[0,1,2,3].map(k=>(r+k*dr)*W+c+k*dc);
    }
    return null;
  }
  function heur(b,p){
    const o=3-p;let s=0;
    for(let r=0;r<H;r++){const v=b[r*W+3];if(v===p)s+=3;else if(v===o)s-=3}
    for(let r=0;r<H;r++)for(let c=0;c<W;c++)for(const[dr,dc]of DIR){
      const r3=r+3*dr,c3=c+3*dc;if(r3<0||r3>=H||c3<0||c3>=W)continue;
      let a=0,z=0;for(let k=0;k<4;k++){const v=b[(r+k*dr)*W+c+k*dc];if(v===p)a++;else if(v===o)z++}
      if(a&&z)continue;if(a===3)s+=5;else if(a===2)s+=2;if(z===3)s-=4;else if(z===2)s-=1;
    }
    return s;
  }
  function nega(b,d,al,be,p){
    const o=3-p;if(line(b,o))return -100000-d;if(d===0)return heur(b,p);
    let best=-Infinity,any=false;
    for(const c of ORD){const r=top(b,c);if(r<0)continue;any=true;b[r*W+c]=p;const v=-nega(b,d-1,-be,-al,o);b[r*W+c]=0;if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
    return any?best:0;
  }
  function aiMove(){
    const hard=$('#c4-lvl').value==='hard',moves=ORD.filter(c=>top(b,c)>=0);if(!moves.length)return;
    let pick=moves[0];
    if(!hard&&Math.random()<.35)pick=moves[Math.random()*moves.length|0];
    else{let best=-Infinity;for(const c of moves){const r=top(b,c);b[r*W+c]=2;const v=-nega(b,hard?5:1,-Infinity,Infinity,1);b[r*W+c]=0;if(v>best){best=v;pick=c}}}
    play(pick,2);
  }
  function play(c,p){
    const r=top(b,c);if(r<0)return false;b[r*W+c]=p;const w=line(b,p);
    if(w){over=true;wl=w;if(p===1){sc.w++;msg('c4-msg',T('m_youwin'))}else{sc.l++;msg('c4-msg',T('m_cpuwin'))}store.set('c4',sc)}
    else if(b.every(v=>v)){over=true;sc.d++;store.set('c4',sc);msg('c4-msg',T('m_draw'))}
    render();return true;
  }
  function init(){b=Array(W*H).fill(0);over=false;busy=false;wl=null;gid++;msg('c4-msg','');render()}
  function render(){
    el.innerHTML=b.map((v,i)=>`<div data-i="${i}" class="${v?'p'+v:''}${wl&&wl.includes(i)?' w':''}"></div>`).join('');
    $('#c4-w').textContent=sc.w;$('#c4-d').textContent=sc.d;$('#c4-l').textContent=sc.l;
  }
  el.addEventListener('click',e=>{
    const t=e.target.closest('[data-i]');if(!t||over||busy)return;
    if(!play(+t.dataset.i%W,1))return;
    if(!over){busy=true;const g=gid;setTimeout(()=>{if(g!==gid)return;aiMove();busy=false},250)}
  });
  $('#c4-new').addEventListener('click',init);
  init();
  return {};
})();

/* ---------- Пятнашки ---------- */
games.fifteen=(()=>{
  const el=$('#f15');let b,moves,t0,tm,done,best=store.get('f15',null);
  const nbs=e=>{const x=e%4,r=[];if(x>0)r.push(e-1);if(x<3)r.push(e+1);if(e>3)r.push(e-4);if(e<12)r.push(e+4);return r};
  function init(){
    b=[...Array(15).keys()].map(i=>i+1).concat(0);let e=15,prev=-1;
    for(let k=0;k<400;k++){const n=nbs(e).filter(x=>x!==prev),j=n[Math.random()*n.length|0];b[e]=b[j];b[j]=0;prev=e;e=j}
    moves=0;done=false;t0=0;clearInterval(tm);$('#f15-time').textContent='0';msg('f15-msg','');render();
  }
  function tap(i){
    if(done)return;const e=b.indexOf(0);if(!nbs(e).includes(i))return;
    if(!t0){t0=Date.now();tm=setInterval(()=>{$('#f15-time').textContent=(Date.now()-t0)/1000|0},500)}
    b[e]=b[i];b[i]=0;moves++;
    if(b.every((v,k)=>k===15?v===0:v===k+1)){done=true;clearInterval(tm);const t=(Date.now()-t0)/1000|0;
      const rec=!best||moves<best;if(rec){best=moves;store.set('f15',best)}
      msg('f15-msg',T('m_f15_win',{n:moves,t})+(rec?T('m_rec'):''))}
    render();
  }
  function render(){
    el.innerHTML=b.map((v,i)=>v?`<button data-i="${i}" class="${v===i+1?'ok':''}">${v}</button>`:'<button class="z" aria-label="Пусто" tabindex="-1"></button>').join('');
    $('#f15-moves').textContent=moves;$('#f15-best').textContent=best?T('u_mv',{n:best}):'—';
  }
  el.addEventListener('click',e=>{const t=e.target.closest('button[data-i]');if(t)tap(+t.dataset.i)});
  $('#f15-new').addEventListener('click',init);
  init();
  return {key(k){
    const e=b.indexOf(0),x=e%4;
    const j=k==='L'?(x<3?e+1:-1):k==='R'?(x>0?e-1:-1):k==='U'?(e<12?e+4:-1):k==='D'?(e>3?e-4:-1):null;
    if(j===null)return false;if(j>=0)tap(j);return true;
  }};
})();

/* ---------- Найди пару ---------- */
games.memory=(()=>{
  const SY=[['★','#ffd23f'],['♠','#ececee'],['♥','#ff4f5e'],['♦','#ff8a1f'],['♣','#4cd07d'],['●','#3ec7e6'],['▲','#b06cf0'],['■','#4f7dff'],['◆','#ff4f00'],['✿','#f28ad8']];
  const el=$('#mem');let cards,open,lock,moves,found,gid=0,best=store.get('memo',null);
  function init(){cards=shuffle([...Array(20).keys()].map(i=>({k:i>>1,up:false,ok:false})));open=[];lock=false;moves=0;found=0;gid++;msg('mem-msg','');render()}
  function flip(i){
    const c=cards[i];if(lock||c.up||c.ok)return;c.up=true;open.push(i);
    if(open.length===2){
      moves++;const[a,z]=open;
      if(cards[a].k===cards[z].k){cards[a].ok=cards[z].ok=true;open=[];found++;
        if(found===10){const rec=!best||moves<best;if(rec){best=moves;store.set('memo',best)}msg('mem-msg',T('m_mem_win',{n:moves})+(rec?T('m_rec'):''))}}
      else{lock=true;const g=gid;setTimeout(()=>{if(g!==gid)return;cards[a].up=cards[z].up=false;open=[];lock=false;render()},750)}
    }
    render();
  }
  function render(){
    el.innerHTML=cards.map((c,i)=>{const s=SY[c.k];return `<button data-i="${i}" class="${c.ok?'up ok':c.up?'up':''}" aria-label="Карта ${i+1}">${c.up||c.ok?`<span style="color:${s[1]}">${s[0]}︎</span>`:''}</button>`}).join('');
    $('#mem-moves').textContent=moves;$('#mem-found').textContent=found;$('#mem-best').textContent=best?T('u_mv',{n:best}):'—';
  }
  el.addEventListener('click',e=>{const t=e.target.closest('button');if(t)flip(+t.dataset.i)});
  $('#mem-new').addEventListener('click',init);
  init();
  return {};
})();

/* ---------- Арканоид ---------- */
games.ark=(()=>{
  const cv=$('#ar-cv'),cx=cv.getContext('2d'),W=480,H=360,COLS=10,ROWS=6,BW=44,BH=16,GAP=4,OX=2,OY=44,PW=84,PH=10,PY=H-26,RAD=6;
  const RC=['#ff4f5e','#ff8a1f','#ffd23f','#4cd07d','#3ec7e6','#4f7dff'];
  let st='idle',gen=0,px=(W-PW)/2,ball,bricks=[],score=0,lives=3,level=1,keys={L:0,R:0},best=store.get('ark',0);
  function build(){bricks=[];for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)bricks.push({x:OX+c*(BW+GAP),y:OY+r*(BH+GAP),r,alive:true})}
  const resetBall=()=>{ball={x:px+PW/2,y:PY-RAD-1,vx:0,vy:0,stuck:true}};
  function upd(){$('#ar-score').textContent=score;$('#ar-lives').textContent=lives;$('#ar-level').textContent=level;$('#ar-best').textContent=best;$('#ar-pause').textContent=st==='pause'?T('b_resume'):T('b_pause')}
  function start(){score=0;lives=3;level=1;px=(W-PW)/2;build();resetBall();st='run';msg('ar-msg','');upd();run()}
  function launch(){if(ball&&ball.stuck){const sp=4.2+level*.5;ball.vx=sp*(Math.random()<.5?-.6:.6);ball.vy=-sp*.8;ball.stuck=false}}
  function phys(){
    if(keys.L)px-=7;if(keys.R)px+=7;px=Math.max(0,Math.min(W-PW,px));
    if(ball.stuck){ball.x=px+PW/2;ball.y=PY-RAD-1;return}
    ball.x+=ball.vx;ball.y+=ball.vy;
    if(ball.x<RAD){ball.x=RAD;ball.vx=Math.abs(ball.vx)}
    if(ball.x>W-RAD){ball.x=W-RAD;ball.vx=-Math.abs(ball.vx)}
    if(ball.y<RAD){ball.y=RAD;ball.vy=Math.abs(ball.vy)}
    if(ball.vy>0&&ball.y+RAD>=PY&&ball.y+RAD<=PY+PH+8&&ball.x>=px-RAD&&ball.x<=px+PW+RAD){
      const sp=Math.hypot(ball.vx,ball.vy),off=Math.max(-1,Math.min(1,((ball.x-px)/PW-.5)*2)),ang=off*1.05;
      ball.vx=sp*Math.sin(ang);ball.vy=-sp*Math.cos(ang);ball.y=PY-RAD;
    }
    for(const k of bricks){
      if(!k.alive)continue;
      if(ball.x+RAD>k.x&&ball.x-RAD<k.x+BW&&ball.y+RAD>k.y&&ball.y-RAD<k.y+BH){
        k.alive=false;score+=10*level;if(score>best){best=score;store.set('ark',best)}
        const ox=Math.min(ball.x+RAD-k.x,k.x+BW-(ball.x-RAD)),oy=Math.min(ball.y+RAD-k.y,k.y+BH-(ball.y-RAD));
        if(ox<oy)ball.vx=-ball.vx;else ball.vy=-ball.vy;
        upd();break;
      }
    }
    if(bricks.every(k=>!k.alive)){level++;build();resetBall();msg('ar-msg',T('m_ark_lvl',{n:level}));upd()}
    if(ball.y>H+RAD){lives--;if(lives<=0){st='over';msg('ar-msg',T('m_over_pts',{n:score}))}else resetBall();upd()}
  }
  function run(){
    const id=++gen;let last=performance.now(),acc=0;
    const f=t=>{if(id!==gen)return;if(st!=='run'){draw();return}acc+=Math.min(100,t-last);last=t;while(acc>=16.67&&st==='run'){acc-=16.67;phys()}draw();requestAnimationFrame(f)};
    requestAnimationFrame(f);
  }
  function draw(){
    cx.fillStyle='#0b0c0e';cx.fillRect(0,0,W,H);
    for(const k of bricks)if(k.alive){cx.fillStyle=RC[k.r];cx.fillRect(k.x,k.y,BW,BH);cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(k.x,k.y,BW,3)}
    cx.fillStyle='#ececee';cx.fillRect(px,PY,PW,PH);cx.fillStyle='#ff4f00';cx.fillRect(px,PY,10,PH);cx.fillRect(px+PW-10,PY,10,PH);
    if(ball){cx.fillStyle='#fff';cx.beginPath();cx.arc(ball.x,ball.y,RAD,0,7);cx.fill()}
    if(st!=='run'){cx.fillStyle='rgba(11,12,14,.72)';cx.fillRect(0,0,W,H);cx.textAlign='center';cx.fillStyle='#fff';cx.font='700 28px system-ui,sans-serif';
      cx.fillText(st==='idle'?T('g_ark'):st==='pause'?T('c_pause'):T('c_over'),W/2,H/2-8);
      cx.fillStyle='#ff4f00';cx.font='16px system-ui,sans-serif';cx.fillText(st==='pause'?T('c_resume'):T('c_tap'),W/2,H/2+24)}
    else if(ball&&ball.stuck){cx.textAlign='center';cx.fillStyle='#9a9ea6';cx.font='15px system-ui,sans-serif';cx.fillText(T('c_launch'),W/2,H/2+40)}
  }
  function pause(){if(st==='run'){st='pause';upd();draw()}}
  function toggle(){if(st==='run')pause();else if(st==='pause'){st='run';upd();run()}}
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();px=Math.max(0,Math.min(W-PW,(e.clientX-r.left)/r.width*W-PW/2));if(st!=='run')draw()});
  cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();px=Math.max(0,Math.min(W-PW,(e.clientX-r.left)/r.width*W-PW/2));if(st==='run')launch();else if(st==='pause')toggle();else start()});
  $('#ar-start').addEventListener('click',start);$('#ar-pause').addEventListener('click',toggle);
  build();resetBall();upd();draw();
  return {pause,
    key(k){
      if(k==='p'||k==='з'||k==='Escape'){toggle();return true}
      if(k===' '||k==='Enter'){if(st==='run')launch();else if(st==='pause')toggle();else start();return true}
      if(k==='L'||k==='R'){keys[k]=1;return true}
      return k==='U'||k==='D';
    },
    keyup(k){if(k==='L'||k==='R')keys[k]=0}};
})();

/* ---------- 5 букв ---------- */
games.word=(()=>{
  const RUW=LANG==='ru'||LANG==='kk';
  const WORDS=RUW?'берег ветер вагон волна ворон гонка горох груша дождь завод замок запах зебра игрок карта касса катер кефир киоск класс книга кобра комар кошка кровь кубок лампа лодка ложка лимон месяц мечта мышка норка океан осень отдых палец папка парус песок пирог плита поезд почта право пчела радио район ручка рынок салат сахар север сосна спорт стена сумка табло танец тесто точка трава тропа туман улица успех ферма фрукт халат центр чашка число шапка школа шорты щетка ягода якорь банан билет бочка буква ведро весна вилка вишня глина гроза дверь диван доска жираф знамя кисть кукла мешок народ обувь орден перец пламя повар птица рыбак свеча сокол театр тепло труба удача фильм шахта шмель экран юрист'.split(' '):'about apple beach bread brick chair chalk charm cheap chess chest clock cloud coast couch crane cream crowd dance diary dream drink earth enjoy fairy field flame flash float flour frame fresh fruit ghost glass globe grape grass green heart honey horse house juice knife laugh lemon light lucky magic maple metal money month mouse music night ocean olive opera paint panel paper party peace pearl phone piano pilot pizza plant plate point power queen quiet radio river robot round salad scale scarf shape sheep shelf shell shirt shoes skirt sleep smile snake space spoon sport stage stamp steam stone storm story sugar sunny table teeth thumb tiger toast tower track train trees truck uncle value video voice watch water whale wheel world write yacht young zebra'.split(' ');
  const KB=RUW?['йцукенгшщзхъ','фывапролджэ','⏎ячсмитьбю⌫']:['qwertyuiop','asdfghjkl','⏎zxcvbnm⌫'];
  const RX=RUW?/^[а-я]$/:/^[a-z]$/;
  $('#wd-hint').dataset.t=RUW?'h_word_ru':'h_word_en';
  let ans,rows,cur,over,kb,sc=store.get('word',{w:0,p:0});
  function init(){ans=WORDS[Math.random()*WORDS.length|0];rows=[];cur='';over=false;kb={};msg('wd-msg','');render()}
  function score(g,a){
    const res=Array(5).fill('wx'),left={};
    for(let i=0;i<5;i++){if(g[i]===a[i])res[i]='wg';else left[a[i]]=(left[a[i]]||0)+1}
    for(let i=0;i<5;i++)if(res[i]!=='wg'&&left[g[i]]){res[i]='wy';left[g[i]]--}
    return res;
  }
  function enter(){
    if(over)return;
    if(cur.length<5){msg('wd-msg',T('m_wd_5'));return}
    const res=score(cur,ans);rows.push({w:cur,res});
    const rank={wx:1,wy:2,wg:3};[...cur].forEach((ch,i)=>{if(!kb[ch]||rank[res[i]]>rank[kb[ch]])kb[ch]=res[i]});
    const g=cur;cur='';
    if(g===ans){over=true;sc.w++;sc.p++;store.set('word',sc);msg('wd-msg',T('m_wd_win',{n:rows.length}))}
    else if(rows.length===6){over=true;sc.p++;store.set('word',sc);msg('wd-msg',T('m_wd_lose',{w:ans.toUpperCase()}))}
    else msg('wd-msg','');
    render();
  }
  function type(ch){if(over)return;ch=ch.toLowerCase().replace('ё','е');if(RX.test(ch)&&cur.length<5){cur+=ch;msg('wd-msg','');render()}}
  function back(){if(!over&&cur){cur=cur.slice(0,-1);render()}}
  function render(){
    let h='';
    for(let r=0;r<6;r++){
      const row=rows[r];
      for(let i=0;i<5;i++){
        if(row)h+=`<div class="${row.res[i]}">${row.w[i]}</div>`;
        else if(r===rows.length&&i<cur.length)h+=`<div class="f">${cur[i]}</div>`;
        else h+='<div></div>';
      }
    }
    $('#wd').innerHTML=h;
    $('#wd-kb').innerHTML=KB.map(line=>`<div>${[...line].map(ch=>ch==='⏎'?'<button class="wide" data-k="Enter" aria-label="Ввод">⏎</button>':ch==='⌫'?'<button class="wide" data-k="Backspace" aria-label="Стереть">⌫</button>':`<button data-k="${ch}" class="${kb[ch]||''}">${ch}</button>`).join('')}</div>`).join('');
    $('#wd-w').textContent=sc.w;$('#wd-p').textContent=sc.p;
  }
  function key(k){if(k==='Enter'){enter();return true}if(k==='Backspace'){back();return true}if(k.length===1&&RX.test(k.toLowerCase().replace('ё','е'))){type(k);return true}return false}
  const kbEl=$('#wd-kb');
  kbEl.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
  kbEl.addEventListener('click',e=>{const t=e.target.closest('button');if(t)key(t.dataset.k)});
  $('#wd-new').addEventListener('click',init);
  init();
  return {raw:true,key};
})();



/* ---------- Язык, отзывы, донаты ---------- */
const CFG={
  formspree:'mwlblddo',      // ID формы Formspree, например 'xyzabcd'
  donate:[{label:'Patreon',url:'https://www.patreon.com/Breaktime49'}]          // {label:'Ko-fi',url:'https://...'} или {label:'USDT (TRC20)',copy:'адрес'}
};
{
  const sel=$('#lang');
  sel.innerHTML=LANGS.map(([c,n])=>`<option value="${c}"${c===LANG?' selected':''}>${n}</option>`).join('');
  sel.addEventListener('change',()=>{try{localStorage.setItem('pereryv_lang',sel.value)}catch(e){}const g=document.documentElement.dataset.game;location.href='/'+sel.value+'/'+(g?g+'/':'')});
  document.documentElement.lang=LANG;
  document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=T(el.dataset.t)});
  
  $('#go-fb').addEventListener('click',()=>$('#fb-box').scrollIntoView({behavior:'smooth'}));
  $('#go-dn').addEventListener('click',()=>$('#dn-box').scrollIntoView({behavior:'smooth'}));

  const form=$('#fb'),st=$('#fb-st');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const m=$('#fb-msg');if(!m.value.trim()){m.focus();return}
    if(!CFG.formspree){st.textContent=T('fb_off');return}
    const btn=form.querySelector('button');btn.disabled=true;st.textContent=T('fb_sending');
    const fd=new FormData(form);fd.append('game',cur||'');fd.append('lang',LANG);
    try{
      const r=await fetch('https://formspree.io/f/'+CFG.formspree,{method:'POST',body:fd,headers:{Accept:'application/json'}});
      if(!r.ok)throw 0;form.reset();st.textContent=T('fb_ok');
    }catch(err){st.textContent=T('fb_err')}
    btn.disabled=false;
  });

  if(CFG.donate.length){
    $('#dn-box').hidden=false;
    const list=$('#dn-list');
    CFG.donate.forEach(d=>{
      if(d.url){const a=document.createElement('a');a.href=d.url;a.target='_blank';a.rel='noopener';a.textContent=d.label;list.append(a)}
      else{
        const row=document.createElement('div'),txt=document.createElement('span'),code=document.createElement('code'),b=document.createElement('button');
        txt.textContent=d.label;code.textContent=d.copy;txt.append(code);b.textContent=T('dn_copy');
        b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(d.copy);b.textContent=T('dn_copied');setTimeout(()=>{b.textContent=T('dn_copy')},1500)}catch(e){}});
        row.append(txt,b);list.append(row);
      }
    });
  }else $('#go-dn').hidden=true;
}

/* ---------- Навигация и клавиатура ---------- */
function show(id){
  if(!games[id])id='solitaire';
  if(cur&&cur!==id&&games[cur].pause)games[cur].pause();
  cur=id;
  document.querySelectorAll('.game').forEach(g=>{g.hidden=g.id!=='g-'+id});
  document.querySelectorAll('#tabs a').forEach(a=>a.setAttribute('aria-current',(a.getAttribute('href')==='#'+id||a.getAttribute('href').endsWith('/'+id+'/'))?'page':'false'));
  const on=document.querySelector('#tabs a[aria-current=page]'),nv=$('#tabs');if(on&&nv.scrollWidth>nv.clientWidth)nv.scrollLeft=on.offsetLeft-nv.clientWidth/2+on.offsetWidth/2;
}
addEventListener('hashchange',()=>show(location.hash.slice(1)));
show(location.hash.slice(1)||document.documentElement.dataset.game||'solitaire');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&games[cur].pause)games[cur].pause()});
const KM={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',a:'L',d:'R',w:'U',s:'D','ф':'L','в':'R','ц':'U','ы':'D'};
document.addEventListener('keydown',e=>{
  if(e.target.closest&&e.target.closest('input,select,textarea'))return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const g=games[cur];if(!g||!g.key)return;
  if(g.raw){if(g.key(e.key))e.preventDefault();return}
  if((e.key===' '||e.key==='Enter')&&e.target.closest&&e.target.closest('button,a'))return;
  const lk=e.key.length===1?e.key.toLowerCase():e.key;
  if(g.key(KM[lk]||lk))e.preventDefault();
});
document.addEventListener('keyup',e=>{const g=games[cur];if(!g||!g.keyup)return;const lk=e.key.length===1?e.key.toLowerCase():e.key;g.keyup(KM[lk]||lk)});
}
