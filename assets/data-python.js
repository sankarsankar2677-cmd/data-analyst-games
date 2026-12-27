window.GAME_DATA = {
 "id": "python",
 "title": {
  "ta": "BOLT — Python Story Game",
  "en": "BOLT — Python Story Game"
 },
 "subtitle": {
  "ta": "Python code type பண்ணி robot BOLT-ஐ உயிர்ப்பிங்க!",
  "en": "Type Python code and bring robot BOLT to life!"
 },
 "intro": {
  "ta": "Data Lab robot BOLT தூங்கிடுச்சு. ஒவ்வொரு level-லயும் Python code type பண்ணி அதை எழுப்பி, Data Analyst ஆக்குங்க.",
  "en": "Data Lab robot BOLT is asleep. Type Python code each level to wake it and make it a Data Analyst."
 },
 "ending": {
  "ta": "BOLT இப்போ Data Analyst robot! நீங்க Python Basics Master!",
  "en": "BOLT is now a Data Analyst robot! You are a Python Basics Master!"
 },
 "levels": [
  {
   "concept": "print()",
   "story": {
    "ta": "Data Lab-ல robot BOLT தூங்கிடுச்சு. முதல்ல அதை எழுப்பி Vanakkam சொல்ல வைங்க!",
    "en": "Robot BOLT slept in the Data Lab. Wake it and make it say Vanakkam!"
   },
   "task": {
    "ta": "Screen-ல Vanakkam print பண்ணுங்க.",
    "en": "Print Vanakkam on the screen."
   },
   "data": "Output வரணும்: Vanakkam",
   "hint": {
    "ta": "print(\"Vanakkam\") — text-க்கு quotes.",
    "en": "print(\"Vanakkam\") — quotes for text."
   },
   "answer": "print(\"Vanakkam\")",
   "variants": [
    "print('Vanakkam')"
   ]
  },
  {
   "concept": "Variable",
   "story": {
    "ta": "BOLT-க்கு உங்க பேர் ஞாபகம் வைக்க ஒரு dabba (variable) வேணும்.",
    "en": "BOLT needs a box (variable) to remember your name."
   },
   "task": {
    "ta": "name variable-ல \"Sankar\" வைங்க.",
    "en": "Store \"Sankar\" in the name variable."
   },
   "data": "name = ?",
   "hint": {
    "ta": "name = \"Sankar\" — = னா dabba-ல போடுறது.",
    "en": "name = \"Sankar\" — = puts it in the box."
   },
   "answer": "name = \"Sankar\"",
   "variants": [
    "name = 'Sankar'"
   ]
  },
  {
   "concept": "input()",
   "story": {
    "ta": "BOLT user கிட்ட பேர் கேக்கணும். Keyboard-ல இருந்து input வாங்குங்க.",
    "en": "BOLT must ask the user's name. Take input from the keyboard."
   },
   "task": {
    "ta": "\"Your name? \" கேட்டு input வாங்கி name-ல வைங்க.",
    "en": "Ask \"Your name? \" and store the input in name."
   },
   "data": "name = input(?)",
   "hint": {
    "ta": "input(\"Your name? \")",
    "en": "input(\"Your name? \")"
   },
   "answer": "name = input(\"Your name? \")",
   "variants": [
    "name = input('Your name? ')"
   ]
  },
  {
   "concept": "int() conversion",
   "story": {
    "ta": "Age input text-ஆ வருது. அதை number-ஆ மாத்தணும், இல்லனா கணக்கு போட முடியாது!",
    "en": "Age input comes as text. Convert it to a number for maths!"
   },
   "task": {
    "ta": "\"Age: \" input-ஐ int-ஆ மாத்தி age-ல வைங்க.",
    "en": "Convert \"Age: \" input to int and store in age."
   },
   "data": "age = ?",
   "hint": {
    "ta": "int(input(\"Age: \"))",
    "en": "int(input(\"Age: \"))"
   },
   "answer": "age = int(input(\"Age: \"))",
   "variants": [
    "age = int(input('Age: '))"
   ]
  },
  {
   "concept": "if condition",
   "story": {
    "ta": "Exam marks 35-க்கு மேலனா Pass. BOLT முடிவு சொல்லணும் — condition வேணும்!",
    "en": "Marks above 35 means Pass. BOLT must decide — a condition!"
   },
   "task": {
    "ta": "marks >= 35 னா — அந்த if line மட்டும் type பண்ணுங்க.",
    "en": "Type only the if line for marks >= 35."
   },
   "data": "marks = 80\n? \n    print(\"Pass\")",
   "hint": {
    "ta": "if marks >= 35: — கடைசியில colon : மறக்காதீங்க.",
    "en": "if marks >= 35: — don't forget the colon."
   },
   "answer": "if marks >= 35:",
   "variants": []
  },
  {
   "concept": "elif / else",
   "story": {
    "ta": "60-க்கு மேலனா First Class, இல்லனா Pass. நடுவுல ஒரு condition வேணும்.",
    "en": "Above 60 is First Class, else Pass. A middle condition is needed."
   },
   "task": {
    "ta": "marks >= 60 க்கு elif line மட்டும் type பண்ணுங்க.",
    "en": "Type only the elif line for marks >= 60."
   },
   "data": "if marks >= 80:\n    print(\"Distinction\")\n?\n    print(\"First Class\")",
   "hint": {
    "ta": "elif marks >= 60:",
    "en": "elif marks >= 60:"
   },
   "answer": "elif marks >= 60:",
   "variants": []
  },
  {
   "concept": "for loop",
   "story": {
    "ta": "BOLT 5 வாட்டி கை அசைக்கணும். ஒரே வேலை திரும்ப திரும்ப — loop!",
    "en": "BOLT must wave 5 times. Same work again and again — a loop!"
   },
   "task": {
    "ta": "range(5) வச்சு for loop line type பண்ணுங்க. Variable i.",
    "en": "Type a for loop line using range(5). Variable i."
   },
   "data": "? \n    print(i)",
   "hint": {
    "ta": "for i in range(5):",
    "en": "for i in range(5):"
   },
   "answer": "for i in range(5):",
   "variants": []
  },
  {
   "concept": "while loop",
   "story": {
    "ta": "Battery charge ஆகுற வரைக்கும் wait பண்ணணும். Condition true-ஆ இருக்குற வரை loop!",
    "en": "Wait until the battery charges. Loop while the condition is true!"
   },
   "task": {
    "ta": "count < 3 இருக்குற வரை while loop line type பண்ணுங்க.",
    "en": "Type a while loop line for count < 3."
   },
   "data": "count = 0\n?\n    count = count + 1",
   "hint": {
    "ta": "while count < 3:",
    "en": "while count < 3:"
   },
   "answer": "while count < 3:",
   "variants": []
  },
  {
   "concept": "List",
   "story": {
    "ta": "3 நாள் sales-ஐ ஒரே list-ல வைங்க. List னா வரிசையா வச்ச dabba-க்கள்.",
    "en": "Keep 3 days of sales in one list."
   },
   "task": {
    "ta": "sales list-ல 100, 200, 300 வைங்க.",
    "en": "Store 100, 200, 300 in the sales list."
   },
   "data": "sales = ?",
   "hint": {
    "ta": "List-க்கு square bracket [ ]",
    "en": "Square brackets [ ] for a list."
   },
   "answer": "sales = [100, 200, 300]",
   "variants": []
  },
  {
   "concept": "append()",
   "story": {
    "ta": "இன்னைக்கு sales 400 வந்துச்சு. List-ல கடைசியில சேருங்க.",
    "en": "Today's sales 400 arrived. Add it to the end of the list."
   },
   "task": {
    "ta": "sales list-ல 400 சேருங்க.",
    "en": "Add 400 to the sales list."
   },
   "data": "sales = [100, 200, 300]",
   "hint": {
    "ta": "sales.append(400)",
    "en": "sales.append(400)"
   },
   "answer": "sales.append(400)",
   "variants": []
  },
  {
   "concept": "Dictionary",
   "story": {
    "ta": "Student பேரும் marks-ம் ஜோடியா வைக்க dictionary வேணும்.",
    "en": "Name and marks as pairs need a dictionary."
   },
   "task": {
    "ta": "student dictionary: name Anbu, marks 90.",
    "en": "student dictionary: name Anbu, marks 90."
   },
   "data": "student = ?",
   "hint": {
    "ta": "{\"name\": \"Anbu\", \"marks\": 90} — key: value ஜோடி.",
    "en": "{\"name\": \"Anbu\", \"marks\": 90} — key: value pairs."
   },
   "answer": "student = {\"name\": \"Anbu\", \"marks\": 90}",
   "variants": [
    "student = {'name': 'Anbu', 'marks': 90}"
   ]
  },
  {
   "concept": "Function def",
   "story": {
    "ta": "ரெண்டு number கூட்டுற வேலையை திரும்ப use பண்ண function உருவாக்குங்க.",
    "en": "Make a function to reuse adding two numbers."
   },
   "task": {
    "ta": "a, b வாங்குற total function def line type பண்ணுங்க.",
    "en": "Type the def line for total taking a, b."
   },
   "data": "?\n    return a + b",
   "hint": {
    "ta": "def total(a, b):",
    "en": "def total(a, b):"
   },
   "answer": "def total(a, b):",
   "variants": []
  },
  {
   "concept": "return",
   "story": {
    "ta": "Function கணக்கு போட்டு answer-ஐ திருப்பி குடுக்கணும்.",
    "en": "The function must give the answer back."
   },
   "task": {
    "ta": "a + b answer-ஐ return பண்ணுங்க.",
    "en": "Return the a + b answer."
   },
   "data": "def total(a, b):\n    ?",
   "hint": {
    "ta": "return a + b",
    "en": "return a + b"
   },
   "answer": "return a + b",
   "variants": []
  },
  {
   "concept": "len()",
   "story": {
    "ta": "Sales list-ல எவ்வளவு items இருக்குனு BOLT கேக்குது.",
    "en": "BOLT asks how many items are in the sales list."
   },
   "task": {
    "ta": "sales list length print பண்ணுங்க.",
    "en": "Print the length of the sales list."
   },
   "data": "sales = [100, 200, 300, 400]",
   "hint": {
    "ta": "print(len(sales))",
    "en": "print(len(sales))"
   },
   "answer": "print(len(sales))",
   "variants": []
  },
  {
   "concept": "sum() / max()",
   "story": {
    "ta": "மொத்த sales எவ்வளவு? List-ஐ கூட்டுங்க.",
    "en": "What is the total sales? Add the list."
   },
   "task": {
    "ta": "sales மொத்தம் print பண்ணுங்க.",
    "en": "Print the total of sales."
   },
   "data": "sales = [100, 200, 300, 400]",
   "hint": {
    "ta": "print(sum(sales))",
    "en": "print(sum(sales))"
   },
   "answer": "print(sum(sales))",
   "variants": []
  },
  {
   "concept": "String method",
   "story": {
    "ta": "பேரை பெரிய எழுத்துல காட்டணும். String method use பண்ணுங்க.",
    "en": "Show the name in capital letters. Use a string method."
   },
   "task": {
    "ta": "name-ஐ பெரிய எழுத்துல print பண்ணுங்க.",
    "en": "Print name in capital letters."
   },
   "data": "name = \"sankar\"",
   "hint": {
    "ta": "name.upper()",
    "en": "name.upper()"
   },
   "answer": "print(name.upper())",
   "variants": []
  },
  {
   "concept": "import pandas",
   "story": {
    "ta": "இனி real data! Pandas library-ஐ கூப்பிடுங்க, அது தான் Data Analyst-ஓட ஆயுதம்.",
    "en": "Now real data! Call the pandas library, the Data Analyst's weapon."
   },
   "task": {
    "ta": "pandas-ஐ pd னு import பண்ணுங்க.",
    "en": "Import pandas as pd."
   },
   "data": "import ? as pd",
   "hint": {
    "ta": "import pandas as pd",
    "en": "import pandas as pd"
   },
   "answer": "import pandas as pd",
   "variants": []
  },
  {
   "concept": "read_csv",
   "story": {
    "ta": "sales.csv file-ஐ pandas வச்சு open பண்ணி df-ல வைங்க.",
    "en": "Open sales.csv with pandas into df."
   },
   "task": {
    "ta": "sales.csv-ஐ read பண்ணி df-ல வைங்க.",
    "en": "Read sales.csv into df."
   },
   "data": "df = ?",
   "hint": {
    "ta": "pd.read_csv(\"sales.csv\")",
    "en": "pd.read_csv(\"sales.csv\")"
   },
   "answer": "df = pd.read_csv(\"sales.csv\")",
   "variants": [
    "df = pd.read_csv('sales.csv')"
   ]
  },
  {
   "concept": "head() / describe()",
   "story": {
    "ta": "Data சரியா வந்துச்சானு முதல் 5 rows பாருங்க.",
    "en": "Check the first 5 rows of the data."
   },
   "task": {
    "ta": "df-ஓட முதல் rows print பண்ணுங்க.",
    "en": "Print the first rows of df."
   },
   "data": "df = sales data",
   "hint": {
    "ta": "print(df.head())",
    "en": "print(df.head())"
   },
   "answer": "print(df.head())",
   "variants": []
  },
  {
   "concept": "groupby Final",
   "story": {
    "ta": "FINAL BOSS: City வாரியா மொத்த sales report! Manager காத்திருக்காரு!",
    "en": "FINAL BOSS: City-wise total sales report! The manager is waiting!"
   },
   "task": {
    "ta": "city வாரியா amount மொத்தம் print பண்ணுங்க.",
    "en": "Print total amount by city."
   },
   "data": "df columns: city, amount",
   "hint": {
    "ta": "df.groupby(\"city\")[\"amount\"].sum()",
    "en": "df.groupby(\"city\")[\"amount\"].sum()"
   },
   "answer": "print(df.groupby(\"city\")[\"amount\"].sum())",
   "variants": [
    "print(df.groupby('city')['amount'].sum())"
   ]
  }
 ]
};
