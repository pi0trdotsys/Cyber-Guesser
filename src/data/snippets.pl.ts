// Polish texts of the questions. The code and answers that are program output stay as they are.
export interface SnippetTexts {
  /** Left out when the answers are the same in both languages. */
  options?: string[];
  hint: string;
  explanation: string;
}

/** By the English question, because many snippets share one. */
export const QUESTIONS_PL: Record<string, string> = {
  "What does this code print?": "Co wypisze ten kod?",
  "What does mystery(n) compute?": "Co oblicza mystery(n)?",
  "What is printed?": "Co zostanie wypisane?",
  "What gets printed?": "Co zostanie wypisane?",
  "What does this query return?": "Co zwraca to zapytanie?",
  "Does this compile and what does it print?": "Czy to się skompiluje i co wypisze?",
  "What pattern is being implemented?": "Jaki to wzorzec?",
  "What does this loop do?": "Co robi ta pętla?",
  "What is the output?": "Jaki będzie wynik?",
  "What is logged?": "Co trafi do konsoli?",
  "What is the result?": "Jaki jest wynik?",
  "What happens on click?": "Co się stanie po kliknięciu?",
  "What does this do to children of .box?": "Co to robi z dziećmi elementu .box?",
  "What does this print?": "Co to wypisze?",
  "What does this return?": "Co to zwraca?",
  "What is this function?": "Co to za funkcja?",
  "What does this produce?": "Co z tego powstanie?",
  "What pattern does this implement?": "Jaki wzorzec tu widać?",
  "What does this code do?": "Co robi ten kod?",
  "What does this generator do?": "Co robi ten generator?",
  "What does this utility type do?": "Co robi ten typ pomocniczy?",
  "What does this line do?": "Co robi ta linijka?",
  "What does this do?": "Co to robi?",
  "What technique is shown here?": "Jaką technikę tu widać?",
  "What does this create?": "Co to tworzy?",
  "Why use the 'with' statement here?": "Po co jest tu instrukcja „with”?",
  "What does this generator produce?": "Co daje ten generator?",
  "What does this compute?": "Co to oblicza?",
  "What does the @property decorator enable?": "Co umożliwia dekorator @property?",
  "What does the 'finally' block guarantee?": "Co gwarantuje blok „finally”?",
  "What does this dict comprehension do?": "Co robi to wyrażenie słownikowe?",
  "What does this classic one-liner do?": "Co robi ta klasyczna jednolinijkowa pętla?",
  "What does this sequence accomplish?": "Jaki jest efekt tych instrukcji?",
  "What does this loop count?": "Co liczy ta pętla?",
  "What does this code ensure?": "Co zapewnia ten kod?",
  "What is this?": "Co to jest?",
  "What does this guarantee?": "Co to gwarantuje?",
  "What is the purpose of this statement?": "Do czego służy ta instrukcja?",
  "What does this command do?": "Co robi to polecenie?",
  "What does this pipeline show?": "Co pokazuje ten potok?",
  "What layout behavior does this create?": "Jaki układ to tworzy?",
  "What does this achieve?": "Jaki to daje efekt?",
  "What does this provide?": "Co to zapewnia?",
  "What does srcset do here?": "Co robi tu srcset?",
  "What does this routine compute?": "Co oblicza ta procedura?",
  "What is the purpose of this instruction?": "Po co jest ta instrukcja?",
  "What does this sequence represent?": "Czym jest ta sekwencja?",
  "What does this Linux x86 code do?": "Co robi ten kod dla Linuksa x86?",
  "What does LEA compute here?": "Co oblicza tu LEA?",
  "What hardware does this describe?": "Jaki układ to opisuje?",
  "What gate does this describe?": "Jaką bramkę to opisuje?",
  "What does this describe?": "Co to opisuje?",
  "What operation does this perform when enabled?": "Jaką operację to wykonuje po włączeniu?",
  "What does this construct describe?": "Co opisuje ta konstrukcja?",
  "What does this utility do?": "Co robi ta funkcja pomocnicza?",
  "What does this lambda check?": "Co sprawdza ta lambda?",
  "What does this loop measure (by end value of i)?": "Co mierzy ta pętla (końcowa wartość i)?",
  "What does this rule change?": "Co zmienia ta reguła?",
  "What does this instruction do?": "Co robi ta instrukcja?",
  "What gate is this?": "Co to za bramka?",
  "What does this wrapper guarantee?": "Co gwarantuje ta funkcja opakowująca?",
  "Why would you call this?": "Po co się to wywołuje?",
  "What does realloc do?": "Co robi realloc?",
  "What does this find?": "Co to znajduje?",
  "What does this ensure?": "Co to zapewnia?",
  "What does the :has() selector enable here?": "Co umożliwia tu selektor :has()?",
  "What does this check?": "Co to sprawdza?",
  "What does this declare?": "Co to deklaruje?",
  "What does this convert?": "Co i na co to zamienia?",
  "What does this do to a string?": "Co to robi z napisem?",
  "What does this commonly achieve on a 2D list?": "Co to zwykle robi z listą dwuwymiarową?",
  "What C++ feature is used here?": "Jakiej cechy C++ tu użyto?",
  "When does command2 run?": "Kiedy uruchomi się command2?",
  "What behavior does this give an element?": "Jak zachowa się element z tą regułą?",
  "What does the download attribute do?": "Co robi atrybut download?",
  "What does shifting left by 2 do to eax?": "Co zrobi z eax przesunięcie w lewo o 2?",
  "What is being described?": "Co jest tu opisane?",
  "What does this statement do in a process?": "Co robi ta instrukcja w procesie?",
  "What does the ?. operator prevent?": "Przed czym chroni operator ?.?",
  "What does this decorator add?": "Co dodaje ten dekorator?",
  "What data structure does this define?": "Jaką strukturę danych to definiuje?",
  "What does wrapping these in BEGIN/COMMIT provide?": "Co daje objęcie tego przez BEGIN/COMMIT?",
  "When does this style apply?": "Kiedy działa ten styl?",
  "Why is 'add esp, 8' after the call?": "Po co po wywołaniu jest „add esp, 8”?",
  "What does an 'architecture' block define?": "Co definiuje blok „architecture”?",
  "What does this enable?": "Co to umożliwia?",
  "What is this commonly used for?": "Do czego zwykle się tego używa?",
  "What does this function do?": "Co robi ta funkcja?",
  "What visual effect does this create?": "Jaki efekt wizualny to daje?",
  "What does this 'generate' statement do?": "Co robi ta instrukcja „generate”?",
  "What does this evaluate?": "Co to sprawdza?",
  "What is the purpose of this?": "Do czego to służy?",
  "What does a FULL OUTER JOIN return?": "Co zwraca FULL OUTER JOIN?",
  "What does this compare?": "Co to porównuje?",
  "What does this assignment do?": "Co robi to przypisanie?",
  "What problem does this solve?": "Jaki problem to rozwiązuje?",
  "What does this expression do to integer a?": "Co to wyrażenie robi z liczbą całkowitą a?",
};

