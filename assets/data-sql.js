window.GAME_DATA = {
 "id": "sql",
 "title": {
  "ta": "VAULT ZERO — SQL Story Game",
  "en": "VAULT ZERO — SQL Story Game"
 },
 "subtitle": {
  "ta": "Query type பண்ணி hacker ZERO-வை பிடிங்க!",
  "en": "Type queries and catch hacker ZERO!"
 },
 "intro": {
  "ta": "Gold vault hack ஆயிடுச்சு. நீங்க Detective Anbu. ஒவ்வொரு level-லயும் SQL query type பண்ணி clue கண்டுபிடிங்க.",
  "en": "The gold vault is hacked. You are Detective Anbu. Type an SQL query in each level to find clues."
 },
 "ending": {
  "ta": "ZERO பிடிபட்டான்! Vault safe! நீங்க SQL Basics Master!",
  "en": "ZERO is caught! The vault is safe! You are an SQL Basics Master!"
 },
 "levels": [
  {
   "concept": "SELECT *",
   "story": {
    "ta": "Query City gold vault hack ஆயிடுச்சு! Detective Anbu நீங்க தான். முதல்ல suspects table முழுசா பாக்கணும்.",
    "en": "Query City's gold vault is hacked! You are Detective Anbu. First, see the full suspects table."
   },
   "task": {
    "ta": "suspects table-ல இருக்க எல்லா data-வும் எடுங்க.",
    "en": "Get all data from the suspects table."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "SELECT * FROM table_name; — * னா எல்லா column-ம்.",
    "en": "SELECT * FROM table_name; — * means all columns."
   },
   "answer": "SELECT * FROM suspects;",
   "variants": []
  },
  {
   "concept": "SELECT columns",
   "story": {
    "ta": "Table பெருசா இருக்கு. பேரும் city-யும் மட்டும் போதும், மத்தது வேணாம்.",
    "en": "The table is big. Only name and city are enough."
   },
   "task": {
    "ta": "name, city column மட்டும் எடுங்க.",
    "en": "Get only the name and city columns."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "SELECT name, city FROM ...",
    "en": "SELECT name, city FROM ..."
   },
   "answer": "SELECT name, city FROM suspects;",
   "variants": []
  },
  {
   "concept": "WHERE",
   "story": {
    "ta": "ஒரு clue: திருடன் Dindigul-ல இருக்கான்! அந்த city ஆளுங்களை மட்டும் filter பண்ணுங்க.",
    "en": "A clue: the thief is in Dindigul! Filter only that city."
   },
   "task": {
    "ta": "city = 'Dindigul' இருக்கவங்களை மட்டும் எடுங்க.",
    "en": "Get only people where city is 'Dindigul'."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE city = '...' — text-க்கு single quotes.",
    "en": "WHERE city = '...' — single quotes for text."
   },
   "answer": "SELECT * FROM suspects WHERE city = 'Dindigul';",
   "variants": []
  },
  {
   "concept": "WHERE >",
   "story": {
    "ta": "CCTV சொல்லுது: திருடன் வயசு 30-க்கு மேல. அவங்களை மட்டும் காட்டுங்க.",
    "en": "CCTV says: the thief is above 30. Show only them."
   },
   "task": {
    "ta": "age 30-க்கு மேல இருக்கவங்களை எடுங்க.",
    "en": "Get people with age greater than 30."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE age > 30",
    "en": "WHERE age > 30"
   },
   "answer": "SELECT * FROM suspects WHERE age > 30;",
   "variants": []
  },
  {
   "concept": "AND / OR",
   "story": {
    "ta": "இன்னொரு clue: Madurai, அப்புறம் vault key வச்சிருக்கான். ரெண்டு condition-ம் வேணும்!",
    "en": "Another clue: Madurai, and he has a vault key. Both conditions!"
   },
   "task": {
    "ta": "city Madurai AND has_key = 1 இருக்கவங்களை எடுங்க.",
    "en": "Get people in Madurai AND has_key = 1."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "ரெண்டு condition நடுவுல AND போடுங்க.",
    "en": "Put AND between the two conditions."
   },
   "answer": "SELECT * FROM suspects WHERE city = 'Madurai' AND has_key = 1;",
   "variants": []
  },
  {
   "concept": "ORDER BY",
   "story": {
    "ta": "Suspects-ஐ வயசு பெருசுல இருந்து சின்னதுக்கு sort பண்ணுங்க.",
    "en": "Sort suspects from oldest to youngest."
   },
   "task": {
    "ta": "age DESC order-ல sort பண்ணி எல்லாரையும் எடுங்க.",
    "en": "Get everyone sorted by age DESC."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "ORDER BY age DESC — DESC னா பெருசுல இருந்து சின்னது.",
    "en": "ORDER BY age DESC — big to small."
   },
   "answer": "SELECT * FROM suspects ORDER BY age DESC;",
   "variants": []
  },
  {
   "concept": "LIMIT",
   "story": {
    "ta": "Time கம்மி! வயசுல பெரிய முதல் 3 பேர் மட்டும் போதும்.",
    "en": "Time is short! Only the oldest 3 people."
   },
   "task": {
    "ta": "age DESC-ல முதல் 3 பேர் மட்டும் எடுங்க.",
    "en": "Get only the first 3 by age DESC."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "கடைசியில LIMIT 3 சேருங்க.",
    "en": "Add LIMIT 3 at the end."
   },
   "answer": "SELECT * FROM suspects ORDER BY age DESC LIMIT 3;",
   "variants": []
  },
  {
   "concept": "DISTINCT",
   "story": {
    "ta": "எந்தெந்த city-ல இருந்து suspects வந்திருக்காங்க? Duplicate city வேணாம்.",
    "en": "Which cities are the suspects from? No duplicate cities."
   },
   "task": {
    "ta": "Duplicate இல்லாம city list எடுங்க.",
    "en": "Get the city list without duplicates."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "SELECT DISTINCT city ...",
    "en": "SELECT DISTINCT city ..."
   },
   "answer": "SELECT DISTINCT city FROM suspects;",
   "variants": []
  },
  {
   "concept": "LIKE",
   "story": {
    "ta": "ஒரு பேர் 'K'-ல ஆரம்பிக்குதுனு witness சொன்னாரு. அவங்களை தேடுங்க.",
    "en": "A witness said a name starts with 'K'. Find them."
   },
   "task": {
    "ta": "name 'K'-ல ஆரம்பிக்குறவங்களை எடுங்க.",
    "en": "Get people whose name starts with 'K'."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE name LIKE 'K%' — % னா அப்புறம் எதுவும்.",
    "en": "WHERE name LIKE 'K%' — % means anything after."
   },
   "answer": "SELECT * FROM suspects WHERE name LIKE 'K%';",
   "variants": []
  },
  {
   "concept": "BETWEEN / IN",
   "story": {
    "ta": "திருடன் வயசு 25-க்கும் 35-க்கும் நடுவுல. அந்த range-ல இருக்கவங்களை காட்டுங்க.",
    "en": "The thief is between 25 and 35. Show that range."
   },
   "task": {
    "ta": "age 25-க்கும் 35-க்கும் நடுவுல இருக்கவங்களை எடுங்க.",
    "en": "Get people with age between 25 and 35."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE age BETWEEN 25 AND 35",
    "en": "WHERE age BETWEEN 25 AND 35"
   },
   "answer": "SELECT * FROM suspects WHERE age BETWEEN 25 AND 35;",
   "variants": [
    "SELECT * FROM suspects WHERE age >= 25 AND age <= 35;"
   ]
  },
  {
   "concept": "COUNT",
   "story": {
    "ta": "மொத்தம் எவ்வளவு suspects இருக்காங்கனு எண்ணுங்க.",
    "en": "Count how many suspects there are in total."
   },
   "task": {
    "ta": "மொத்த suspects எவ்வளவுனு count பண்ணுங்க.",
    "en": "Count the total suspects."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "SELECT COUNT(*) FROM ...",
    "en": "SELECT COUNT(*) FROM ..."
   },
   "answer": "SELECT COUNT(*) FROM suspects;",
   "variants": []
  },
  {
   "concept": "SUM / AVG",
   "story": {
    "ta": "Vault-ல இருந்து மொத்தம் எவ்வளவு amount திருடு போச்சுனு கூட்டுங்க.",
    "en": "Add up the total amount stolen from the vault."
   },
   "task": {
    "ta": "thefts table-ல amount மொத்தம் கூட்டுங்க.",
    "en": "Add up amount in the thefts table."
   },
   "data": "thefts(id, amount)\n1 50000 | 2 75000 | 3 25000",
   "hint": {
    "ta": "SELECT SUM(amount) FROM thefts;",
    "en": "SELECT SUM(amount) FROM thefts;"
   },
   "answer": "SELECT SUM(amount) FROM thefts;",
   "variants": []
  },
  {
   "concept": "GROUP BY",
   "story": {
    "ta": "ஒவ்வொரு city-லயும் எவ்வளவு suspects? City வாரியா report வேணும்.",
    "en": "How many suspects in each city? A city-wise report."
   },
   "task": {
    "ta": "ஒவ்வொரு city-க்கும் suspects count எடுங்க.",
    "en": "Get suspect count for each city."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "SELECT city, COUNT(*) ... GROUP BY city",
    "en": "SELECT city, COUNT(*) ... GROUP BY city"
   },
   "answer": "SELECT city, COUNT(*) FROM suspects GROUP BY city;",
   "variants": []
  },
  {
   "concept": "HAVING",
   "story": {
    "ta": "2-க்கு மேல suspects இருக்குற city மட்டும் காட்டுங்க. சின்ன city எல்லாம் விட்டுடுங்க.",
    "en": "Show only cities with more than 2 suspects."
   },
   "task": {
    "ta": "2-க்கு மேல suspects இருக்குற city மட்டும், count-ஓட எடுங்க.",
    "en": "Get cities with more than 2 suspects, with count."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "GROUP BY-க்கு அப்புறம் HAVING COUNT(*) > 2",
    "en": "After GROUP BY: HAVING COUNT(*) > 2"
   },
   "answer": "SELECT city, COUNT(*) FROM suspects GROUP BY city HAVING COUNT(*) > 2;",
   "variants": []
  },
  {
   "concept": "JOIN",
   "story": {
    "ta": "Entry log-ஐ suspects-ஓட இணைச்சா, யாரு எப்போ உள்ள வந்தாங்கனு தெரியும்!",
    "en": "Join the entry log with suspects to see who entered when!"
   },
   "task": {
    "ta": "suspects.name-ம் entry_logs.entry_time-ம் JOIN பண்ணி எடுங்க. suspects.id = entry_logs.suspect_id",
    "en": "Get suspects.name and entry_logs.entry_time with a JOIN on suspects.id = entry_logs.suspect_id."
   },
   "data": "suspects(id,name) | entry_logs(id,suspect_id,entry_time)",
   "hint": {
    "ta": "FROM suspects JOIN entry_logs ON suspects.id = entry_logs.suspect_id",
    "en": "FROM suspects JOIN entry_logs ON suspects.id = entry_logs.suspect_id"
   },
   "answer": "SELECT suspects.name, entry_logs.entry_time FROM suspects JOIN entry_logs ON suspects.id = entry_logs.suspect_id;",
   "variants": [
    "SELECT s.name, e.entry_time FROM suspects s JOIN entry_logs e ON s.id = e.suspect_id;"
   ]
  },
  {
   "concept": "LEFT JOIN",
   "story": {
    "ta": "Log இல்லாதவங்களும் வேணும் — அவங்க தான் சந்தேகம்! LEFT JOIN use பண்ணுங்க.",
    "en": "We also need people with no log — they are suspicious! Use LEFT JOIN."
   },
   "task": {
    "ta": "எல்லா suspects-ம், log இருந்தா entry_time-ம் — LEFT JOIN பண்ணுங்க.",
    "en": "All suspects, with entry_time if a log exists — LEFT JOIN."
   },
   "data": "suspects(id,name) | entry_logs(id,suspect_id,entry_time)",
   "hint": {
    "ta": "JOIN-க்கு பதிலா LEFT JOIN",
    "en": "LEFT JOIN instead of JOIN"
   },
   "answer": "SELECT suspects.name, entry_logs.entry_time FROM suspects LEFT JOIN entry_logs ON suspects.id = entry_logs.suspect_id;",
   "variants": [
    "SELECT s.name, e.entry_time FROM suspects s LEFT JOIN entry_logs e ON s.id = e.suspect_id;"
   ]
  },
  {
   "concept": "Subquery",
   "story": {
    "ta": "Average வயசுக்கு மேல இருக்கவங்க யாரு? Query-க்குள்ள இன்னொரு query!",
    "en": "Who is above the average age? A query inside a query!"
   },
   "task": {
    "ta": "Average age-க்கு மேல இருக்கவங்களை subquery வச்சு எடுங்க.",
    "en": "Get people above average age using a subquery."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE age > (SELECT AVG(age) FROM suspects)",
    "en": "WHERE age > (SELECT AVG(age) FROM suspects)"
   },
   "answer": "SELECT * FROM suspects WHERE age > (SELECT AVG(age) FROM suspects);",
   "variants": []
  },
  {
   "concept": "INSERT",
   "story": {
    "ta": "புது suspect Ravi கிடைச்சிட்டான். அவனை table-ல சேருங்க.",
    "en": "A new suspect Ravi is found. Add him to the table."
   },
   "task": {
    "ta": "Ravi, Salem, 28 — இந்த suspect-ஐ insert பண்ணுங்க.",
    "en": "Insert this suspect: Ravi, Salem, 28."
   },
   "data": "suspects(name, city, age)",
   "hint": {
    "ta": "INSERT INTO suspects (name, city, age) VALUES ('Ravi', 'Salem', 28);",
    "en": "INSERT INTO suspects (name, city, age) VALUES ('Ravi', 'Salem', 28);"
   },
   "answer": "INSERT INTO suspects (name, city, age) VALUES ('Ravi', 'Salem', 28);",
   "variants": []
  },
  {
   "concept": "UPDATE / DELETE",
   "story": {
    "ta": "Ravi city மாறிட்டான், பழைய record ஒண்ணு delete பண்ணணும். ரெண்டு வேலையும் பண்ணுங்க!",
    "en": "Ravi changed city, and one old record must go. Do both jobs!"
   },
   "task": {
    "ta": "id 4 city-ஐ 'Trichy' ஆக்குங்க, அப்புறம் id 9-ஐ delete பண்ணுங்க. ரெண்டு query-யும் ; வச்சு பிரிங்க.",
    "en": "Set id 4 city to 'Trichy', then delete id 9. Separate both queries with ;"
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "UPDATE suspects SET city = 'Trichy' WHERE id = 4; DELETE FROM suspects WHERE id = 9;",
    "en": "UPDATE suspects SET city = 'Trichy' WHERE id = 4; DELETE FROM suspects WHERE id = 9;"
   },
   "answer": "UPDATE suspects SET city = 'Trichy' WHERE id = 4; DELETE FROM suspects WHERE id = 9;",
   "variants": [
    "DELETE FROM suspects WHERE id = 9; UPDATE suspects SET city = 'Trichy' WHERE id = 4;"
   ]
  },
  {
   "concept": "Final Boss",
   "story": {
    "ta": "FINAL BOSS: Key வச்சிருக்கவங்க அதிகம் இருக்குற city எது? அங்க தான் ZERO இருக்கான்!",
    "en": "FINAL BOSS: Which city has the most key-holders? ZERO is there!"
   },
   "task": {
    "ta": "has_key = 1 இருக்கவங்க அதிகம் உள்ள city ஒண்ணு மட்டும், count-ஓட எடுங்க.",
    "en": "Get the one city with the most has_key = 1 people, with count."
   },
   "data": "suspects(id, name, city, age, has_key)\n1 Karthik Dindigul 34 1 | 2 Meena Madurai 28 0 | 3 Ravi Salem 41 1",
   "hint": {
    "ta": "WHERE + GROUP BY + ORDER BY count DESC + LIMIT 1 சேருங்க.",
    "en": "Combine WHERE + GROUP BY + ORDER BY count DESC + LIMIT 1."
   },
   "answer": "SELECT city, COUNT(*) AS total FROM suspects WHERE has_key = 1 GROUP BY city ORDER BY total DESC LIMIT 1;",
   "variants": [
    "SELECT city, COUNT(*) FROM suspects WHERE has_key = 1 GROUP BY city ORDER BY COUNT(*) DESC LIMIT 1;"
   ]
  }
 ]
};
