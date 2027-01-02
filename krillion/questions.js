// KRILLION Question Pool (~200 curated prompts with validated tiered answers)
// Tiers: plankton (10), schooler (30), rare (60), wombat (85), wombatillion (100)
// Only answers listed in a prompt's tiers are accepted as valid.

window.KRILLION_QUESTIONS = [
  // ==================== FOOD & DRINK (25) ====================
  {
    q: "Name a food that's served rolled up",
    tiers: {
      plankton: ["burrito", "sushi", "sushi roll", "wrap", "spring roll", "egg roll", "taquito", "cinnamon roll", "swiss roll", "pizza roll"],
      schooler: ["cannoli", "crepe", "blintz", "flauta", "enchilada", "dolma", "gyro", "shawarma", "sausage roll", "lobster roll", "california roll", "maki", "kimbap", "gimbap", "fruit roll up"],
      rare: ["roulade", "braciole", "involtini", "strudel", "tamagoyaki", "palatschinken", "burek", "popiah", "lumpia", "kathi roll", "temaki", "stromboli", "cabbage roll", "pinwheel"],
      wombat: ["chikuwa", "gozleme", "golabki", "sarma", "yule log", "buche de noel", "banh cuon", "piadina", "lahmacun", "karelian pie", "pigs in a blanket"],
      wombatillion: ["nieuwjaarsrolletje", "krumkake", "tunnbrodsrulle", "suman", "brik", "kardemummabulle", "beiju", "sigara boregi"]
    }
  },
  {
    q: "Name a fizzy drink",
    tiers: {
      plankton: ["coca cola", "coke", "pepsi", "sprite", "fanta", "mountain dew", "dr pepper", "root beer", "ginger ale", "7up", "soda", "cola", "club soda", "seltzer", "sparkling water"],
      schooler: ["ginger beer", "tonic water", "kombucha", "cream soda", "sarsaparilla", "irn bru", "san pellegrino", "perrier", "la croix", "champagne", "prosecco", "cider", "squash", "lemonade"],
      rare: ["birch beer", "kvass", "jarritos", "ramune", "chinotto", "schweppes", "faygo", "vernors", "fresca", "moxie", "orangina", "rivella", "cava"],
      wombat: ["selters", "apollinaris", "gerolsteiner", "borjomi", "topo chico", "guarana antarctica", "inca kola", "malta", "materva", "jupina", "bundaberg"],
      wombatillion: ["selterswasser", "spezi", "almdudler", "mezzomix", "thums up", "limca", "kofola", "ting", "brio"]
    }
  },
  {
    q: "Name a type of cheese",
    tiers: {
      plankton: ["cheddar", "mozzarella", "parmesan", "swiss", "american", "brie", "gouda", "feta", "provolone", "blue cheese", "monterey jack", "pepper jack", "cream cheese"],
      schooler: ["ricotta", "mascarpone", "camembert", "gruyere", "havarti", "colby", "muenster", "asiago", "pecorino", "edam", "emmental", "gorgonzola", "roquefort", "fontina", "halloumi", "paneer"],
      rare: ["manchego", "comte", "burrata", "cotija", "queso fresco", "taleggio", "raclette", "stilton", "wensleydale", "jarlsberg", "limburger", "port salut", "reblochon", "scamorza", "oaxaca"],
      wombat: ["appenzeller", "beaufort", "brillat savarin", "caciocavallo", "chabichou", "epoisses", "fourme d ambert", "kasseri", "mimolette", "morbier", "osseau iraty", "saint agur", "tete de moine", "vacherin"],
      wombatillion: ["casu marzu", "pule", "bitto", "cabrales", "sbrinz", "ziger", "gamonedo", "boulette d avesnes", "kefalotyri", "graviera"]
    }
  },
  {
    q: "Name a pasta shape",
    tiers: {
      plankton: ["spaghetti", "penne", "macaroni", "fettuccine", "fusilli", "rigatoni", "linguine", "lasagna", "ravioli", "tortellini", "bow tie", "farfalle", "shells", "angel hair"],
      schooler: ["ziti", "rotini", "orzo", "gnocchi", "tagliatelle", "pappardelle", "bucatini", "cannelloni", "manicotti", "conchiglie", "orecchiette", "capellini", "elbow", "gemelli", "cavatappi"],
      rare: ["paccheri", "casarecce", "trofie", "pizzoccheri", "malloreddus", "cavatelli", "agnolotti", "mezzi rigatoni", "radiatori", "rotelle", "stelline", "ditalini", "acini di pepe", "fregola", "strozzapreti"],
      wombat: ["bigoli", "calamarata", "campanelle", "corzetti", "fiori", "garganelli", "gramigna", "lumache", "mafalde", "mafaldine", "pici", "scialatielli", "tajarin", "tonnarelli", "trenette"],
      wombatillion: ["anelli", "bavette", "busiate", "cannolicchi", "culurgiones", "fileja", "foglie d ulivo", "lagane", "lorighittas", "millefoglie", "su filindeu"]
    }
  },
  {
    q: "Name a tropical fruit",
    tiers: {
      plankton: ["mango", "pineapple", "banana", "coconut", "papaya", "kiwi", "passion fruit", "guava", "avocado", "watermelon", "orange", "lime"],
      schooler: ["lychee", "dragon fruit", "star fruit", "jackfruit", "durian", "pomegranate", "fig", "date", "tangerine", "pomelo", "plantain", "tamarind", "breadfruit"],
      rare: ["rambutan", "mangosteen", "longan", "soursop", "cherimoya", "carambola", "kumquat", "persimmon", "feijoa", "sapodilla", "acai", "pitaya", "calamansi"],
      wombat: ["ackee", "salak", "langsat", "santol", "mamey", "lucuma", "jabuticaba", "cupuacu", "camu camu", "caimito", "chicozapote", "marang", "cempedak"],
      wombatillion: ["horned melon", "kiwano", "monstera deliciosa", "safou", "marula", "baobab", "ambarella", "noni", "pulasan", "santol"]
    }
  },
  {
    q: "Name a spice or dried herb",
    tiers: {
      plankton: ["cinnamon", "pepper", "black pepper", "salt", "garlic powder", "oregano", "basil", "thyme", "rosemary", "paprika", "cumin", "ginger", "nutmeg", "turmeric", "chili powder"],
      schooler: ["sage", "parsley", "dill", "coriander", "cloves", "cardamom", "saffron", "bay leaf", "tarragon", "fennel", "allspice", "cayenne", "curry powder", "marjoram", "chives"],
      rare: ["star anise", "anise", "sumac", "zaatar", "fenugreek", "caraway", "mace", "mustard seed", "lemongrass", "galangal", "wasabi", "horseradish", "juniper", "chervil", "savory"],
      wombat: ["asafoetida", "hing", "mahlab", "grains of paradise", "long pepper", "nigella", "kalonji", "ajwain", "amchur", "epazote", "hyssop", "lovage", "sichuan pepper"],
      wombatillion: ["cubeb", "tasmanian pepper", "wattleseed", "zest", "urfa biber", "aleppo pepper", "black cardamom", "mastic", "tonka bean"]
    }
  },
  {
    q: "Name a type of bread",
    tiers: {
      plankton: ["white", "wheat", "whole wheat", "sourdough", "rye", "baguette", "bagel", "pita", "naan", "ciabatta", "brioche", "focaccia", "cornbread", "tortilla", "french bread"],
      schooler: ["pumpernickel", "challah", "multigrain", "english muffin", "croissant", "pretzel", "flatbread", "lavash", "matzo", "biscuit", "roll", "bun", "italian", "texas toast"],
      rare: ["injera", "roti", "chapati", "paratha", "arepa", "pupusa", "damper", "bannock", "irish soda", "soda bread", "stollen", "panettone", "zopf", "simit", "pumpernickel"],
      wombat: ["bazlama", "khachapuri", "knackebrod", "lefse", "limpa", "msemmen", "pao de queijo", "rugbrod", "sangak", "shotis", "tunnbröd", "tunnbrod", "volkornbrot"],
      wombatillion: ["barbari", "bolillo", "boule", "broa", "dampfnudel", "hallulla", "kisra", "lángos", "langos", "malawach", "marraqueta", "pane carasau", "sopaipilla"]
    }
  },
  {
    q: "Name a breakfast food",
    tiers: {
      plankton: ["eggs", "bacon", "pancakes", "waffles", "cereal", "toast", "oatmeal", "sausage", "hash browns", "yogurt", "bagel", "muffin", "french toast", "donut", "doughnut"],
      schooler: ["omelette", "omelet", "croissant", "crepe", "granola", "grits", "biscuits and gravy", "porridge", "scrambled eggs", "poached eggs", "breakfast burrito", "fruit salad", "smoothie", "scone"],
      rare: ["shakshuka", "frittata", "huevos rancheros", "chilaquiles", "benedict", "eggs benedict", "kippers", "black pudding", "congee", "miso soup", "tamago", "dim sum", "arepa", "dosa", "idli"],
      wombat: ["ful medames", "gallo pinto", "menemen", "mohinga", "nasi lemak", "poha", "upma", "changua", "faina", "kasha", "syrniki", "blini", "kaymak"],
      wombatillion: ["baleada", "bougatsa", "cajk", "churrasco", "frikadeller", "jollof", "katmer", "kibinai", "lontong", "mangu", "okonomiyaki", "puto"]
    }
  },
  {
    q: "Name a leafy vegetable",
    tiers: {
      plankton: ["lettuce", "spinach", "kale", "cabbage", "arugula", "romaine", "iceberg", "bok choy", "chard", "swiss chard", "collard greens", "celery"],
      schooler: ["watercress", "radicchio", "endive", "escarole", "mustard greens", "turnip greens", "beet greens", "napa cabbage", "brussels sprouts", "fennel", "leek", "sorrel"],
      rare: ["frisee", "mache", "tatsoi", "mizuna", "komatsuna", "gai lan", "chinese broccoli", "dandelion greens", "purslane", "rapini", "broccoli rabe", "savoy cabbage", "red cabbage"],
      wombat: ["amath", "amaranth", "callaloo", "chrysanthemum greens", "corchorus", "jute mallow", "lambs quarters", "malabar spinach", "moringa", "perilla", "shiso", "puntarelle"],
      wombatillion: ["celtuce", "choy sum", "kangkong", "water spinach", "mache", "miner's lettuce", "orache", "saltwort", "samphire", "sea fennel", "yu choy"]
    }
  },
  {
    q: "Name a type of nut",
    tiers: {
      plankton: ["peanut", "almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut", "macadamia", "brazil nut", "chestnut", "pine nut", "coconut"],
      schooler: ["acorn", "filbert", "hickory", "pecans", "almonds", "walnuts", "cashews", "peanuts", "pistachios", "tiger nut", "ginkgo"],
      rare: ["kukui", "candlenut", "pili nut", "sacha inchi", "baru nut", "butternut", "black walnut", "beechnut", "water chestnut", "betel nut", "kola nut"],
      wombat: ["bunya nut", "marcona almond", "mongongo", "paradise nut", "red bopple", "sapucaia", "shea nut", "breadnut", "chinquapin"],
      wombatillion: ["araucaria", "baru", "canarium", "gevuina", "jackfruit seed", "kurrajong", "manketti", "pequi", "quandong"]
    }
  },
  {
    q: "Name a soup",
    tiers: {
      plankton: ["chicken noodle", "tomato", "clam chowder", "vegetable", "minestrone", "mushroom", "cream of mushroom", "french onion", "beef stew", "broccoli cheddar", "split pea", "potato", "ramen", "pho", "miso"],
      schooler: ["gazpacho", "lentil", "tortilla", "butternut squash", "corn chowder", "lobster bisque", "gumbo", "pozole", "matzo ball", "wonton", "hot and sour", "egg drop", "tom yum", "borscht", "goulash"],
      rare: ["bouillabaisse", "vichyssoise", "mulligatawny", "ribollita", "stracciatella", "avgolemono", "laksa", "menudo", "caldo verde", "cioppino", "consomme", "dashi", "samgyetang", "sinigang", "soto"],
      wombat: ["cullen skink", "cock a leekie", "waterzooi", "snert", "solyanka", "okroshka", "tarator", "harira", "egusi", "mohinga", "tinola", "caldo de res", "chupe", "locro"],
      wombatillion: ["zurek", "chłodnik", "chlodnik", "khash", "shurpa", "lagman", "sopa de piedra", "aigo boulido", "garbure", "labskaus", "skink"]
    }
  },
  {
    q: "Name a chocolate bar or candy",
    tiers: {
      plankton: ["snickers", "mars", "twix", "kit kat", "milky way", "hersheys", "reese's", "reeses", "m&ms", "skittles", "butterfinger", "3 musketeers", "almond joy", "baby ruth", "starburst"],
      schooler: ["toblerone", "twizzlers", "gummy bears", "jolly rancher", "sour patch kids", "nerds", "milk duds", "junior mints", "york", "heath", "payday", "100 grand", "crunch", "mounds", "rolo", "aero"],
      rare: ["bounty", "crunchie", "flake", "lion", "smarties", "malteasers", "maltesers", "wispa", "double decker", "curly wurly", "violet crumble", "tim tam", "coffee crisp", "caramilk", "zero", "whatchamacallit"],
      wombat: ["charleston chew", "zagnut", "clark bar", "sky bar", "big hunk", "abbaa zaba", "abba zaba", "look", "uno", "daim", "fazermint", "milka", "rittersport", "ritter sport", "picnic"],
      wombatillion: ["chokito", "polly waffle", "cherry ripe", "wagon wheels", "tupla", "japp", "kinder bueno", "duplo", "hanuta", "nussbeisser", "maverick"]
    }
  },
  {
    q: "Name a fermented food or drink",
    tiers: {
      plankton: ["yogurt", "cheese", "beer", "wine", "bread", "sourdough", "pickles", "sauerkraut", "kimchi", "kombucha", "soy sauce", "vinegar", "buttermilk"],
      schooler: ["kefir", "miso", "tempeh", "sake", "cider", "mead", "champagne", "fish sauce", "worcestershire", "tabasco", "creme fraiche", "sour cream", "salami", "pepperoni"],
      rare: ["natto", "doenjang", "gochujang", "kvass", "tepache", "injera", "idli", "dosa", "umeboshi", "shrimp paste", "black garlic", "crème fraîche", "labneh"],
      wombat: ["garum", "surstromming", "hakarl", "kiviak", "rakfisk", "lutefisk", "koji", "amazake", "makgeolli", "chicha", "pulque", "kumis", "ayran"],
      wombatillion: ["doubanjiang", "fermented tofu", "sufu", "douchi", "jeotgal", "patis", "bagoong", "pla ra", "budu", "cincalok", "nukazuke"]
    }
  },
  {
    q: "Name a red fruit or vegetable",
    tiers: {
      plankton: ["apple", "strawberry", "cherry", "tomato", "raspberry", "watermelon", "red pepper", "bell pepper", "radish", "pomegranate", "cranberry", "beet", "red onion"],
      schooler: ["blood orange", "red currant", "rhubarb", "chili pepper", "habanero", "red potato", "red cabbage", "radicchio", "plum", "red grape", "grapefruit", "guava"],
      rare: ["rosehip", "goji berry", "lingonberry", "red banana", "dragon fruit", "lychee", "rambutan", "persimmon", "red pear", "acerola", "tamarillo", "currant"],
      wombat: ["jujube", "red mulberry", "buffaloberry", "chokecherry", "hawthorn", "serviceberry", "miracle fruit", "red gooseberry", "barberry", "cornelian cherry"],
      wombatillion: ["red mombin", "salak", "rose apple", "surinam cherry", "jabuticaba", "guabiroba", "naranjilla", "santol", "akebia"]
    }
  },
  {
    q: "Name a dipping sauce or condiment",
    tiers: {
      plankton: ["ketchup", "mustard", "mayonnaise", "mayo", "ranch", "bbq sauce", "barbecue sauce", "soy sauce", "hot sauce", "salsa", "guacamole", "hummus", "honey mustard", "tartar sauce", "sour cream"],
      schooler: ["tzatziki", "pesto", "teriyaki", "sriracha", "aioli", "sweet and sour", "duck sauce", "hoisin", "buffalo sauce", "blue cheese", "thousand island", "marinara", "gravy", "chutney"],
      rare: ["chimichurri", "harissa", "tahini", "baba ganoush", "remoulade", "hollandaise", "bearnaise", "gremolata", "romesco", "nuoc cham", "sambal", "gochujang", "ponzu", "tonkatsu"],
      wombat: ["aji verde", "mojo", "zhug", "skordalia", "taramasalata", "muhammara", "toum", "salsa verde", "pico de gallo", "mole", "adobo", "nam prik", "tkemali"],
      wombatillion: ["bagna cauda", "salmoriglio", "agrodolce", "salsa criolla", "llajwa", "pebre", "shito", "chakalaka", "dahi chutney", "katsuobushi"]
    }
  },
  {
    q: "Name a type of cookie",
    tiers: {
      plankton: ["chocolate chip", "oreo", "sugar cookie", "oatmeal raisin", "oatmeal", "peanut butter", "snickerdoodle", "gingerbread", "shortbread", "macaron", "biscotti", "sugar"],
      schooler: ["brownie", "macaroon", "molasses", "butter cookie", "gingersnap", "fortune cookie", "wafer", "fig newton", "thin mint", "samoa", "tagalong", "black and white", "meringue"],
      rare: ["madeleine", "palmier", "pizzelle", "stroopwafel", "speculoos", "alfajor", "linzer", "spritz", "rugelach", "hamantaschen", "kourabiedes", "amaretti", "tuile"],
      wombat: ["pfeffernusse", "lebkuchen", "springerle", "zimtsterne", "vanillekipferl", "florentine", "anzac biscuit", "hobnob", "digestive", "bourbon cream", "custard cream"],
      wombatillion: ["basler leckerli", "biberli", "kletskop", "pepernoten", "krumkake", "rosette", "sandbakkelse", "maamoul", "kahk", "ghorayeba"]
    }
  },
  {
    q: "Name a mushroom",
    tiers: {
      plankton: ["button", "white", "portobello", "shiitake", "cremini", "oyster", "porcini", "truffle", "morel", "chanterelle", "enoki"],
      schooler: ["crimini", "maitake", "hen of the woods", "lions mane", "king oyster", "matsutake", "beech", "shimeji", "chestnut", "wood ear", "black truffle", "white truffle"],
      rare: ["puffball", "chicken of the woods", "bolete", "penny bun", "parasol", "shaggy mane", "inky cap", "hedgehog", "candy cap", "reishi", "chaga", "cordyceps"],
      wombat: ["black trumpet", "horn of plenty", "cauliflower mushroom", "lobster mushroom", "matsutake", "nameko", "straw mushroom", "enokitake", "turkey tail"],
      wombatillion: ["amanita caesarea", "blewit", "clitocybe", "lactarius", "russula", "suillus", "tremella", "verpa", "volvariella"]
    }
  },
  {
    q: "Name a coffee drink",
    tiers: {
      plankton: ["espresso", "latte", "cappuccino", "americano", "mocha", "macchiato", "frappuccino", "iced coffee", "cold brew", "drip coffee", "black coffee", "decaf"],
      schooler: ["flat white", "cortado", "affogato", "irish coffee", "turkish coffee", "cafe au lait", "red eye", "black eye", "ristretto", "lungo", "breve", "nitro cold brew"],
      rare: ["gibraltar", "piccolo", "con panna", "espresso tonic", "vietnamese coffee", "ca phe sua da", "greek coffee", "frappe", "dalgona", "cafe bombon", "carajillo", "marocchino"],
      wombat: ["einspanner", "melange", "pharisäer", "pharisaer", "barraquito", "cortadito", "bica", "galao", "kafe", "kopi", "qahwa", "yuenyeung"],
      wombatillion: ["bikera", "cafe de olla", "caffee leccese", "caffee sospeso", "espressino", "ipoh white coffee", "kapeng barako", "karsk", "mazagran"]
    }
  },
  {
    q: "Name a type of pizza topping",
    tiers: {
      plankton: ["pepperoni", "cheese", "mushroom", "sausage", "bacon", "ham", "pineapple", "onion", "bell pepper", "olives", "black olives", "chicken", "spinach", "tomato", "jalapeno"],
      schooler: ["anchovies", "artichoke", "basil", "prosciutto", "salami", "beef", "meatballs", "garlic", "feta", "ricotta", "goat cheese", "arugula", "corn", "egg", "capers"],
      rare: ["nduja", "bresaola", "mortadella", "pancetta", "guanciale", "burrata", "truffle oil", "figs", "pear", "clams", "shrimp", "broccoli rabe", "calabrian chili", "sun dried tomato"],
      wombat: ["bottarga", "caciocavallo", "speck", "soppressata", "finocchiona", "lardo", "friarielli", "radicchio", "anchovy paste", "gorgonzola", "fontina"],
      wombatillion: ["fior di latte", "stracciatella", "colatura", "cicoli", "nervetti", "salumi", "spianata", "taleggio", "tartufo"]
    }
  },
  {
    q: "Name a dessert made with fruit",
    tiers: {
      plankton: ["apple pie", "blueberry pie", "cherry pie", "peach cobbler", "strawberry shortcake", "banana split", "fruit salad", "apple crisp", "lemon tart", "key lime pie", "banana bread", "pineapple upside down cake"],
      schooler: ["pavlova", "trifle", "clafoutis", "crumble", "galette", "strudel", "tarte tatin", "bananas foster", "poached pear", "mango sticky rice", "fruit tart", "berry parfait", "sorbet"],
      rare: ["baked alaska", "cherries jubilee", "eton mess", "summer pudding", "frangipane", "linzer torte", "charlotte", "compote", "granita", "semifreddo", "kulfi", "halo halo"],
      wombat: ["rote grutze", "knodel", "apfelstrudel", "kugelhopf", "pandowdy", "grunt", "slump", "betty", "brown betty", "sonker", "gooseberry fool"],
      wombatillion: ["far breton", "flognarde", "mazarin", "rabarberpaj", "vlaai", "zwetschgenkuchen", "plum duff", "spotted dick", "baba au rhum"]
    }
  },
  {
    q: "Name a type of bean or legume",
    tiers: {
      plankton: ["black bean", "pinto bean", "kidney bean", "chickpea", "garbanzo", "lentil", "soybean", "edamame", "green bean", "lima bean", "navy bean", "peanut", "pea"],
      schooler: ["cannellini", "great northern", "mung bean", "adzuki", "fava bean", "broad bean", "black eyed pea", "split pea", "butter bean", "red lentil", "yellow lentil", "pigeon pea"],
      rare: ["borlotti", "cranberry bean", "flageolet", "lupini", "tepary bean", "yardlong bean", "hyacinth bean", "winged bean", "moth bean", "urad dal", "chana dal", "toor dal"],
      wombat: ["scarlet runner", "anasazi", "appaloosa", "calypso", "good mother stallard", "mayocoba", "peruano", "rattlesnake bean", "tarbais", "vigna"],
      wombatillion: ["bambara groundnut", "carob", "guar", "horse gram", "lablab", "marama bean", "velvet bean", "vetch", "zolfino"]
    }
  },
  {
    q: "Name a citrus fruit",
    tiers: {
      plankton: ["orange", "lemon", "lime", "grapefruit", "tangerine", "mandarin", "clementine", "blood orange", "pomelo"],
      schooler: ["kumquat", "satsuma", "tangelo", "minneola", "key lime", "meyer lemon", "yuzu", "calamansi", "bergamot", "citron"],
      rare: ["ugli fruit", "buddhas hand", "finger lime", "kaffir lime", "makrut lime", "seville orange", "bitter orange", "calamondin", "sudachi", "kabosu", "cara cara"],
      wombat: ["chinotto", "etrog", "limequat", "orangequat", "rangpur", "shikuwasa", "sweetie", "oroblanco", "papeda", "trifoliate orange"],
      wombatillion: ["amanatsu", "dekopon", "hassaku", "iyokan", "jabara", "kinkoji", "tachibana", "tankan", "mikan", "ponkan"]
    }
  },
  {
    q: "Name a food you eat with chopsticks",
    tiers: {
      plankton: ["sushi", "ramen", "noodles", "rice", "fried rice", "dumplings", "spring roll", "lo mein", "chow mein", "pho", "udon", "dim sum", "tofu", "tempura"],
      schooler: ["soba", "bibimbap", "pad thai", "bao", "gyoza", "sashimi", "edamame", "takoyaki", "yakitori", "hot pot", "korean bbq", "kimchi", "kimbap"],
      rare: ["okonomiyaki", "onigiri", "shabu shabu", "sukiyaki", "bulgogi", "japchae", "tteokbokki", "bun cha", "laksa", "congee", "char siu", "xiao long bao"],
      wombat: ["banh xeo", "dan dan noodles", "mapo tofu", "katsudon", "oyakodon", "zaru soba", "ochazuke", "jjajangmyeon", "sundubu", "bossam", "samgyeopsal"],
      wombatillion: ["chawanmushi", "hiyayakko", "kushikatsu", "monjayaki", "nabemono", "oden", "shojin ryori", "tsukemen", "yudofu", "gamjatang"]
    }
  },
  {
    q: "Name a food that's sour",
    tiers: {
      plankton: ["lemon", "lime", "vinegar", "pickle", "grapefruit", "sour patch kids", "warheads", "yogurt", "sour cream", "cranberry", "rhubarb", "green apple", "sauerkraut"],
      schooler: ["kimchi", "kombucha", "buttermilk", "tamarind", "sumac", "kefir", "sourdough", "passion fruit", "kumquat", "star fruit", "gooseberry", "sour gummy"],
      rare: ["umeboshi", "yuzu", "amchur", "sorrel", "verjuice", "calamansi", "black vinegar", "balsamic", "hibiscus", "pomegranate molasses", "key lime"],
      wombat: ["bilimbi", "camu camu", "citrus junos", "garum", "kokum", "nata de coco", "sour plum", "tamari", "tart cherry", "tamarillo"],
      wombatillion: ["amla", "indian gooseberry", "kaffir", "mamey", "noni", "soursop", "sea buckthorn", "sour orange", "unripe mango"]
    }
  },
  {
    q: "Name a hot beverage",
    tiers: {
      plankton: ["coffee", "tea", "hot chocolate", "hot cocoa", "latte", "espresso", "cappuccino", "chai", "apple cider", "green tea", "black tea", "chamomile", "matcha"],
      schooler: ["hot toddy", "mulled wine", "gluhwein", "americano", "mocha", "earl grey", "peppermint tea", "hibiscus tea", "oolong", "mate", "yerba mate", "broth", "miso soup"],
      rare: ["irish coffee", "turkish coffee", "rooibos", "pu erh", "darjeeling", "assam", "lapsang souchong", "sencha", "genmaicha", "hojicha", "golden milk", "turmeric latte", "salep"],
      wombat: ["atole", "champurrado", "butter tea", "po cha", "karak chai", "masala chai", "kashmiri kahwa", "mate cocido", "sbiten", "wassail", "bissap"],
      wombatillion: ["api", "chhaang", "dandelion coffee", "kombucha", "kuromamecha", "mugicha", "pampille", "sobacha", "sujeonggwa", "yuja cha"]
    }
  },

  // ==================== ANIMALS (25) ====================
  {
    q: "Name a dog breed under 25 pounds on average",
    tiers: {
      plankton: ["chihuahua", "poodle", "toy poodle", "pug", "shih tzu", "yorkie", "yorkshire terrier", "dachshund", "pomeranian", "beagle", "corgi", "french bulldog", "maltese"],
      schooler: ["boston terrier", "cavalier king charles", "bichon frise", "jack russell", "miniature schnauzer", "havanese", "cocker spaniel", "pekingese", "papillon", "basenji", "lhasa apso", "westie"],
      rare: ["affenpinscher", "brussels griffon", "italian greyhound", "japanese chin", "schipperke", "cairn terrier", "scottish terrier", "manchester terrier", "rat terrier", "silky terrier", "tibetan spaniel", "toy fox terrier"],
      wombat: ["bedlington terrier", "border terrier", "chinese crested", "english toy spaniel", "lakeland terrier", "lowchen", "norfolk terrier", "norwich terrier", "russian toy", "sealyham terrier", "skye terrier", "coton de tulear"],
      wombatillion: ["dandie dinmont terrier", "dandie dinmont", "biewer terrier", "prague ratter", "prazsky krysarik", "bolognese", "klee kai", "volpino italiano", "lancashire heeler", "mi ki"]
    }
  },
  {
    q: "Name a bird",
    tiers: {
      plankton: ["eagle", "robin", "sparrow", "pigeon", "crow", "hawk", "owl", "duck", "chicken", "penguin", "flamingo", "parrot", "blue jay", "cardinal", "seagull", "dove", "swan", "goose"],
      schooler: ["falcon", "pelican", "toucan", "peacock", "woodpecker", "hummingbird", "kingfisher", "albatross", "puffin", "stork", "crane", "heron", "raven", "magpie", "finch", "wren", "ostrich", "emu"],
      rare: ["cassowary", "kiwi", "kestrel", "osprey", "cockatoo", "macaw", "ibis", "spoonbill", "avocet", "bittern", "cormorant", "gannet", "tern", "quail", "grouse", "pheasant", "starling", "cuckoo"],
      wombat: ["shoebill", "kakapo", "hoatzin", "secretary bird", "kea", "kagu", "takahe", "lyrebird", "bowerbird", "potoo", "frogmouth", "harpy eagle", "bee eater", "curlew"],
      wombatillion: ["oilbird", "kittiwake", "phalarope", "resplendent quetzal", "quetzal", "himalayan monal", "monal", "inca tern", "marabou", "pitta", "vanga", "drongo", "ptarmigan"]
    }
  },
  {
    q: "Name a marine mammal",
    tiers: {
      plankton: ["whale", "dolphin", "seal", "sea lion", "walrus", "orca", "killer whale", "polar bear", "otter", "sea otter", "manatee", "blue whale", "humpback whale", "beluga"],
      schooler: ["narwhal", "porpoise", "dugong", "sperm whale", "gray whale", "fin whale", "minke whale", "right whale", "harbor seal", "elephant seal", "leopard seal", "fur seal", "pilot whale", "bottlenose dolphin"],
      rare: ["bowhead whale", "sei whale", "brydes whale", "beaked whale", "vaquita", "river dolphin", "amazon river dolphin", "spinner dolphin", "risso dolphin", "monk seal", "weddell seal", "crabeater seal", "ross seal"],
      wombat: ["false killer whale", "pygmy killer whale", "melon headed whale", "irrawaddy dolphin", "franciscana", "baiji", "susu", "bhulan", "hooded seal", "bearded seal", "ringed seal", "ribbon seal"],
      wombatillion: ["omuras whale", "spade toothed whale", "shepherd beaked whale", "tucuxi", "guiana dolphin", "la plata dolphin", "hectors dolphin", "maui dolphin", "saimaa ringed seal"]
    }
  },
  {
    q: "Name a reptile",
    tiers: {
      plankton: ["snake", "lizard", "turtle", "tortoise", "alligator", "crocodile", "gecko", "iguana", "chameleon", "cobra", "python", "boa", "komodo dragon", "rattlesnake"],
      schooler: ["anole", "skink", "monitor lizard", "gila monster", "bearded dragon", "viper", "mamba", "anaconda", "gartersnake", "caiman", "gharial", "sea turtle", "box turtle", "snapping turtle"],
      rare: ["tuatara", "basilisk", "horned lizard", "frilled lizard", "blue tongued skink", "glass lizard", "worm lizard", "boomslang", "krait", "taipan", "bushmaster", "cottonmouth", "copperhead", "matamata"],
      wombat: ["thorny devil", "marine iguana", "galapagos tortoise", "aldabra tortoise", "softshell turtle", "alligator snapping turtle", "leatherback", "hawksbill", "draco lizard", "uroplatus"],
      wombatillion: ["shingleback", "moloch", "amphisbaena", "gavial", "false gharial", "armadillo girdled lizard", "jackson chameleon", "pig nosed turtle", "cantor giant softshell"]
    }
  },
  {
    q: "Name an insect",
    tiers: {
      plankton: ["ant", "bee", "wasp", "mosquito", "fly", "butterfly", "moth", "beetle", "ladybug", "grasshopper", "cricket", "dragonfly", "cockroach", "termite", "bumblebee", "hornet"],
      schooler: ["praying mantis", "mantis", "caterpillar", "firefly", "lightning bug", "cicada", "aphid", "weevil", "scarab", "dung beetle", "stag beetle", "flea", "louse", "earwig", "silverfish"],
      rare: ["walking stick", "stick insect", "leaf insect", "atlas moth", "hercules beetle", "goliath beetle", "bombardier beetle", "antlion", "mayfly", "caddisfly", "stonefly", "lacewing", "dobsonfly", "botfly"],
      wombat: ["jewel wasp", "emerald cockroach wasp", "tarantula hawk", "bullet ant", "leafcutter ant", "honeypot ant", "orchid mantis", "giant weta", "weta", "mole cricket", "jerusalem cricket", "water strider"],
      wombatillion: ["titan beetle", "giraffewood weevil", "giraffe weevil", "assassin bug", "wheel bug", "spittlebug", "lanternfly", "twisted wing", "strepsipteran", "zorapteran", "rock crawler"]
    }
  },
  {
    q: "Name a big cat or wild feline",
    tiers: {
      plankton: ["lion", "tiger", "leopard", "cheetah", "jaguar", "panther", "cougar", "mountain lion", "puma", "lynx", "bobcat", "ocelot", "snow leopard"],
      schooler: ["caracal", "serval", "clouded leopard", "amur leopard", "siberian tiger", "bengal tiger", "sumatran tiger", "black panther", "wildcat", "sand cat"],
      rare: ["margay", "oncilla", "jaguarundi", "fishing cat", "flat headed cat", "pallas cat", "rusty spotted cat", "black footed cat", "african golden cat", "asian golden cat", "marbled cat"],
      wombat: ["kodkod", "guiña", "guina", "geoffroys cat", "pampas cat", "andean mountain cat", "bay cat", "borneo bay cat", "jungle cat", "swamp cat", "chinese mountain cat"],
      wombatillion: ["iriomote cat", "sunda leopard cat", "flatheaded cat", "manul", "siberian lynx", "iberian lynx", "eurasian lynx", "scottish wildcat"]
    }
  },
  {
    q: "Name an animal native to Australia",
    tiers: {
      plankton: ["kangaroo", "koala", "wombat", "platypus", "emu", "echidna", "dingo", "wallaby", "tasmanian devil", "kookaburra", "crocodile"],
      schooler: ["quokka", "sugar glider", "cockatoo", "budgie", "cassowary", "frilled lizard", "thorny devil", "bandicoot", "possum", "brushtail possum", "blue tongued skink"],
      rare: ["numbat", "bilby", "quoll", "pademelon", "tree kangaroo", "brolga", "lyrebird", "bowerbird", "galah", "taipan", "funnel web spider", "redback spider", "box jellyfish"],
      wombat: ["tawny frogmouth", "spotted quoll", "eastern quoll", "leadbeaters possum", "mahogany glider", "sugar glider", "feathertail glider", "potaroo", "potoroo", "bettong", "musky rat kangaroo"],
      wombatillion: ["marsupial mole", "itjaritjari", "mulgara", "kowari", "dunnart", "planigale", "kultarr", "ngadju", "dibbler", "gilberts potoroo"]
    }
  },
  {
    q: "Name a primate",
    tiers: {
      plankton: ["monkey", "chimpanzee", "chimp", "gorilla", "orangutan", "baboon", "lemur", "gibbon", "human", "bonobo", "macaque", "capuchin", "spider monkey", "howler monkey"],
      schooler: ["mandrill", "marmoset", "tamarin", "tarsier", "loris", "slow loris", "bushbaby", "galago", "langur", "colobus", "proboscis monkey", "rhesus monkey", "snow monkey"],
      rare: ["aye aye", "saki", "uakari", "titi", "douc", "snub nosed monkey", "gelada", "drill", "mangabey", "vervet", "patas monkey", "sifaka", "indri", "ring tailed lemur"],
      wombat: ["mouse lemur", "dwarf lemur", "potto", "angwantibo", "slender loris", "owl monkey", "night monkey", "howler", "muriqui", "woolly monkey", "siamang", "hoolock gibbon"],
      wombatillion: ["kipunji", "lesula", "saola", "tapanuli orangutan", "golden lion tamarin", "emperor tamarin", "baldsak", "bald uakari", "kermadec", "fork marked lemur"]
    }
  },
  {
    q: "Name a shark species",
    tiers: {
      plankton: ["great white", "hammerhead", "tiger shark", "bull shark", "whale shark", "mako", "nurse shark", "lemon shark", "blue shark", "reef shark", "goblin shark", "basking shark"],
      schooler: ["thresher", "megalodon", "sand shark", "sand tiger", "blacktip", "whitetip", "leopard shark", "zebra shark", "carpet shark", "wobbegong", "dogfish", "spinner shark"],
      rare: ["greenland shark", "cookie cutter", "cookiecutter", "megamouth", "frilled shark", "port jackson", "horn shark", "angel shark", "sawshark", "epaulette shark", "silky shark", "oceanic whitetip"],
      wombat: ["bonnethead", "silvertip", "dusky shark", "copper shark", "galapagos shark", "sandbar shark", "porbeagle", "salmon shark", "sleeper shark", "sixgill", "sevengill", "pyjama shark"],
      wombatillion: ["pocket shark", "viper dogfish", "dwarf lanternshark", "lanternshark", "swell shark", "chain catshark", "blurring shark", "speartooth shark", "ganges shark"]
    }
  },
  {
    q: "Name an amphibian",
    tiers: {
      plankton: ["frog", "toad", "salamander", "newt", "axolotl", "bullfrog", "tree frog", "poison dart frog", "tadpole"],
      schooler: ["spotted salamander", "tiger salamander", "fire salamander", "red eyed tree frog", "cane toad", "american toad", "spring peeper", "hellbender", "siren", "caecilian"],
      rare: ["goliath frog", "glass frog", "wood frog", "leopard frog", "pacman frog", "horned frog", "surinam toad", "african clawed frog", "fire bellied toad", "rough skinned newt", "mudpuppy", "olm"],
      wombat: ["tomato frog", "budgetts frog", "rain frog", "desert rain frog", "flying frog", "wallaces flying frog", "chinese giant salamander", "japanese giant salamander", "amphiuma", "congo eel"],
      wombatillion: ["titty", "titicaca water frog", "purple frog", "indus", "spadefoot toad", "midwife toad", "coqui", "gastric brooding frog", "kaiser newt", "axolote"]
    }
  },
  {
    q: "Name a dinosaur",
    tiers: {
      plankton: ["t rex", "tyrannosaurus", "tyrannosaurus rex", "triceratops", "stegosaurus", "velociraptor", "brachiosaurus", "brontosaurus", "diplodocus", "ankylosaurus", "spinosaurus", "allosaurus", "parasaurolophus", "pterodactyl", "iguanodon"],
      schooler: ["carnotaurus", "giganotosaurus", "deinonychus", "gallimimus", "pachycephalosaurus", "dilophosaurus", "baryonyx", "therizinosaurus", "oviraptor", "styracosaurus", "apatosaurus", "compsognathus", "archeopteryx", "archaeopteryx"],
      rare: ["utahraptor", "microraptor", "carcharodontosaurus", "ceratosaurus", "kentrosaurus", "pachyrhinosaurus", "protoceratops", "maiasaura", "edmontosaurus", "corythosaurus", "amargasaurus", "argentinosaurus", "dreadnoughtus"],
      wombat: ["yutyrannus", "sinosauropteryx", "concavenator", "acrocanthosaurus", "albertosaurus", "tarbosaurus", "daspletosaurus", "herrerasaurus", "eoraptor", "plateosaurus", "massospondylus", "mamenchisaurus"],
      wombatillion: ["yi qi", "jakapil", "borealopelta", "psittacosaurus", "nodosaurus", "euoplocephalus", "minmi", "scelidosaurus", "heterodontosaurus", "nigersaurus", "ouranosaurus", "irritator"]
    }
  },
  {
    q: "Name a nocturnal animal",
    tiers: {
      plankton: ["owl", "bat", "raccoon", "opossum", "possum", "fox", "wolf", "cat", "badger", "hedgehog", "skunk", "hamster", "mouse", "rat", "moth", "firefly", "koala"],
      schooler: ["hyena", "leopard", "jaguar", "ocelot", "aardvark", "pangolin", "sugar glider", "flying squirrel", "chinchilla", "gerbil", "porcupine", "beaver", "coyote", "red fox", "barnowl", "barn owl"],
      rare: ["aye aye", "tarsier", "slow loris", "galago", "bushbaby", "kiwi", "kakapo", "kinkajou", "civet", "genet", "fossa", "tasmanian devil", "wombat", "bilby", "numbat"],
      wombat: ["potoo", "oilbird", "frogmouth", "nightjar", "whippoorwill", "springhare", "kangaroo rat", "jerboa", "fennec fox", "binturong", "margay", "caracal", "ocelot"],
      wombatillion: ["solenodon", "tenrec", "colugo", "cuscus", "potto", "angwantibo", "grison", "tayra", "zorilla", "aardwolf"]
    }
  },
  {
    q: "Name a flightless bird",
    tiers: {
      plankton: ["penguin", "ostrich", "emu", "kiwi", "cassowary", "rhea", "dodo", "chicken", "turkey", "duck"],
      schooler: ["kakapo", "takahe", "weka", "cormorant", "galapagos cormorant", "steamer duck", "moa", "elephant bird", "great auk", "emperor penguin", "king penguin", "adelie penguin"],
      rare: ["little blue penguin", "rockhopper", "macaroni penguin", "gentoo penguin", "chinstrap penguin", "humboldt penguin", "magellanic penguin", "african penguin", "snare penguin", "yellow eyed penguin"],
      wombat: ["inaccessible island rail", "guam rail", "lord howe woodhen", "auckland teal", "campbell teal", "australian cassowary", "southern cassowary", "northern cassowary", "dwarf cassowary"],
      wombatillion: ["kagu", "solitaire", "rodrigues solitaire", "terror bird", "phorusrhacos", "gastornis", "genyoris", "auckland island rail", "chatham rail", "calayan rail"]
    }
  },
  {
    q: "Name a venomous animal",
    tiers: {
      plankton: ["snake", "cobra", "rattlesnake", "viper", "black widow", "spider", "scorpion", "bee", "wasp", "jellyfish", "box jellyfish", "platypus", "gila monster", "komodo dragon"],
      schooler: ["king cobra", "black mamba", "copperhead", "cottonmouth", "brown recluse", "funnel web", "redback", "tarantula", "blue ringed octopus", "pufferfish", "stonefish", "lionfish", "stingray", "man o war"],
      rare: ["cone snail", "inland taipan", "boomslang", "krait", "coral snake", "bushmaster", "fer de lance", "deathstalker", "bullet ant", "brazilian wandering spider", "beaded lizard", "slow loris", "solenodon"],
      wombat: ["marbled cone", "geography cone", "irukandji", "sea wasp", "fire salamander", "poison dart frog", "hooded pitohui", "blue capped ifrit", "shrew", "short tailed shrew", "water shrew"],
      wombatillion: ["saw scaled viper", "gaboon viper", "puff adder", "russells viper", "coastal taipan", "tiger snake", "brown snake", "sea snake", "belchers sea snake", "dubois sea snake"]
    }
  },
  {
    q: "Name a freshwater fish",
    tiers: {
      plankton: ["goldfish", "bass", "trout", "salmon", "catfish", "carp", "koi", "perch", "pike", "tilapia", "betta", "guppy", "tetra", "angelfish", "piranha"],
      schooler: ["rainbow trout", "largemouth bass", "smallmouth bass", "bluegill", "crappie", "walleye", "muskellunge", "muskie", "sturgeon", "gar", "shad", "minnow", "loach", "cichlid", "discus", "oscar"],
      rare: ["arapaima", "arowana", "alligator gar", "bowfin", "paddlefish", "snakehead", "pacu", "electric eel", "lungfish", "coelacanth", "bichir", "pleco", "kuhli loach", "zander", "barbel"],
      wombat: ["tench", "rudd", "roach", "bleak", "chub", "dace", "grayling", "burbot", "sheatfish", "wels catfish", "mekong giant catfish", "tigerfish", "goliath tigerfish", "payara"],
      wombatillion: ["huchen", "taimen", "murray cod", "barramundi", "golden mahseer", "mahseer", "nile perch", "peacock bass", "vundu", "knifefish", "elephantnose", "archerfish"]
    }
  },
  {
    q: "Name an animal with horns or antlers",
    tiers: {
      plankton: ["deer", "elk", "moose", "reindeer", "caribou", "cow", "bull", "goat", "sheep", "ram", "rhino", "rhinoceros", "buffalo", "bison", "antelope", "gazelle", "ox", "yak"],
      schooler: ["ibex", "bighorn sheep", "mountain goat", "impala", "wildebeest", "gnu", "kudu", "oryx", "eland", "springbok", "waterbuck", "hartebeest", "chamois", "pronghorn", "water buffalo", "musk ox"],
      rare: ["stag", "fallow deer", "red deer", "roe deer", "sika deer", "muntjac", "markhor", "mouflon", "argali", "takin", "saiga", "gemsbok", "addax", "scimitar oryx", "blackbuck", "nilgai"],
      wombat: ["sambar", "barasingha", "axis deer", "chital", "hog deer", "eld deer", "pudu", "brocket deer", "klipspringer", "dik dik", "steenbok", "duiker", "gerenuk", "bongo", "nyala"],
      wombatillion: ["sitatunga", "bushbuck", "kouprey", "gaur", "banteng", "anoa", "tamaraw", "hirola", "topi", "tsessebe", "blesbok", "roan antelope", "sable antelope"]
    }
  },
  {
    q: "Name a crustacean",
    tiers: {
      plankton: ["crab", "lobster", "shrimp", "prawn", "crayfish", "crawfish", "krill", "barnacle", "hermit crab", "king crab", "snow crab", "blue crab"],
      schooler: ["dungeness crab", "soft shell crab", "spiny lobster", "rock lobster", "langoustine", "mantis shrimp", "pistol shrimp", "horseshoe crab", "fiddler crab", "coconut crab", "woodlouse", "pill bug", "roly poly"],
      rare: ["spider crab", "japanese spider crab", "yeti crab", "decorator crab", "ghost crab", "box crab", "mud crab", "rock crab", "stone crab", "cleaner shrimp", "brine shrimp", "sea monkey", "copepod"],
      wombat: ["isopod", "giant isopod", "amphipod", "daphnia", "water flea", "goose barnacle", "acorn barnacle", "squat lobster", "slipper lobster", "sand flea", "mole crab"],
      wombatillion: ["remipede", "cephalocarid", "ostracod", "seed shrimp", "fairy shrimp", "tadpole shrimp", "clam shrimp", "skeleton shrimp", "tanaid", "cumacean", "mysid"]
    }
  },
  {
    q: "Name a rodent",
    tiers: {
      plankton: ["mouse", "rat", "squirrel", "hamster", "guinea pig", "beaver", "porcupine", "chipmunk", "gerbil", "chinchilla", "groundhog", "woodchuck", "gopher", "prairie dog", "capybara"],
      schooler: ["marmot", "lemming", "vole", "mole", "shrew", "muskrat", "nutria", "flying squirrel", "red squirrel", "gray squirrel", "fox squirrel", "dormouse", "field mouse", "harvest mouse"],
      rare: ["agouti", "paca", "mara", "viscacha", "degu", "jerboa", "kangaroo rat", "springhare", "pocket gopher", "naked mole rat", "blind mole rat", "gundi", "hutia", "pacarana"],
      wombat: ["coypu", "rock hyrax", "pika", "tuco tuco", "spiny rat", "cane rat", "bamboo rat", "mole vole", "lemmus", "steppe lemming", "spiny mouse", "grass mouse"],
      wombatillion: ["laotian rock rat", "kha nyou", "gambian pouched rat", "cloud rat", "giant cloud rat", "water rat", "rakali", "bush rat", "spinifex hopping mouse", "plains rat"]
    }
  },
  {
    q: "Name a horse breed",
    tiers: {
      plankton: ["arabian", "clydesdale", "mustang", "thoroughbred", "quarter horse", "appaloosa", "shetland pony", "palomino", "pinto", "friesian", "morgan", "shire", "percheron"],
      schooler: ["andalusian", "lipizzaner", "haflinger", "icelandic", "paint", "tennessee walker", "standardbred", "belgian", "fjord", "connemara", "welsh pony", "warmblood", "hanoverian", "trakehner"],
      rare: ["akhal teke", "lusitano", "paso fino", "gypsy vanner", "tinker", "hackney", "cleveland bay", "exmoor", "dartmoor", "new forest", "fell pony", "dales pony", "highland pony", "suffolk punch"],
      wombat: ["marwari", "kathiawari", "camargue", "konik", "hucul", "bashkir", "yakutian", "mongolian", "przewalski", "tarpan", "sorraia", "garrano", "asturcon"],
      wombatillion: ["kabardin", "karabakh", "don", "budyonny", "orlov trotter", "nonius", "kladruber", "kiger mustang", "nokota", "chincoteague", "sable island"]
    }
  },
  {
    q: "Name an animal that lives in the desert",
    tiers: {
      plankton: ["camel", "scorpion", "rattlesnake", "lizard", "iguana", "coyote", "fennec fox", "roadrunner", "vulture", "meerkat", "jackrabbit", "kangaroo rat", "tortoise", "desert tortoise"],
      schooler: ["gila monster", "sidewinder", "horned lizard", "jerboa", "oryx", "addax", "dromedary", "bactrian camel", "tarantula", "gecko", "monitor lizard", "armadillo", "peccary", "javelina"],
      rare: ["thorny devil", "sand cat", "fossa", "caracal", "sand viper", "deathstalker", "desert rain frog", "bilby", "thorny dragon", "fattailed gecko", "camel spider", "sun spider", "solifuge"],
      wombat: ["gundi", "sandfish skink", "namib beetle", "darkling beetle", "saharan silver ant", "gemsbok", "klipspringer", "golden jackal", "kit fox", "cape ground squirrel"],
      wombatillion: ["gerenuk", "dibatag", "beira", "spekes gazelle", "scimitar horned oryx", "onager", "wild ass", "kiang", "kulan", "sand grouse", "courser"]
    }
  },
  {
    q: "Name a bear species",
    tiers: {
      plankton: ["polar bear", "grizzly", "grizzly bear", "black bear", "brown bear", "panda", "giant panda", "koala", "sun bear", "spectacled bear"],
      schooler: ["sloth bear", "asiatic black bear", "moon bear", "kodiak", "kodiak bear", "american black bear", "cinnamon bear", "spirit bear", "kermode bear", "red panda"],
      rare: ["andean bear", "malayan sun bear", "eurasian brown bear", "syrian brown bear", "kamchatka brown bear", "himalayan brown bear", "gobi bear", "marsican brown bear", "atlas bear", "cave bear"],
      wombat: ["short faced bear", "pizzly", "grolar", "grolar bear", "pizzly bear", "hokkaido brown bear", "ussuri brown bear", "tibetan blue bear", "formosan black bear", "baluchistan black bear"],
      wombatillion: ["bergman bear", "steppe brown bear", "cantabrian brown bear", "apennine brown bear", "pyrenean brown bear", "indochinese", "sun", "arctodus", "agriotherium"]
    }
  },
  {
    q: "Name a butterfly or moth species",
    tiers: {
      plankton: ["monarch", "swallowtail", "painted lady", "morpho", "blue morpho", "cabbage white", "luna moth", "atlas moth", "cecropia", "admiral", "red admiral", "viceroy"],
      schooler: ["peacock", "comma", "brimstone", "chalk hill", "skipper", "fritillary", "hairstreak", "copper", "sphinx moth", "hawk moth", "hummingbird moth", "emperor moth", "deaths head hawkmoth"],
      rare: ["glasswing", "queen alexandra birdwing", "birdwing", "zebra longwing", "owl butterfly", "leaf butterfly", "dead leaf butterfly", "goliath birdwing", "madagascan sunset moth", "sunset moth", "io moth", "polyphemus"],
      wombat: ["rosy maple moth", "poodle moth", "venezuelan poodle moth", "comet moth", "hercules moth", "white witch", "burnet moth", "cinnabar moth", "pepper moth", "peppered moth"],
      wombatillion: ["apollo", "parnassius", "blue copper", "karner blue", "schaus swallowtail", "kaiser i hind", "bhutan glory", "apollo butterfly", "scarce swallowtail", "cleopatra"]
    }
  },
  {
    q: "Name a cephalopod",
    tiers: {
      plankton: ["octopus", "squid", "cuttlefish", "nautilus", "giant squid", "colossal squid"],
      schooler: ["blue ringed octopus", "mimic octopus", "dumbo octopus", "vampire squid", "humboldt squid", "firefly squid", "bobtail squid", "chambered nautilus", "paper nautilus", "argonaut"],
      rare: ["coconut octopus", "blanket octopus", "glass squid", "bigfin squid", "reef squid", "caribbean reef squid", "common octopus", "giant pacific octopus", "flamboyant cuttlefish", "pharaoh cuttlefish"],
      wombat: ["ramshorn squid", "spirula", "seven arm octopus", "wonderpus", "atlantics pygmy octopus", "piglet squid", "strawberry squid", "cockatoo squid", "glass octopus"],
      wombatillion: ["magnapinna", "whiplash squid", "armhook squid", "fire shooter", "stauroteuthis", "opisthoteuthis", "cirroteuthis", "grimpoteuthis", "vampyroteuthis"]
    }
  },
  {
    q: "Name a bird of prey",
    tiers: {
      plankton: ["eagle", "hawk", "falcon", "owl", "vulture", "osprey", "kestrel", "kite", "harrier", "buzzard", "condor"],
      schooler: ["bald eagle", "golden eagle", "peregrine falcon", "red tailed hawk", "coopers hawk", "barn owl", "great horned owl", "snowy owl", "screech owl", "barred owl", "secretary bird", "caracara"],
      rare: ["harpy eagle", "philippine eagle", "stellers sea eagle", "martial eagle", "crowned eagle", "gyrfalcon", "merlin", "hobby", "goshawk", "sparrowhawk", "sharp shinned hawk", "ferruginous hawk"],
      wombat: ["swallow tailed kite", "snail kite", "mississippi kite", "bat falcon", "aplodomado", "aplomado falcon", "prairie falcon", "lanner falcon", "saker falcon", "lammergeier", "bearded vulture", "griffon vulture"],
      wombatillion: ["andean condor", "california condor", "king vulture", "lappet faced vulture", "cinereous vulture", "bateleur", "shikra", "besra", "baza", "cuckoo hawk"]
    }
  },
  {
    q: "Name an animal that hibernates",
    tiers: {
      plankton: ["bear", "grizzly", "black bear", "brown bear", "hedgehog", "squirrel", "groundhog", "chipmunk", "bat", "frog", "turtle", "snake", "skunk", "raccoon", "badger", "hamster"],
      schooler: ["dormouse", "marmot", "woodchuck", "prairie dog", "box turtle", "wood frog", "garter snake", "toad", "salamander", "newt", "bumblebee", "ladybug", "snail"],
      rare: ["fat tailed dwarf lemur", "dwarf lemur", "echidna", "poorwill", "common poorwill", "jumping mouse", "meadow jumping mouse", "arctic ground squirrel", "european hamster", "garden dormouse"],
      wombat: ["tenrec", "lesser hedgehog tenrec", "columbian ground squirrel", "richardson ground squirrel", "thirteen lined ground squirrel", "edible dormouse", "hazel dormouse", "common hamster", "little brown bat"],
      wombatillion: ["pygmy possum", "mountain pygmy possum", "eastern pygmy possum", "western pygmy possum", "monito del monte", "kodkod", "black billed magpie", "common lizard"]
    }
  },

  // ==================== GEOGRAPHY (25) ====================
  {
    q: "Name a country ending in -ia",
    tiers: {
      plankton: ["india", "australia", "russia", "nigeria", "ethiopia", "indonesia", "malaysia", "romania", "bulgaria", "colombia", "serbia", "syria", "algeria"],
      schooler: ["austria", "croatia", "slovakia", "slovenia", "bolivia", "cambodia", "tanzania", "zambia", "tunisia", "georgia", "armenia", "albania", "libya", "somalia", "mongolia"],
      rare: ["estonia", "latvia", "lithuania", "north macedonia", "macedonia", "namibia", "liberia", "mauritania", "gambia", "eritrea", "micronesia", "saint lucia", "st lucia"],
      wombat: ["equatorial guinea", "new caledonia", "french polynesia", "saudi arabia"],
      wombatillion: ["saint lucia", "st. lucia", "mauritania", "abkhazia", "south ossetia"]
    }
  },
  {
    q: "Name a U.S. state bordering Canada",
    tiers: {
      plankton: ["washington", "idaho", "montana", "north dakota", "minnesota", "michigan", "ohio", "pennsylvania", "new york", "vermont", "new hampshire", "maine", "alaska"],
      schooler: ["wa", "id", "mt", "nd", "mn", "mi", "oh", "pa", "ny", "vt", "nh", "me", "ak"],
      rare: ["alaska", "north dakota", "vermont", "new hampshire"],
      wombat: ["ohio", "pennsylvania"],
      wombatillion: ["pennsylvania"]
    }
  },
  {
    q: "Name a capital city in Europe",
    tiers: {
      plankton: ["london", "paris", "berlin", "rome", "madrid", "amsterdam", "brussels", "vienna", "dublin", "lisbon", "athens", "moscow", "stockholm", "oslo", "copenhagen", "prague", "warsaw", "budapest"],
      schooler: ["bern", "zurich", "helsinki", "reykjavik", "bucharest", "sofia", "belgrade", "zagreb", "ljubljana", "bratislava", "tallinn", "riga", "vilnius", "kyiv", "kiev", "minsk", "luxembourg"],
      rare: ["valletta", "nicosia", "tirana", "skopje", "sarajevo", "podgorica", "pristina", "chisinau", "andorra la vella", "vaduz", "san marino", "monaco", "vatican city"],
      wombat: ["torshavn", "nuuk", "douglas", "saint helier", "saint peter port", "gibraltar", "longyearbyen"],
      wombatillion: ["san marino", "vaduz", "andorra la vella", "podgorica", "chisinau", "pristina"]
    }
  },
  {
    q: "Name a desert",
    tiers: {
      plankton: ["sahara", "gobi", "mojave", "arabian", "kalahari", "antarctica", "arctic", "sonoran", "atacama", "namib", "patagonian", "great basin"],
      schooler: ["chihuahuan", "karakum", "kyzylkum", "taklamakan", "thar", "simpson", "gibson", "great victoria", "great sandy", "syrian", "negev", "sinai", "rub al khali"],
      rare: ["dasht e kavir", "dasht e lut", "registan", "cholistan", "sechura", "monte", "danakil", "nubian", "libyan", "tenere", "erg chebbi", "white sands", "painted desert"],
      wombat: ["lop desert", "mu us", "ordos", "badain jaran", "tengger", "gurbantunggut", "betpak dala", "ust yurt", "tanami", "pedirka", "tirari", "strzelecki"],
      wombatillion: ["rangipo", "accacio", "tabernas", "bledow", "oltenian sahara", "deliblato", "carcross", "desert of maine", "lencois maranhenses"]
    }
  },
  {
    q: "Name a river in Africa",
    tiers: {
      plankton: ["nile", "congo", "niger", "zambezi", "limpopo", "orange", "orange river", "white nile", "blue nile"],
      schooler: ["okavango", "volta", "senegal", "gambia", "ubangi", "kasai", "chobe", "shire", "tana", "juba", "shabelle", "awash", "tugela"],
      rare: ["benue", "chari", "logone", "sanaga", "ogooue", "cuanza", "cunene", "ruvuma", "rufiji", "pangani", "kagera", "semuliki", "mara", "grumeti", "vaal"],
      wombat: ["baro", "akobo", "sobat", "atbara", "bahr el ghazal", "lomami", "sankuru", "kwango", "kafue", "luangwa", "save", "pungwe", "komati", "crocodiles"],
      wombatillion: ["kouilou", "nyanga", "wouri", "cross", "mano", "st paul", "lofa", "konkoure", "moulouya", "draa", "sourou", "pendjari", "oti"]
    }
  },
  {
    q: "Name an island nation",
    tiers: {
      plankton: ["japan", "uk", "united kingdom", "ireland", "iceland", "australia", "new zealand", "cuba", "jamaica", "haiti", "dominican republic", "philippines", "indonesia", "madagascar", "sri lanka", "maldives", "singapore", "taiwan", "cyprus", "malta"],
      schooler: ["bahamas", "barbados", "fiji", "samoa", "tonga", "vanuatu", "solomon islands", "papua new guinea", "seychelles", "mauritius", "comoros", "cape verde", "bahrain", "brunei", "east timor", "timor leste"],
      rare: ["trinidad and tobago", "grenada", "saint lucia", "dominica", "antigua and barbuda", "saint kitts and nevis", "saint vincent", "palau", "nauru", "tuvalu", "kiribati", "marshall islands", "micronesia"],
      wombat: ["sao tome and principe", "cabo verde", "niue", "cook islands", "aruba", "curacao", "bermuda", "cayman islands", "malta"],
      wombatillion: ["tokelau", "pitcairn", "wallis and futuna", "saint helena", "ascension", "tristan da cunha", "aland", "faroe islands"]
    }
  },
  {
    q: "Name a mountain range",
    tiers: {
      plankton: ["himalayas", "andes", "rockies", "rocky mountains", "alps", "appalachians", "appalachian mountains", "urals", "sierra nevada", "cascades", "pyrenees", "caucasus", "atlas"],
      schooler: ["karakoram", "hindu kush", "pamirs", "tien shan", "altai", "kunlun", "carpathians", "dolomites", "apennines", "balkans", "scandinavian", "pennines", "groningen", "blue ridge", "smoky mountains"],
      rare: ["drakensberg", "simien", "rwenzori", "zagros", "elburz", "taurus", "pontic", "khyber", "aravalli", "western ghats", "eastern ghats", "southern alps", "great dividing range", "flinders"],
      wombat: ["stans", "stanovoy", "verkhoyansk", "chersky", "koryak", "sikhote alin", "changbai", "dabie", "qinling", "hengduan", "patkai", "satpura", "vindhya", "khibiny"],
      wombatillion: ["bighorn", "absaroka", "beartooth", "wind river", "uinta", "sangre de cristo", "chugach", "wrangell", "brooks range", "mackenzie", "coastal mountains"]
    }
  },
  {
    q: "Name a landlocked country",
    tiers: {
      plankton: ["switzerland", "austria", "nepal", "mongolia", "bolivia", "paraguay", "hungary", "czech republic", "czechia", "slovakia", "serbia", "belarus", "afghanistan", "kazakhstan", "ethiopia", "uganda", "rwanda", "zimbabwe", "zambia", "botswana"],
      schooler: ["luxembourg", "liechtenstein", "andorra", "san marino", "vatican city", "armenia", "azerbaijan", "uzbekistan", "turkmenistan", "kyrgyzstan", "tajikistan", "bhutan", "laos", "mali", "niger", "chad", "sudan", "south sudan"],
      rare: ["central african republic", "burkina faso", "burundi", "malawi", "lesotho", "eswatini", "swaziland", "moldova", "north macedonia", "kosovo"],
      wombat: ["nagorno karabakh", "transnistria", "south ossetia", "artsakh", "uzbekistan", "liechtenstein"],
      wombatillion: ["uzbekistan", "liechtenstein", "lesotho", "eswatini", "san marino"]
    }
  },
  {
    q: "Name a sea or gulf",
    tiers: {
      plankton: ["mediterranean", "red sea", "black sea", "dead sea", "caribbean", "baltic", "north sea", "arabian sea", "south china sea", "coral sea", "gulf of mexico", "persian gulf", "caspian sea", "aegean", "adriatic"],
      schooler: ["bering sea", "yellow sea", "east china sea", "sea of japan", "philippine sea", "tasman sea", "java sea", "andaman sea", "gulf of alaska", "gulf of california", "gulf of aden", "gulf of oman", "hudson bay", "ionian sea", "tyrrhenian sea"],
      rare: ["sargasso sea", "beaufort sea", "chukchi sea", "laptev sea", "kara sea", "barents sea", "white sea", "norwegian sea", "greenland sea", "irish sea", "celtic sea", "azov", "sea of azov", "marmara", "sea of marmara"],
      wombat: ["alboran sea", "balearic sea", "ligurian sea", "levatnine sea", "levantine sea", "myrtoan sea", "thracian sea", "cretan sea", "banda sea", "flores sea", "molukka sea", "celebes sea", "sulu sea", "arafura sea", "timor sea"],
      wombatillion: ["ross sea", "weddell sea", "amundsen sea", "bellingshausen sea", "scotia sea", "davis sea", "mawson sea", "cosmonauts sea", "riiser larsen sea", "lazarev sea", "gulf of bothnia", "gulf of riga"]
    }
  },
  {
    q: "Name a volcano",
    tiers: {
      plankton: ["vesuvius", "mount vesuvius", "etna", "mount etna", "fuji", "mount fuji", "krakatoa", "st helens", "mount st helens", "kilauea", "mauna loa", "yellowstone", "stromboli", "kilimanjaro", "pompeii"],
      schooler: ["mauna kea", "rainier", "mount rainier", "shasta", "mount shasta", "hood", "mount hood", "pinatubo", "taal", "mayon", "merapi", "popocatepetl", "cotopaxi", "chimborazo", "eyjafjallajokull", "hekla", "teide"],
      rare: ["tambora", "santorini", "thera", "pelée", "pelee", "soufriere", "fuego", "pacaya", "arenal", "poas", "masaya", "nyiragongo", "erta ale", "ol doinyo lengai", "erebus", "paricutin", "novarupta"],
      wombat: ["katla", "bardarbunga", "grimsvotn", "askja", "loki", "loma", "tungurahua", "sangay", "reventador", "nevado del ruiz", "galeras", "calbuco", "villarrica", "osorno", "sakurajima", "aso", "unzen"],
      wombatillion: ["hunga tonga", "whakaari", "white island", "ruapehu", "tarawera", "taupo", "yasur", "ambrym", "klyuchevskaya", "shiveluch", "bezymianny", "karymsky", "raung", "kelud", "sinabung"]
    }
  },
  {
    q: "Name a city in Japan",
    tiers: {
      plankton: ["tokyo", "osaka", "kyoto", "hiroshima", "nagasaki", "yokohama", "nagoya", "sapporo", "fukuoka", "kobe", "nara", "okinawa"],
      schooler: ["sendai", "kawasaki", "saitama", "chiba", "kitakyushu", "sakai", "niigata", "hamamatsu", "kumamoto", "sagamihara", "okayama", "shizuoka", "kanazawa", "hakone", "nikko", "naha", "kagoshima"],
      rare: ["matsuyama", "takamatsu", "kochi", "tokushima", "matsue", "tottori", "yamaguchi", "oita", "miyazaki", "saga", "aomori", "morioka", "akita", "yamagata", "fukushima", "utsunomiya", "maebashi", "kofu", "nagano", "toyama", "fukui", "gifu", "tsu", "otsu", "wakayama", "himeji"],
      wombat: ["asahikawa", "hakodate", "kushiro", "obihiro", "otaru", "hirosaki", "hachinohe", "ichinomiya", "toyohashi", "okazaki", "toyota", "yokkaichi", "kurashiki", "fukuyama", "shimonoseki", "kure", "beppu", "sasebo", "kurume"],
      wombatillion: ["wakkanai", "nemuro", "abashiri", "furano", "ise", "takaoka", "wajima", "izumo", "onosato", "onomichi", "imabari", "yufuin", "ibusuki", "ishigaki", "miyakojima"]
    }
  },
  {
    q: "Name a country in South America",
    tiers: {
      plankton: ["brazil", "argentina", "chile", "peru", "colombia", "venezuela", "ecuador", "bolivia", "uruguay", "paraguay", "guyana", "suriname"],
      schooler: ["french guiana", "falkland islands"],
      rare: ["suriname", "guyana", "paraguay", "uruguay"],
      wombat: ["guyana", "suriname"],
      wombatillion: ["suriname"]
    }
  },
  {
    q: "Name a country whose name starts with S",
    tiers: {
      plankton: ["spain", "sweden", "switzerland", "scotland", "south africa", "south korea", "singapore", "saudi arabia", "syria", "serbia", "slovakia", "slovenia", "somalia", "sudan", "sri lanka"],
      schooler: ["senegal", "sierra leone", "south sudan", "suriname", "samoa", "seychelles", "solomon islands", "san marino", "saint lucia"],
      rare: ["sao tome and principe", "saint kitts and nevis", "saint vincent", "slovakia", "slovenia", "somalia"],
      wombat: ["sao tome and principe", "saint vincent and the grenadines", "saint kitts and nevis"],
      wombatillion: ["sao tome and principe"]
    }
  },
  {
    q: "Name a U.S. city starting with C",
    tiers: {
      plankton: ["chicago", "charlotte", "columbus", "cleveland", "cincinnati", "colorado springs", "charleston", "chattanooga", "cambridge", "cheyenne", "carson city", "concord", "corpus christi"],
      schooler: ["carmel", "cary", "chandler", "chula vista", "clarksville", "clearwater", "columbia", "coral springs", "corona", "costa mesa", "cedar rapids", "champaign", "chesapeake", "charlottesville", "canton"],
      rare: ["calabasas", "calumet", "carlsbad", "carrollton", "citrus heights", "clifton", "clinton", "coeur dalene", "college station", "compton", "conroe", "conway", "covington", "cranston", "culver city", "cupertino"],
      wombat: ["calexico", "camarillo", "canandaigua", "canoga park", "canonsburg", "canyon", "capitol heights", "carbondale", "caribou", "carlisle", "casper", "castro valley", "catonsville", "centralia", "cerritos"],
      wombatillion: ["cahokia", "calais", "calistoga", "cambria", "canby", "candelaria", "canfield", "canon city", "canyonville", "carthage", "casa grande", "castalia", "catawba", "catskill", "cavalier"]
    }
  },
  {
    q: "Name a famous bridge",
    tiers: {
      plankton: ["golden gate", "brooklyn bridge", "tower bridge", "london bridge", "sydney harbour bridge", "bay bridge", "george washington", "verrazzano", "mackinac", "ponte vecchio", "rialto"],
      schooler: ["manhattan bridge", "williamsburg bridge", "queensboro bridge", "pont neuf", "pont alexandre", "charles bridge", "chain bridge", "bosphorus", "akashi kaikyo", "millau viaduct", "clifton suspension", "forth bridge", "pont du gard", "kapellbrucke"],
      rare: ["helix bridge", "henderson waves", "golden horn", "dragon bridge", "banpo", "incheon", "tsing ma", "danyang kunshan", "hong kong zhuhai macau", "vasco da gama", "25 de abril", "oresund", "storebaelt", "szechenyi", "stari most"],
      wombat: ["bridge of sighs", "ponte dei sospiri", "ponte sant angelo", "puente nuevo", "puente viejo", "roman bridge", "alcántara", "alcantara", "pont transbordeur", "transporter bridge", "iron bridge", "royal gorge", "bixby creek", "navajo bridge", "new river gorge"],
      wombatillion: ["ponte della ghisola", "pont de normandie", "viaduc de garabit", "dom luis", "maria pia", "szabadsag", "liberty bridge", "pont des arts", "pont bir hakeim", "pont mirabeau", "viaduc de millau", "kawazu nanadaru"]
    }
  },
  {
    q: "Name a lake",
    tiers: {
      plankton: ["superior", "michigan", "huron", "erie", "ontario", "tahoe", "baikal", "victoria", "ness", "loch ness", "como", "geneva", "crater lake", "great salt lake", "dead sea"],
      schooler: ["tanganyika", "malawi", "nyasa", "chad", "titicaca", "maracaibo", "nicaragua", "winnipeg", "great bear", "great slave", "athabasca", "champlain", "garda", "maggiore", "bled", "balaton", "ladoga", "onega"],
      rare: ["issyk kul", "balkhash", "aral sea", "van", "urmia", "biwa", "toba", "taupo", "te anau", "wakatipu", "eyre", "torrens", "gardner", "turkana", "albert", "edward", "kivu", "natron", "kariba", "volta"],
      wombat: ["vostok", "poyang", "dongting", "qinghai", "koko nor", "khuvsgul", "tonle sap", "inle", "dal", "chilika", "vembanad", "pulicat", "loktak", "saimaa", "paijanne", "vanern", "vattern", "malaren", "constance", "boden"],
      wombatillion: ["atlin", "reindeer", "wollaston", "netilling", "dubawnt", "amadeus", "frome", "eyre", "pukaki", "tekapo", "manapouri", "hawea", "wanaka", "chiemsee", "konigssee", "hallstatt", "lugano", "iseo", "trasimeno", "bolsena"]
    }
  },
  {
    q: "Name a national park",
    tiers: {
      plankton: ["yellowstone", "yosemite", "grand canyon", "zion", "glacier", "acadia", "great smoky mountains", "rocky mountain", "everglades", "joshua tree", "death valley", "arches", "bryce canyon", "sequoia", "olympic", "banff"],
      schooler: ["jasper", "teton", "grand teton", "denali", "shenandoah", "mammoth cave", "carlsbad caverns", "badlands", "canyonlands", "capitol reef", "mesa verde", "redwood", "kings canyon", "crater lake", "mount rainier", "lassen", "haleakala", "volcanoes"],
      rare: ["serengeti", "kruger", "etosha", "chobe", "kilimanjaro", "galapagos", "torres del paine", "iguazu", "los glaciares", "patagonia", "plitvice", "snowdonia", "lake district", "cairngorms", "fiordland", "kakadu", "uluru", "komodo"],
      wombat: ["isle royale", "voyageurs", "biscayne", "dry tortugas", "congaree", "cuyahoga", "indiana dunes", "guadalupe mountains", "big bend", "hot springs", "wind cave", "theodore roosevelt", "great basin", "pinnacles", "channel islands", "north cascades", "wrangell st elias", "katmai", "kenai fjords", "glacier bay"],
      wombatillion: ["kobuk valley", "gates of the arctic", "lake clark", "american samoa", "virgin islands", "white sands", "new river gorge", "gateway arch", "black canyon", "great sand dunes", "petrified forest", "saguaro", "bieszczady", "tatra", "durmitor", "triglav"]
    }
  },
  {
    q: "Name a country in Africa",
    tiers: {
      plankton: ["egypt", "south africa", "nigeria", "kenya", "morocco", "ethiopia", "ghana", "tanzania", "algeria", "tunisia", "libya", "sudan", "congo", "uganda", "madagascar", "zimbabwe", "senegal", "cameroon", "angola", "namibia", "botswana"],
      schooler: ["rwanda", "burundi", "malawi", "mozambique", "zambia", "somalia", "eritrea", "djibouti", "south sudan", "chad", "niger", "mali", "mauritania", "gambia", "guinea", "sierra leone", "liberia", "ivory coast", "cote divoire", "togo", "benin", "gabon"],
      rare: ["burkina faso", "central african republic", "equatorial guinea", "guinea bissau", "lesotho", "eswatini", "swaziland", "seychelles", "mauritius", "comoros", "cape verde", "cabo verde", "sao tome and principe"],
      wombat: ["republic of the congo", "democratic republic of the congo", "drc", "somaliland", "western sahara", "sahrawi"],
      wombatillion: ["sao tome and principe", "guinea bissau", "eswatini", "comoros", "djibouti"]
    }
  },
  {
    q: "Name a major river in Europe",
    tiers: {
      plankton: ["thames", "seine", "rhine", "danube", "volga", "tiber", "po", "rhone", "loire", "elbe", "oder", "tagus", "ebro", "shannon", "don"],
      schooler: ["dnieper", "dniester", "vistula", "bug", "sava", "drava", "tisza", "moselle", "main", "neckar", "inn", "garonne", "dordogne", "saone", "meuse", "scheldt", "douro", "guadalquivir", "guadiana", "arno", "severn"],
      rare: ["adige", "piave", "brenta", "var", "durance", "lot", "tarn", "somme", "marne", "oise", "weser", "ems", "spree", "havel", "warta", "san", "niemen", "daugava", "neva", "dvina", "pechora", "ural"],
      wombat: ["mures", "olt", "siret", "prut", "morava", "vah", "hron", "ipoly", "una", "vrbas", "bosna", "drina", "neretva", "vardar", "struma", "maritsa", "evros", "kura", "kuban", "kama", "oka"],
      wombatillion: ["tejo", "minho", "miño", "tormes", "jucar", "segura", "ter", "llobregat", "omaro", "omaron", "ticino", "adda", "oglio", "mincio", "volturno", "trent", "tyne", "tees", "clyde", "forth", "tay", "spey", "tweed"]
    }
  },
  {
    q: "Name a peninsula",
    tiers: {
      plankton: ["florida", "italy", "iberian", "iberia", "balkan", "scandinavian", "arabian", "korean", "alaska", "baja", "baja california", "yucatan", "michigan", "crimea", "sinai"],
      schooler: ["malay", "indochinese", "kamchatka", "labrador", "gaspe", "delmarva", "cape cod", "olympic", "kenai", "seward", "peloponnese", "anatolia", "jutland", "cornwall", "brittany", "normandy", "kerala", "indian"],
      rare: ["kola", "yamal", "taymyr", "chukchi", "shandong", "liaodong", "leizhou", "bataan", "zamboanga", "cape york", "arnhem", "eyre", "yorke", "otago", "banks", "coromandel", "valdes", "paraguana", "guajira", "nicoya", "osa"],
      wombat: ["gallipoli", "chalcidice", "halkidiki", "attica", "salento", "calabria", "istria", "cotentin", "finistere", "pembrokeshire", "llyn", "gower", "kintyre", "dingle", "beara", "iveragh", "inishowen", "ardnamurchan"],
      wombatillion: ["musandam", "qatar", "kathiwar", "kathiawar", "saurashtra", "jaffna", "tae", "taean", "byeonsan", "noto", "izu", "boso", "miura", "atsumi", "kii", "shimabara", "satsuma", "osumi", "shiretoko"]
    }
  },
  {
    q: "Name a country in Asia",
    tiers: {
      plankton: ["china", "japan", "india", "south korea", "north korea", "thailand", "vietnam", "indonesia", "philippines", "malaysia", "singapore", "pakistan", "afghanistan", "iran", "iraq", "israel", "turkey", "russia", "saudi arabia"],
      schooler: ["nepal", "bhutan", "bangladesh", "sri lanka", "myanmar", "burma", "cambodia", "laos", "mongolia", "kazakhstan", "uzbekistan", "turkmenistan", "kyrgyzstan", "tajikistan", "jordan", "lebanon", "syria", "yemen", "oman", "qatar", "kuwait", "bahrain", "uae", "united arab emirates", "taiwan"],
      rare: ["maldives", "brunei", "east timor", "timor leste", "armenia", "azerbaijan", "georgia", "cyprus", "palestine"],
      wombat: ["timor leste", "brunei darussalam", "kyrgyzstan", "tajikistan", "turkmenistan"],
      wombatillion: ["east timor", "timor leste", "bhutan", "brunei"]
    }
  },
  {
    q: "Name a canyon or gorge",
    tiers: {
      plankton: ["grand canyon", "bryce canyon", "antelope canyon", "zion canyon", "copper canyon", "columbia river gorge", "new river gorge", "fish river canyon", "waimea canyon"],
      schooler: ["royal gorge", "black canyon", "hells canyon", "canyon de chelly", "red rock canyon", "palo duro", "glenwood canyon", "gorge du verdon", "verdon gorge", "tiger leaping gorge", "three gorges", "kali gandaki", "yarlung tsangpo", "colca canyon", "cotahuasi"],
      rare: ["blyde river canyon", "todra gorge", "dades gorge", "saklikent", "samaria gorge", "vikos gorge", "tara river canyon", "matka canyon", "charyn canyon", "sumidero", "canon del sumidero", "itaimbezinho", "talampaya"],
      wombat: ["capertee valley", "kings canyon", "katherine gorge", "nitmiluk", "bungle bungles", "dales gorge", "murchison gorge", "arizonas oak creek", "oak creek canyon", "little grand canyon", "providence canyon", "watkins glen", "flume gorge", "queechee gorge"],
      wombatillion: ["bixby", "siq", "wadi rum", "en avdat", "arava", "bicaz gorge", "turda gorge", "vintgar gorge", "partnach gorge", "aare gorge", "via mala", "tamina gorge", "trollfjord", "takachiho gorge", "kurobe gorge"]
    }
  },
  {
    q: "Name a capital city in South America",
    tiers: {
      plankton: ["brasilia", "buenos aires", "santiago", "lima", "bogota", "caracas", "quito", "la paz", "montevideo", "asuncion", "georgetown", "paramaribo"],
      schooler: ["sucre", "cayenne", "stanley"],
      rare: ["paramaribo", "georgetown", "sucre", "cayenne"],
      wombat: ["paramaribo", "sucre"],
      wombatillion: ["cayenne", "stanley"]
    }
  },
  {
    q: "Name a waterfall",
    tiers: {
      plankton: ["niagara falls", "victoria falls", "angel falls", "iguazu falls", "yosemite falls", "multnomah falls", "havasu falls", "gullfoss", "dettifoss", "bridalveil", "skógafoss", "skogafoss", "seljalandsfoss"],
      schooler: ["kaieteur", "tugela", "tugela falls", "snoqualmie", "shoshone", "american falls", "horseshoe falls", "ban gioc", "detian", "huangguoshu", "kegon", "nachi", "plitvice", "rhine falls", "krimml"],
      rare: ["sutherland falls", "huka falls", "wallaman falls", "mackenzie falls", "russell falls", "barron falls", "mitchell falls", "jim jim", "twin falls", "kalandula", "epupa", "ruacana", "murchison falls", "sipi falls", "victoria", "jog falls"],
      wombat: ["dudhsagar", "athirappilly", "kunchikal", "nohkalikai", "seven sisters", "delfi", "gocta", "yumbilla", "salto del tequendama", "tequendama", "laja", "petrohue", "salto grande", "moconá", "mocona"],
      wombatillion: ["voringfossen", "langfoss", "kjosfossen", "ramnefjellsfossen", "steinsdalsfossen", "mardalsfossen", "godafoss", "aldrey", "aldeyjarfoss", "hrafnabjargafoss", "dynjandi", "hengifoss", "svartifoss", "bruarfoss", "kirkjufellsfoss"]
    }
  },
  {
    q: "Name a city on the Mediterranean coast",
    tiers: {
      plankton: ["barcelona", "nice", "marseille", "naples", "venice", "athens", "istanbul", "alexandria", "tel aviv", "beirut", "tunis", "algiers", "valencia", "malaga", "monaco", "cannes", "palermo", "genoa"],
      schooler: ["alicante", "palma", "tarragona", "montpellier", "toulon", "saint tropez", "livorno", "bari", "brindisi", "catania", "messina", "trieste", "split", "dubrovnik", "zadar", "rijeka", "thessaloniki", "heraklion", "antalya", "izmir", "bodrum", "haifa", "tripoli", "benghazi", "oran", "tangier"],
      rare: ["cartagena", "almeria", "benidorm", "gandia", "sitges", "perpignan", "sete", "antibes", "menton", "sanremo", "savona", "la spezia", "salerno", "taranto", "ancona", "rimini", "pescara", "syracuse", "trapani", "marsala", "cagliari", "olbia", "pula", "sibenik", "trogir", "kotor", "budva", "durres", "vlore", "patras", "kalamata", "chania", "rhodes", "limassol", "larnaca", "paphos", "famagusta"],
      wombat: ["mersin", "adana", "iskenderun", "alanya", "fethiye", "marmaris", "kas", "kusadasi", "cesme", "ayvalik", "latakia", "tartus", "byblos", "sidon", "tyre", "jounieh", "ashdod", "ashkelon", "netanya", "acre", "akko", "nahariya", "port said", "damietta", "marsa matruh", "tobruk", "derna", "misrata", "sousse", "sfax", "bizerte", "hammamet", "monastir", "annaba", "bejaia", "skikda", "jijel"],
      wombatillion: ["melilla", "ceuta", "al hoceima", "nador", "palamos", "cadaques", "collioure", "cassis", "bandol", "hyeres", "frejus", "menton", "ventimiglia", "imperia", "albenga", "rapallo", "portofino", "viareggio", "piombino", "civitavecchia", "gaeta", "amalfi", "positano", "sorrento", "tropea", "gallipoli", "otranto", "brindisi"]
    }
  }
];