/** By the id of the snippet. */
export const SNIPPETS_PL: Record<string, SnippetTexts> = {
  "1": {
    hint: "Wybierz liczby parzyste, a potem je zsumuj.",
    explanation: "Filtr zostawia [2,4], suma to 6.",
  },
  "2": {
    options: ["Silnię n", "Sumę 1..n", "Kwadrat n", "n-ty wyraz ciągu Fibonacciego"],
    hint: "Klasyczny wzór Gaussa.",
    explanation: "n(n+1)/2 to suma liczb całkowitych od 1 do n.",
  },
  "3": {
    options: ["true", "false", "racecar", "Błąd"],
    hint: "Czy ten napis jest palindromem?",
    explanation: "„racecar” czytane od końca jest takie samo, więc true.",
  },
  "4": {
    options: ["5", "42", "Adres x", "Wynik niezdefiniowany"],
    hint: "Podwójna dereferencja zapisuje przez oba wskaźniki.",
    explanation: "**pp przechodzi przez dwa wskaźniki i zapisuje 42 w x.",
  },
  "5": {
    options: [
      "Wszystkich pracowników w grupach",
      "Działy z ponad 5 pracownikami, od największego",
      "5 największych działów",
      "Wszystkie działy alfabetycznie",
    ],
    hint: "HAVING filtruje grupy po agregacji.",
    explanation: "Grupuje po dept, zostawia grupy powyżej 5 pracowników i sortuje malejąco.",
  },
  "6": {
    options: [
      "Błąd kompilacji: konflikt pożyczek",
      "Wypisze: hello hello",
      "Wypisze: hello",
      "Panika w trakcie działania",
    ],
    hint: "Wiele niemutowalnych pożyczek naraz jest dozwolonych.",
    explanation: "Rust pozwala mieć jednocześnie wiele współdzielonych pożyczek (&).",
  },
  "7": {
    options: ["Singleton", "Unia z dyskryminatorem / typ Result", "Dekorator", "Mixin"],
    hint: "Pole „ok” rozróżnia warianty.",
    explanation: "Klasyczna unia z dyskryminatorem: błąd jest zwykłą wartością.",
  },
  "8": {
    options: [
      "Usuwa wszystkie pliki .log",
      "Zmienia rozszerzenie każdego pliku .log na .txt",
      "Wypisuje treść plików .log",
      "Kompresuje pliki .log",
    ],
    hint: "${f%.log} obcina końcówkę .log.",
    explanation: "Przechodzi po *.log i nadaje każdemu plikowi rozszerzenie .txt.",
  },
  "9": {
    options: ["1 2", "Zakleszczenie", "Tylko 1", "Panika"],
    hint: "Kanał z buforem, odczyt po zamknięciu.",
    explanation: "Dwie wartości w buforze, kanał zamknięty; range wypisze 1, potem 2.",
  },
  "10": {
    options: ["[1], potem [2]", "[1], potem [1, 2]", "Dwa razy [1, 2]", "Błąd"],
    hint: "Pułapka mutowalnego argumentu domyślnego.",
    explanation: "Domyślna lista jest wspólna dla wszystkich wywołań, więc rośnie.",
  },
  "11": {
    hint: "Słynne dziwactwo JS.",
    explanation: 'typeof null zwraca "object". To stary błąd JS, zostawiony dla zgodności.',
  },
  "12": {
    hint: "** łączy od prawej.",
    explanation: "Liczone jako 2 ** (3 ** 2) = 2 ** 9 = 512.",
  },
  "13": {
    options: ['"" (pusty napis)', "[]", "0", "undefined"],
    hint: "Tablice zamieniają się w napisy przez join.",
    explanation: 'Obie tablice stają się "", a po połączeniu dalej jest "".',
  },
  "14": {
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Błąd"],
    hint: "Zmienna wskazuje na listę, a nie na jej kopię.",
    explanation: "a i b wskazują tę samą listę, więc append zmienia obie.",
  },
  "15": {
    options: [
      "Pokaże się alert",
      "Nic, przycisk jest wyłączony",
      "Błąd w konsoli",
      "Strona się przeładuje",
    ],
    hint: "Zwróć uwagę na atrybut disabled.",
    explanation: "Wyłączone przyciski nie wysyłają zdarzeń kliknięcia.",
  },
  "16": {
    options: [
      "Układa je jedno pod drugim",
      "Wyśrodkowuje je w poziomie i w pionie",
      "Przesuwa je do prawej",
      "Ukrywa je",
    ],
    hint: "Podstawy wyrównania we flexboksie.",
    explanation: "justify-content środkuje na osi głównej, a align-items na poprzecznej.",
  },
  "17": {
    options: ["true", "false", "NaN", "Błąd"],
    hint: "Dokładność liczb zmiennoprzecinkowych.",
    explanation: "0.1 + 0.2 daje 0.30000000000000004, a nie 0.3.",
  },
  "18": {
    hint: "Puste kontenery są fałszywe, niepuste prawdziwe.",
    explanation: '[] i "" są fałszywe. [0] nie jest puste, więc jest prawdziwe.',
  },
  "19": {
    hint: "Rozwinięcie arytmetyczne z resztą z dzielenia.",
    explanation: "5 mod 3 = 2.",
  },
  "20": {
    hint: "- zamienia na liczbę, + skleja napisy.",
    explanation: '"5" - 2 = 3 (liczba); "5" + 2 = "52" (sklejony napis).',
  },
  "21": {
    options: [
      "Liczbę użytkowników z dowolnym e-mailem",
      "Liczbę użytkowników bez e-maila",
      "E-maile wszystkich użytkowników",
      "Błąd, IS NULL jest niepoprawne",
    ],
    hint: "IS NULL pasuje do brakujących wartości.",
    explanation: "Liczy wiersze, w których kolumna email ma wartość NULL.",
  },
  "101": {
    options: [
      "Throttle, ogranicza częstość wywołań",
      "Debounce, czeka na koniec serii wywołań",
      "Ponawianie po błędzie",
      "Zapamiętywanie wyników",
    ],
    hint: "Każde wywołanie ustawia licznik czasu od nowa.",
    explanation:
      "Klasyczny debounce: czeka z wykonaniem, aż przez `ms` milisekund nie będzie nowych wywołań.",
  },
  "102": {
    options: [
      "Liczby nieparzyste",
      "Liczby parzyste",
      "Suma wszystkich liczb",
      "Liczby większe od 3",
    ],
    hint: "n % 2 === 0 sprawdza podzielność przez 2.",
    explanation: "Zostawia w tablicy tylko liczby parzyste.",
  },
  "103": {
    options: ["Currying", "Memoizacja", "Leniwe ładowanie", "Delegowanie zdarzeń"],
    hint: "Trzyma obliczone wyniki w obiekcie Map.",
    explanation:
      "Memoizacja: zapamiętuje wyniki, więc ponowne wywołanie z tymi samymi danymi nie liczy od nowa.",
  },
  "104": {
    options: [
      "Doczytuje treść bez końca",
      "Pokazuje i ukrywa przycisk powrotu na górę",
      "Daje efekt paralaksy",
      "Leniwie ładuje obrazy",
    ],
    hint: "Przełącza klasę zależnie od przewinięcia.",
    explanation: "Pokazuje element (np. przycisk powrotu na górę) po przewinięciu o ponad 300 px.",
  },
  "105": {
    options: [
      "Zwraca losową liczbę",
      "Leniwie zwraca liczby z zakresu",
      "Sortuje tablicę",
      "Tworzy nieskończoną pętlę",
    ],
    hint: "yield oddaje wartości po jednej.",
    explanation:
      "Leniwy generator zakresu: oddaje liczby całkowite od start do end, bez samego end.",
  },
  "106": {
    options: [
      "Wszystkie pola stają się wymagane",
      "Wszystkie pola stają się opcjonalne",
      "Usuwa wszystkie pola",
      "Pola są tylko do odczytu",
    ],
    hint: "Znak ? czyni każde mapowane pole opcjonalnym.",
    explanation: "Odtwarza wbudowany Partial<T>: wszystkie pola stają się opcjonalne.",
  },
  "107": {
    options: [
      "Sortuje tablicę",
      "Usuwa duplikaty",
      "Odwraca tablicę",
      "Spłaszcza zagnieżdżone tablice",
    ],
    hint: "Set trzyma tylko unikalne wartości.",
    explanation: "Usuwa duplikaty: zamienia tablicę na Set i z powrotem.",
  },
  "108": {
    options: [
      "Płytka kopia",
      "Głęboka kopia (z ograniczeniami)",
      "Łączenie dwóch obiektów",
      "Zamrożenie obiektu",
    ],
    hint: "Zamienia obiekt na tekst i czyta go od nowa.",
    explanation: "Głęboko kopiuje obiekt, ale gubi funkcje, undefined i typy specjalne.",
  },
  "109": {
    options: ["Delegowanie zdarzeń", "Debouncing", "Polyfill", "Memoizacja"],
    hint: "Jeden słuchacz na rodzicu obsługuje wiele dzieci.",
    explanation:
      "Delegowanie zdarzeń: jeden słuchacz na rodzicu obsługuje zdarzenia pasujących dzieci.",
  },
  "110": {
    options: [
      "Generator kwadratów",
      "Lista kwadratów 0-81",
      "Słownik kwadratów",
      "Zbiór liczb parzystych",
    ],
    hint: "Wyrażenie listowe z x**2.",
    explanation: "Tworzy listę kwadratów od 0² do 9².",
  },
  "111": {
    options: [
      "Żeby przejść po wierszach",
      "Żeby plik sam się zamknął",
      "Żeby zablokować plik",
      "Żeby dopisać tekst",
    ],
    hint: "Menedżery kontekstu sprzątają po sobie.",
    explanation: "Instrukcja with zamyka plik automatycznie, także po błędzie.",
  },
  "112": {
    options: ["Liczby pierwsze", "Ciąg Fibonacciego", "Potęgi dwójki", "Silnie"],
    hint: "a, b = b, a+b to krok ciągu Fibonacciego.",
    explanation: "Nieskończony generator liczb Fibonacciego.",
  },
  "113": {
    options: [
      "Sortuje słowa alfabetycznie",
      "Liczy wystąpienia słów",
      "Usuwa powtórzone słowa",
      "Odwraca tekst",
    ],
    hint: "Counter zlicza wystąpienia.",
    explanation: "Liczy, ile razy każde słowo występuje w tekście.",
  },
  "114": {
    options: [
      "Metodę klasy",
      "Użycie metody jak atrybutu",
      "Metodę statyczną",
      "Metodę abstrakcyjną",
    ],
    hint: "Zamienia metodę w getter.",
    explanation: "Dzięki @property piszesz celsius jak atrybut, zamiast wywoływać celsius().",
  },
  "115": {
    options: ["Filtruje po wieku", "Sortuje rekordy po polu age", "Grupuje po wieku", "Liczy wiek"],
    hint: "key wskazuje pole sortowania.",
    explanation: "Sortuje listę słowników po wartości „age”.",
  },
  "116": {
    options: [
      "Działa tylko po sukcesie",
      "Działa tylko po błędzie",
      "Działa zawsze",
      "Ponawia operację",
    ],
    hint: "finally wykonuje się niezależnie od wyniku.",
    explanation: "Blok finally wykona się zawsze, z wyjątkiem i bez niego.",
  },
  "117": {
    options: [
      "Zamienia klucze z wartościami",
      "Odrzuca wartości None",
      "Sortuje po wartości",
      "Podwaja każdą wartość",
    ],
    hint: "Warunek zostawia wartości inne niż None.",
    explanation: "Tworzy słownik bez wpisów, których wartość to None.",
  },
  "118": {
    options: ["Porównuje dwa napisy", "Kopiuje napis", "Odwraca napis", "Liczy znaki"],
    hint: "Kopiuje bajty aż do zera na końcu.",
    explanation: "Zwięzłe strcpy: kopiuje znaki razem z kończącym zerem.",
  },
  "119": {
    options: [
      "Podwaja obie wartości",
      "Zamienia x i y bez zmiennej pomocniczej",
      "Zeruje obie",
      "Ustawia x = y",
    ],
    hint: "Sztuczka z XOR.",
    explanation: "Zamienia miejscami wartości x i y bez dodatkowej zmiennej.",
  },
  "120": {
    options: ["Wszystkie bity n", "Ustawione bity (jedynki)", "Zera na końcu", "Cyfry liczby n"],
    hint: "n &= (n-1) zeruje najniższy ustawiony bit.",
    explanation: "Algorytm Briana Kernighana: liczy jedynki w zapisie binarnym n.",
  },
  "121": {
    options: ["Sortuje rosnąco", "Sortuje malejąco", "Usuwa duplikaty", "Tylko odwraca kolejność"],
    hint: "std::greater odwraca porównanie.",
    explanation: "Sortuje wektor malejąco.",
  },
  "122": {
    options: [
      "Zwalnia pamięć",
      "Przydziela wyzerowaną pamięć",
      "Zmienia rozmiar bufora",
      "Kopiuje bufor",
    ],
    hint: "malloc, a potem memset na 0.",
    explanation: "Przydziela n bajtów i je zeruje (podobnie jak calloc).",
  },
  "123": {
    options: ["Funkcja", "Makro zwracające większą wartość", "Definicja typu", "Struktura"],
    hint: "#define z operatorem trójargumentowym.",
    explanation: "Makro preprocesora, które rozwija się w większą z dwóch wartości.",
  },
  "124": {
    options: [
      "Współdzielona własność",
      "Wyłączna własność i samo sprzątanie",
      "Wymagane ręczne usunięcie",
      "Zwykły wskaźnik",
    ],
    hint: "unique_ptr jest właścicielem i sam usuwa obiekt.",
    explanation: "Tworzy inteligentny wskaźnik na wyłączność, który sam zwalnia pamięć.",
  },
  "125": {
    options: [
      "10 najstarszych użytkowników",
      "10 najnowszych użytkowników",
      "Wszystkich użytkowników",
      "10 losowych użytkowników",
    ],
    hint: "DESC na created_at, potem LIMIT.",
    explanation: "Zwraca 10 ostatnio utworzonych użytkowników.",
  },
  "126": {
    options: [
      "Łączne wydatki każdego klienta",
      "Liczbę klientów",
      "Średnie zamówienie",
      "Najdroższe zamówienie",
    ],
    hint: "GROUP BY razem z SUM.",
    explanation: "Oblicza, ile łącznie wydał każdy klient.",
  },
  "127": {
    options: [
      "Dodaje kolumnę",
      "Przyspiesza szukanie po e-mailu",
      "Usuwa duplikaty",
      "Szyfruje e-maile",
    ],
    hint: "Indeksy przyspieszają wyszukiwanie.",
    explanation: "Tworzy indeks, dzięki któremu zapytania filtrujące po e-mailu są szybsze.",
  },
  "128": {
    options: ["Losową kolejność", "Ranking graczy", "Średnie wyniki", "Liczbę graczy"],
    hint: "RANK nadaje miejsca według wyniku.",
    explanation: "Tworzy ranking graczy od najwyższego wyniku.",
  },
  "129": {
    options: ["Usuwa wszystkie sesje", "Usuwa wygasłe sesje", "Przedłuża sesje", "Liczy sesje"],
    hint: "Porównuje termin ważności z bieżącym czasem.",
    explanation: "Sprząta sesje, których termin ważności już minął.",
  },
  "130": {
    options: [
      "Wypisuje wszystkie pliki",
      "Liczy wiersze z TODO, także w podkatalogach",
      "Usuwa TODO",
      "Szuka najnowszego pliku",
    ],
    hint: "grep -r szuka w podkatalogach, wc -l liczy wiersze.",
    explanation: "Liczy wiersze zawierające „TODO” we wszystkich plikach.",
  },
  "131": {
    options: [
      "Usuwa pliki starsze niż 30 dni",
      "Wypisuje ostatnie pliki",
      "Archiwizuje pliki",
      "Liczy pliki",
    ],
    hint: "-mtime +30 znaczy: starsze niż 30 dni.",
    explanation: "Znajduje i usuwa pliki niezmieniane przez ostatnie 30 dni.",
  },
  "132": {
    options: [
      "5 największych plików",
      "5 procesów najbardziej obciążających CPU",
      "Najnowsze procesy",
      "Zalogowanych użytkowników",
    ],
    hint: "Sortuje wynik ps po trzeciej kolumnie (CPU).",
    explanation: "Wypisuje 5 procesów o największym użyciu CPU.",
  },
  "133": {
    options: [
      "Tylko kopia lokalna",
      "Wysyła skompresowaną kopię na zdalny serwer",
      "Podłącza zdalny dysk",
      "Synchronizuje dwa katalogi",
    ],
    hint: "tar na standardowe wyjście, dalej przez ssh.",
    explanation: "Tworzy skompresowane archiwum i od razu wysyła je przez SSH do zdalnego pliku.",
  },
  "134": {
    options: [
      "Uruchamia skrypt",
      "Pozwala uruchamiać skrypt",
      "Usuwa skrypt",
      "Otwiera skrypt do edycji",
    ],
    hint: "+x dodaje prawo wykonywania.",
    explanation: "Nadaje prawo wykonywania, więc skrypt można uruchomić bezpośrednio.",
  },
  "135": {
    options: [
      "Stała siatka 3 kolumn",
      "Kolumny dopasowane do szerokości",
      "Pionowy stos",
      "Nakładające się elementy",
    ],
    hint: "auto-fit i minmax dobierają liczbę kolumn.",
    explanation:
      "Tworzy siatkę, w której mieści się tyle kolumn od 200 px, na ile starczy miejsca.",
  },
  "136": {
    options: ["Zanikanie", "Kręcący się wskaźnik ładowania", "Podskakiwanie", "Zmianę koloru"],
    hint: "Obrót o 360° w pętli.",
    explanation: "Wskaźnik ładowania, który kręci się bez przerwy.",
  },
  "137": {
    options: [
      "Wyśrodkowuje tekst",
      "Przycina tekst do 3 wierszy",
      "Pogrubia tekst",
      "Dodaje kolumny",
    ],
    hint: "line-clamp ogranicza liczbę wierszy.",
    explanation: "Przycina tekst do 3 wierszy i ukrywa resztę.",
  },
  "138": {
    options: ["Pole hasła", "Sprawdzenie e-maila przy wysyłaniu", "Wybór pliku", "Wybór daty"],
    hint: "type=email razem z required.",
    explanation: "Przeglądarka sprawdza format adresu e-mail, a pole jest obowiązkowe.",
  },
  "139": {
    options: [
      "Leniwie ładuje obraz",
      "Daje ostrzejszy obraz na gęstych ekranach",
      "Dodaje podpis",
      "Przycina obraz",
    ],
    hint: "2x dotyczy ekranów retina.",
    explanation: "Podaje obraz o wyższej rozdzielczości na ekranach o dużej gęstości (retina).",
  },
  "140": {
    options: ["10 silnia", "Sumę od 1 do 10", "Potęgi dwójki", "10 do kwadratu"],
    hint: "Dodaje ecx do eax i zmniejsza ecx.",
    explanation: "Zbiera w eax sumę 10+9+...+1 = 55.",
  },
  "141": {
    options: ["Zmienia znak eax", "Szybko zeruje eax", "Podwaja eax", "Porównuje eax"],
    hint: "XOR rejestru z nim samym daje 0.",
    explanation: "Typowy sposób zerowania rejestru, krótszy i szybszy niż mov eax, 0.",
  },
  "142": {
    options: [
      "Epilog funkcji",
      "Prolog funkcji (ramka stosu)",
      "Wywołanie systemowe",
      "Obsługa przerwania",
    ],
    hint: "Zapisuje wskaźnik bazowy i rezerwuje zmienne lokalne.",
    explanation:
      "Standardowy prolog funkcji: tworzy ramkę stosu i rezerwuje 16 bajtów na zmienne lokalne.",
  },
  "143": {
    options: ["Dodaje eax i ebx", "Skacze, gdy eax > ebx", "Mnoży je", "Zawsze skacze"],
    hint: "cmp ustawia flagi, jg skacze, gdy większe.",
    explanation: "Porównuje eax z ebx i skacze do „greater”, gdy eax jest większe (ze znakiem).",
  },
  "144": {
    options: ["Czyta dane wejściowe", "Kończy program", "Otwiera plik", "Tworzy proces potomny"],
    hint: "Wywołanie nr 1 przez int 0x80 to exit.",
    explanation: "Wywołuje systemowe exit (numer 1) z kodem 0 w 32-bitowym Linuksie.",
  },
  "145": {
    options: [
      "Ładuje wartość z pamięci",
      "Oblicza adres: ebx + ecx*4",
      "Mnoży ebx przez 4",
      "Dodaje dwie wartości i zapisuje w pamięci",
    ],
    hint: "LEA oblicza adres bez sięgania do pamięci.",
    explanation:
      "Oblicza adres efektywny ebx + ecx*4 (np. indeks w tablicy 32-bitowej) i zapisuje go w eax.",
  },
  "146": {
    options: ["Multiplekser", "Przerzutnik D", "Sumator", "Komparator"],
    hint: "Zapamiętuje d na zboczu zegara.",
    explanation:
      "Opisuje przerzutnik D: q przyjmuje wartość d przy każdym narastającym zboczu zegara.",
  },
  "147": {
    options: ["Bramkę OR", "Bramkę AND", "Bramkę XOR", "Bramkę NAND"],
    hint: "Logiczne „and” dwóch sygnałów.",
    explanation: "Prosta dwuwejściowa bramka AND.",
  },
  "148": {
    options: ["Przerzutnik", "Multiplekser 2 na 1", "Licznik", "Dekoder"],
    hint: "sel wybiera między a i b.",
    explanation: "Multiplekser 2 na 1: sel wybiera, które wejście trafia na y.",
  },
  "149": {
    options: ["Rejestr przesuwny", "Licznik synchroniczny z resetem", "Komparator", "Zatrzask"],
    hint: "Rośnie z zegarem, zeruje się po resecie.",
    explanation: "Synchroniczny licznik w górę z asynchronicznym resetem.",
  },
  "150": {
    options: [
      "Dzieli d przez 2",
      "Przesuwa d w lewo o 1 (mnoży przez 2)",
      "Neguje d",
      "Obraca d w prawo",
    ],
    hint: "shift_left o 1 podwaja wartość.",
    explanation:
      "Po włączeniu przesuwa d w lewo o jeden bit (mnoży przez 2); w innym razie daje zera.",
  },
  "151": {
    options: ["Multiplekser 4 na 1", "Koder priorytetowy", "Sumator 2-bitowy", "Demultiplekser"],
    hint: "sel wybiera jedno z czterech wejść.",
    explanation: "Multiplekser 4 na 1: dwubitowy sygnał sel wybiera a, b, c lub d.",
  },
  "152": {
    options: ["Maksimum", "Sumę wszystkich elementów", "Średnią", "Liczbę elementów"],
    hint: "Akumulator zaczyna od 0 i dodaje każdy element.",
    explanation: "Oblicza sumę wszystkich elementów tablicy.",
  },
  "153": {
    options: [
      "Odwraca funkcje",
      "Składa funkcje od lewej do prawej",
      "Zapamiętuje wyniki",
      "Opóźnia wywołania",
    ],
    hint: "Wynik każdej funkcji trafia do następnej.",
    explanation: "Składanie funkcji: stosuje je do wartości po kolei, od lewej do prawej (pipe).",
  },
  "154": {
    hint: "* rozpakowuje, sep łączy przecinkiem.",
    explanation: "Rozpakowuje zakres i wypisuje liczby oddzielone przecinkami.",
  },
  "155": {
    options: [
      "Długość napisu",
      "Czy napis jest palindromem",
      "Wielkie litery",
      "Liczbę samogłosek",
    ],
    hint: "s[::-1] odwraca napis.",
    explanation: "Zwraca True, jeśli napis czyta się tak samo od przodu i od tyłu.",
  },
  "156": {
    options: ["Pojemność tablicy", "Długość napisu", "Sumę znaków", "Liczbę samogłosek"],
    hint: "Zatrzymuje się na kończącym zerze.",
    explanation: "Idzie do kończącego zera, więc i to na końcu długość napisu (strlen).",
  },
  "157": {
    options: [
      "Wszystkie wiersze z a",
      "Wiersze z a, które mają parę w b",
      "Tylko wiersze z b",
      "Wiersze bez pary",
    ],
    hint: "INNER JOIN zostawia dopasowane wiersze.",
    explanation: "Zwraca wiersze z a, które mają co najmniej jeden pasujący wiersz w b.",
  },
  "158": {
    options: [
      "Liczy wiersze",
      "Dodaje „> ” na początku każdego wiersza",
      "Sortuje plik",
      "Usuwa wiersze",
    ],
    hint: "Czyta wiersz po wierszu i wypisuje z przedrostkiem.",
    explanation: "Czyta każdy wiersz pliku i wypisuje go z „> ” na początku.",
  },
  "159": {
    options: [
      "Dodaje wszędzie obramowanie",
      "Szerokość obejmuje padding i obramowanie",
      "Ukrywa nadmiar treści",
      "Wyśrodkowuje wszystkie elementy",
    ],
    hint: "border-box zmienia model pudełkowy.",
    explanation:
      "Szerokość i wysokość elementu obejmują padding i obramowanie, więc łatwiej ustalić rozmiar.",
  },
  "160": {
    options: ["Podwaja eax", "Dodaje 1 do eax", "Zeruje eax", "Zmienia znak eax"],
    hint: "INC to increment, czyli zwiększ.",
    explanation: "Zwiększa rejestr eax o 1.",
  },
  "161": {
    options: ["Bufor", "Inwerter (bramka NOT)", "Bramka AND", "Bramka OR"],
    hint: "not odwraca sygnał.",
    explanation: "Bramka NOT, czyli inwerter.",
  },
  "162": {
    options: [
      "fn działa przy każdym wywołaniu",
      "fn wykona się najwyżej raz",
      "fn działa z opóźnieniem",
      "fn działa rzadziej",
    ],
    hint: "Flaga blokuje kolejne wywołania.",
    explanation: "Funkcja wykona się tylko raz; następne wywołania zwracają zapamiętany wynik.",
  },
  "163": {
    options: [
      "Żeby przyspieszyć rekurencję",
      "Żeby pozwolić na głębszą rekurencję",
      "Żeby wyłączyć rekurencję",
      "Żeby zbadać stos",
    ],
    hint: "Podnosi limit rekurencji.",
    explanation: "Zwiększa w Pythonie największą dozwoloną głębokość rekurencji.",
  },
  "164": {
    options: [
      "Zwalnia wskaźnik",
      "Zmienia rozmiar przydzielonego bloku",
      "Zeruje pamięć",
      "Kopiuje napis",
    ],
    hint: "Zmienia rozmiar istniejącego przydziału.",
    explanation: "Zmienia rozmiar wcześniej przydzielonego bloku pamięci na new_size bajtów.",
  },
  "165": {
    options: ["Korzenie", "Liście (bez dzieci)", "Powtórzone id", "Osierocone wiersze"],
    hint: "Id, które nigdy nie są rodzicem.",
    explanation: "Znajduje liście: wiersze, których id nie jest niczyim rodzicem.",
  },
  "166": {
    options: [
      "Usuwanie po każdym poleceniu",
      "Usunięcie pliku tymczasowego na koniec skryptu",
      "Pomijanie błędów",
      "Zapisywanie kodów wyjścia",
    ],
    hint: "trap na EXIT uruchamia sprzątanie.",
    explanation:
      "Rejestruje sprzątanie, które usuwa plik tymczasowy przy każdym zakończeniu skryptu.",
  },
  "167": {
    options: [
      "Styl dziecka po najechaniu na rodzica",
      "Styl rodzica zależny od stanu dziecka",
      "Ukrycie dziecka",
      "Animację dziecka",
    ],
    hint: "has() to selektor rodzica.",
    explanation:
      "Nadaje styl rodzicowi, gdy kursor jest nad jego dzieckiem. To prawdziwy selektor rodzica.",
  },
  "168": {
    options: [
      "Czy eax jest ujemne",
      "Czy eax to zero",
      "Czy eax jest nieparzyste",
      "Czy eax się przepełniło",
    ],
    hint: "test eax,eax ustawia ZF, gdy wartość to zero.",
    explanation: "Sprawdza, czy eax to zero, i wtedy skacze do is_zero.",
  },
  "169": {
    options: ["Pojedynczy bit", "Sygnał 8-bitowy (magistralę)", "Zegar", "Liczbę całkowitą"],
    hint: "7 downto 0 to 8 bitów.",
    explanation: "Deklaruje sygnał o szerokości 8 bitów (magistralę wielkości bajtu).",
  },
  "170": {
    options: ["Czyta schowek", "Kopiuje tekst do schowka", "Czyści schowek", "Wkleja tekst"],
    hint: "writeText ustawia treść schowka.",
    explanation: "Kopiuje podany tekst do schowka systemowego.",
  },
  "171": {
    options: ["Obiekt na Map", "Map na zwykły obiekt", "Tablicę na Set", "Napis na obiekt"],
    hint: "fromEntries buduje obiekt z par.",
    explanation: "Zamienia Map (albo tablicę par klucz-wartość) na zwykły obiekt.",
  },
  "172": {
    options: ["Odwraca go", "Obcina białe znaki i zmniejsza litery", "Dzieli go", "Liczy słowa"],
    hint: "strip obcina, lower zmniejsza litery.",
    explanation: "Usuwa białe znaki z brzegów i zamienia napis na małe litery.",
  },
  "173": {
    options: ["Spłaszcza ją", "Zamienia wiersze z kolumnami", "Sortuje wiersze", "Sumuje kolumny"],
    hint: "zip z rozpakowaniem transponuje.",
    explanation: "Transponuje macierz, czyli zamienia jej wiersze z kolumnami.",
  },
  "174": {
    options: ["Wartość x", "Adres x w pamięci", "Rozmiar x", "Typ x"],
    hint: "%p wypisuje wskaźnik, czyli adres.",
    explanation: "Wypisuje adres zmiennej x w pamięci.",
  },
  "175": {
    options: [
      "Przechwytywania w lambdzie",
      "Wiązań strukturalnych",
      "Specjalizacji szablonu",
      "Semantyki przenoszenia",
    ],
    hint: "[key, value] rozbija pary.",
    explanation: "Wiązania strukturalne: rozbijają każdy wpis mapy na klucz i wartość.",
  },
  "176": {
    options: [
      "Wszystkich klientów",
      "Każdy kraj jeden raz",
      "Liczbę klientów",
      "Posortowane nazwiska",
    ],
    hint: "DISTINCT usuwa duplikaty.",
    explanation: "Zwraca listę krajów klientów bez powtórzeń.",
  },
  "177": {
    options: ["Zawsze", "Tylko gdy command1 się uda", "Tylko gdy command1 się nie uda", "Nigdy"],
    hint: "&& przechodzi dalej po sukcesie.",
    explanation: "command2 uruchomi się tylko, gdy command1 zakończy się powodzeniem (kod 0).",
  },
  "178": {
    options: [
      "Zawsze stoi w miejscu na ekranie",
      "Przykleja się do góry po przewinięciu",
      "Wypada z układu strony",
      "Jest wyśrodkowany",
    ],
    hint: "sticky przełącza się między relative i fixed.",
    explanation: "Element przewija się normalnie, aż dotrze do góry, i tam zostaje.",
  },
  "179": {
    options: ["Otwiera nową kartę", "Proponuje pobranie pliku", "Drukuje plik", "Osadza plik"],
    hint: "download wymusza okno zapisu.",
    explanation: "Odnośnik pobiera plik, zamiast do niego przechodzić.",
  },
  "180": {
    options: ["Zatrzymuje procesor", "Nic nie robi", "Zeruje rejestry", "Skacze na początek"],
    hint: "NOP to no operation, czyli brak operacji.",
    explanation:
      "Nie wykonuje żadnej operacji. Służy zwykle do wyrównania kodu albo odmierzania czasu.",
  },
  "181": {
    options: ["Dzieli przez 4", "Mnoży przez 4", "Dodaje 2", "Zmienia znak"],
    hint: "Każde przesunięcie w lewo podwaja wartość.",
    explanation: "Mnoży eax przez 4 (przesunięcie w lewo o 2 bity).",
  },
  "182": {
    options: ["Przerzutnik", "Interfejs półsumatora", "Multiplekser", "Dekoder"],
    hint: "Dwa wejścia, a na wyjściu suma i przeniesienie.",
    explanation:
      "Entity, czyli interfejs półsumatora: dwa wejścia, a na wyjściu suma i przeniesienie.",
  },
  "183": {
    options: [
      "Kończy proces",
      "Czeka na następne narastające zbocze zegara",
      "Zeruje sygnały",
      "Tworzy pętlę opóźniającą",
    ],
    hint: "Synchronizuje z zegarem.",
    explanation: "Wstrzymuje proces do następnego narastającego zbocza clk.",
  },
  "184": {
    options: [
      "Przed błędami typów",
      "Przed odczytem pól z null/undefined",
      "Przed nieskończoną pętlą",
      "Przed wyciekiem pamięci",
    ],
    hint: "Przy null dalsza część się nie wykona.",
    explanation:
      "Bezpiecznie sięga do zagnieżdżonych pól: gdy po drodze jest null albo undefined, nie zgłasza błędu.",
  },
  "185": {
    options: ["Logowanie", "Zapamiętywanie wyników", "Sprawdzanie typów", "Ponawianie prób"],
    hint: "lru_cache zapamiętuje wyniki.",
    explanation: "Dodaje memoizację: wyniki funkcji są zapamiętywane według argumentów.",
  },
  "186": {
    options: ["Tablicę", "Węzeł listy jednokierunkowej", "Drzewo binarne", "Tablicę mieszającą"],
    hint: "Węzeł wskazuje następny węzeł.",
    explanation: "Definiuje węzeł listy jednokierunkowej: dane i wskaźnik na następny węzeł.",
  },
  "187": {
    options: [
      "Szybsze zapytania",
      "Atomową transakcję (wszystko albo nic)",
      "Indeksowanie",
      "Szyfrowanie",
    ],
    hint: "Transakcje są atomowe.",
    explanation: "Przelew jest atomowy: obie zmiany zapiszą się razem albo żadna.",
  },
  "188": {
    options: ["Usuwa PATH", "Dodaje katalog do PATH", "Zeruje PATH", "Wypisuje PATH"],
    hint: "Dopisuje coś do zmiennej PATH.",
    explanation: "Dodaje /usr/local/bin do miejsc, w których system szuka programów.",
  },
  "189": {
    options: ["Po wczytaniu strony", "Gdy kursor jest nad przyciskiem", "Po kliknięciu", "Zawsze"],
    hint: ":hover dotyczy najechania myszą.",
    explanation: "Zmniejsza krycie, gdy kursor jest nad przyciskiem.",
  },
  "190": {
    options: [
      "Pobiera adresy po kolei",
      "Pobiera wszystkie adresy naraz i czeka na komplet",
      "Pobiera tylko pierwszy",
      "Ponawia nieudane pobrania",
    ],
    hint: "Promise.all uruchamia je równolegle.",
    explanation: "Wysyła wszystkie żądania równolegle i czeka, aż każde się zakończy.",
  },
  "191": {
    options: ["Lista napisów", "Napis z wartościami po przecinku", "Suma", "Odwrócona lista"],
    hint: "Najpierw zamiana na str, potem join.",
    explanation: "Zamienia liczby na napisy i łączy je przecinkami w jeden napis.",
  },
  "192": {
    options: [
      "Żeby zwrócić wartość",
      "Żeby usunąć argumenty ze stosu (cdecl)",
      "Żeby wyzerować stos",
      "Żeby skoczyć z powrotem",
    ],
    hint: "W cdecl stos sprząta wywołujący.",
    explanation:
      "W konwencji cdecl wywołujący usuwa argumenty, które odłożył na stos, tutaj 8 bajtów.",
  },
  "193": {
    options: [
      "Interfejs",
      "Wewnętrzną implementację",
      "Częstotliwość zegara",
      "Środowisko testowe",
    ],
    hint: "Architecture to treść implementacji.",
    explanation: "Definiuje wewnętrzne działanie, czyli implementację, danej entity.",
  },
  "194": {
    options: [
      "Polimorfizm w trakcie działania",
      "Jeden kod dla typów, które można dodawać",
      "Zarządzanie pamięcią",
      "Wątki",
    ],
    hint: "Szablony tworzą kod dla każdego typu.",
    explanation: "Szablon funkcji: działa dla każdego typu T z operatorem +.",
  },
  "195": {
    options: [
      "Sprawdzanie formularzy",
      "Leniwe ładowanie i wykrywanie przewijania",
      "Tylko animacje",
      "Nawigacja",
    ],
    hint: "Działa, gdy element wchodzi na ekran.",
    explanation:
      "Wykrywa, że element wszedł w widoczny obszar. Często służy do leniwego ładowania obrazów.",
  },
  "196": {
    options: [
      "Blokujące żądanie HTTP",
      "Asynchroniczne żądanie HTTP",
      "Czyta plik",
      "Ręcznie otwiera gniazdo",
    ],
    hint: "async/await z aiohttp.",
    explanation:
      "Wykonuje nieblokujące, asynchroniczne żądanie HTTP GET i odczytuje odpowiedź JSON.",
  },
  "197": {
    options: ["Liczbę opinii", "Średnią ocenę produktu 5", "Najwyższą ocenę", "Liczbę produktów"],
    hint: "AVG na przefiltrowanych wierszach.",
    explanation: "Średnia ocena produktu 5.",
  },
  "198": {
    options: ["Nazwę komputera", "Katalog domowy użytkownika", "Bieżący czas", "Nazwę powłoki"],
    hint: "$HOME przechowuje katalog domowy.",
    explanation: "Wypisuje ścieżkę do katalogu domowego bieżącego użytkownika.",
  },
  "199": {
    options: [
      "Rozmywa sam element",
      "Rozmywa to, co jest za elementem",
      "Dodaje cień",
      "Zaokrągla rogi",
    ],
    hint: "backdrop-filter działa na obszar z tyłu.",
    explanation: "Rozmywa wszystko, co jest za elementem (efekt matowego szkła).",
  },
  "200": {
    options: [
      "Wywołuje funkcję",
      "Bezwarunkowo skacze do „loop”",
      "Wraca z funkcji",
      "Porównuje wartości",
    ],
    hint: "jmp to skok bezwarunkowy.",
    explanation: "Zawsze przenosi wykonanie do etykiety „loop”.",
  },
  "201": {
    options: [
      "Uruchamia pętlę w trakcie działania",
      "Tworzy 8 przerzutników przy kompilacji",
      "Tworzy środowisko testowe",
      "Definiuje funkcję",
    ],
    hint: "for...generate powiela układ.",
    explanation: "Powiela przerzutnik D 8 razy, po jednym na bit (na etapie kompilacji).",
  },
  "202": {
    options: [
      "Uruchamia tick raz, po 1 s",
      "Uruchamia tick co sekundę",
      "Zatrzymuje licznik czasu",
      "Mierzy czas",
    ],
    hint: "setInterval powtarza.",
    explanation: "Wywołuje tick co 1000 milisekund.",
  },
  "203": {
    options: [
      "Wszystkie wartości ponad 100",
      "Czy choć jedna wartość przekracza 100",
      "Największą wartość",
      "Ile wartości przekracza 100",
    ],
    hint: "any zwraca True, gdy choć jedna pasuje.",
    explanation: "Zwraca True, jeśli co najmniej jedna wartość jest większa niż 100.",
  },
  "204": {
    options: [
      "Zwalnia ptr",
      "Przerywa program, gdy ptr to NULL",
      "Przydziela pamięć",
      "Wypisuje ptr",
    ],
    hint: "assert zatrzymuje program przy fałszywym warunku.",
    explanation: "Kontrola na czas debugowania: przerywa program, gdy ptr to NULL.",
  },
  "205": {
    options: [
      "Tylko pasujące wiersze",
      "Wszystkie wiersze z obu tabel, w miarę możności w parach",
      "Tylko wiersze z t1",
      "Tylko wiersze bez pary",
    ],
    hint: "FULL zostawia wszystko z obu stron.",
    explanation:
      "Zwraca wszystkie wiersze z obu tabel, łączy pasujące, a braki wypełnia wartością NULL.",
  },
  "206": {
    options: ["Rozmiary plików", "Posortowaną treść dwóch plików", "Daty plików", "Liczbę wierszy"],
    hint: "Podstawienie procesu podaje posortowany wynik.",
    explanation: "Porównuje dwa pliki po posortowaniu, więc kolejność wierszy nie ma znaczenia.",
  },
  "207": {
    options: [
      "Powiększa czcionkę",
      "Pokazuje tekst wielkimi literami",
      "Pogrubia tekst",
      "Dodaje odstępy",
    ],
    hint: "Zmienia wielkość liter.",
    explanation: "Wyświetla tekst samymi wielkimi literami.",
  },
  "208": {
    options: ["Resetuje procesor", "Wraca z podprogramu", "Powtarza pętlę", "Czyta rejestr"],
    hint: "RET zdejmuje ze stosu adres powrotu.",
    explanation: "Oddaje sterowanie z podprogramu do miejsca wywołania.",
  },
  "209": {
    options: ["Odczytuje q", "Ustawia sygnał q w stan wysoki", "Neguje q", "Taktuje q"],
    hint: "'1' to stan wysoki.",
    explanation: "Przypisuje sygnałowi q stały stan wysoki ('1').",
  },
  "210": {
    options: [
      "Ustawia ciasteczko",
      "Zapisuje dane w przeglądarce na stałe",
      "Wysyła dane na serwer",
      "Zmienia adres URL",
    ],
    hint: "localStorage zapisuje lokalnie.",
    explanation: "Zapisuje na stałe parę klucz-wartość w pamięci przeglądarki.",
  },
  "211": {
    options: [
      "Sortuje słownik",
      "Tworzy listę dla brakującego klucza",
      "Ogranicza rozmiar słownika",
      "Odwraca słownik",
    ],
    hint: "Brakujący klucz dostaje domyślną listę.",
    explanation: "Zwraca słownik, który dla brakującego klucza sam tworzy pustą listę.",
  },
  "212": {
    options: ["Dzieli przez 2", "Mnoży przez 2", "Dodaje 1", "Zmienia znak"],
    hint: "Przesunięcie w lewo o 1 podwaja.",
    explanation: "Przesuwa bity w lewo o jeden, czyli mnoży a przez 2.",
  },
};
