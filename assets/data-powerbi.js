window.GAME_DATA = {
 "id": "powerbi",
 "title": {
  "ta": "DASHBOARD EMPIRE — Power BI Story Game",
  "en": "DASHBOARD EMPIRE — Power BI Story Game"
 },
 "subtitle": {
  "ta": "DAX type பண்ணி manager report ready பண்ணுங்க! (Practice simulation)",
  "en": "Type DAX and ready the manager report! (Practice simulation)"
 },
 "intro": {
  "ta": "இது practice simulation game — real Power BI software website-க்குள்ள run ஆகாது. ஆனா DAX-ம் dashboard steps-ம் இங்க type பண்ணி கத்துக்கலாம்.",
  "en": "This is a practice simulation — real Power BI cannot run in a website. But you can learn DAX and dashboard steps by typing here."
 },
 "ending": {
  "ta": "Manager report super! நீங்க Power BI Basics Master!",
  "en": "Manager report is super! You are a Power BI Basics Master!"
 },
 "levels": [
  {
   "concept": "SUM measure",
   "story": {
    "ta": "Dashboard Empire company sales குழப்பமா இருக்கு! Manager Priya உங்க கிட்ட report கேக்குறாங்க. முதல்ல Total Sales measure வேணும்.",
    "en": "Dashboard Empire sales are messy! Manager Priya wants a report. First, a Total Sales measure."
   },
   "task": {
    "ta": "Total Sales measure: Sales[Amount] கூட்டுங்க. DAX type பண்ணுங்க.",
    "en": "Total Sales measure: sum Sales[Amount]. Type the DAX."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Total Sales = SUM(Sales[Amount])",
    "en": "Total Sales = SUM(Sales[Amount])"
   },
   "answer": "Total Sales = SUM(Sales[Amount])",
   "variants": []
  },
  {
   "concept": "AVERAGE",
   "story": {
    "ta": "Average sales எவ்வளவுனு manager கேக்குறாங்க.",
    "en": "The manager asks for average sales."
   },
   "task": {
    "ta": "Average Sales measure type பண்ணுங்க.",
    "en": "Type the Average Sales measure."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Average Sales = AVERAGE(Sales[Amount])",
    "en": "Average Sales = AVERAGE(Sales[Amount])"
   },
   "answer": "Average Sales = AVERAGE(Sales[Amount])",
   "variants": []
  },
  {
   "concept": "COUNTROWS",
   "story": {
    "ta": "மொத்தம் எவ்வளவு orders வந்துச்சு? Rows எண்ணுங்க.",
    "en": "How many orders in total? Count the rows."
   },
   "task": {
    "ta": "Total Orders measure: Sales rows எண்ணுங்க.",
    "en": "Total Orders measure: count Sales rows."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Total Orders = COUNTROWS(Sales)",
    "en": "Total Orders = COUNTROWS(Sales)"
   },
   "answer": "Total Orders = COUNTROWS(Sales)",
   "variants": []
  },
  {
   "concept": "DISTINCTCOUNT",
   "story": {
    "ta": "Unique customers எவ்வளவு பேர்? Duplicate வேணாம்.",
    "en": "How many unique customers? No duplicates."
   },
   "task": {
    "ta": "Unique Customers measure type பண்ணுங்க.",
    "en": "Type the Unique Customers measure."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Unique Customers = DISTINCTCOUNT(Sales[CustomerID])",
    "en": "Unique Customers = DISTINCTCOUNT(Sales[CustomerID])"
   },
   "answer": "Unique Customers = DISTINCTCOUNT(Sales[CustomerID])",
   "variants": []
  },
  {
   "concept": "CALCULATE",
   "story": {
    "ta": "Chennai sales மட்டும் தனியா காட்டணும். CALCULATE வேணும்!",
    "en": "Show Chennai sales separately. CALCULATE needed!"
   },
   "task": {
    "ta": "Chennai Sales measure: Total Sales, City Chennai மட்டும்.",
    "en": "Chennai Sales measure: Total Sales, City Chennai only."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "CALCULATE([Total Sales], Sales[City] = \"Chennai\")",
    "en": "CALCULATE([Total Sales], Sales[City] = \"Chennai\")"
   },
   "answer": "Chennai Sales = CALCULATE([Total Sales], Sales[City] = \"Chennai\")",
   "variants": [
    "Chennai Sales = CALCULATE([Total Sales],Sales[City]='Chennai')"
   ]
  },
  {
   "concept": "FILTER",
   "story": {
    "ta": "10000-க்கு மேல பெரிய sales மட்டும் filter பண்ணணும்.",
    "en": "Filter only big sales above 10000."
   },
   "task": {
    "ta": "High Value Sales: Amount > 10000 rows மட்டும் CALCULATE + FILTER.",
    "en": "High Value Sales: CALCULATE + FILTER Amount > 10000."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "CALCULATE([Total Sales], FILTER(Sales, Sales[Amount] > 10000))",
    "en": "CALCULATE([Total Sales], FILTER(Sales, Sales[Amount] > 10000))"
   },
   "answer": "High Value Sales = CALCULATE([Total Sales], FILTER(Sales, Sales[Amount] > 10000))",
   "variants": []
  },
  {
   "concept": "DIVIDE",
   "story": {
    "ta": "Profit % கணக்கு போடணும். Divide பண்ணும் போது error வராம பாக்கணும்.",
    "en": "Calculate Profit %. Avoid divide errors."
   },
   "task": {
    "ta": "Profit % measure: Total Profit / Total Sales, DIVIDE வச்சு.",
    "en": "Profit % measure: Total Profit / Total Sales using DIVIDE."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Profit % = DIVIDE([Total Profit], [Total Sales])",
    "en": "Profit % = DIVIDE([Total Profit], [Total Sales])"
   },
   "answer": "Profit % = DIVIDE([Total Profit], [Total Sales])",
   "variants": [
    "Profit % = DIVIDE([Total Profit],[Total Sales],0)"
   ]
  },
  {
   "concept": "IF",
   "story": {
    "ta": "Sales 100000-க்கு மேலனா 'High', இல்லனா 'Low' label வேணும்.",
    "en": "Label 'High' if sales above 100000, else 'Low'."
   },
   "task": {
    "ta": "Status measure: Total Sales > 100000 னா High, இல்லனா Low.",
    "en": "Status measure: High if Total Sales > 100000, else Low."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "IF([Total Sales] > 100000, \"High\", \"Low\")",
    "en": "IF([Total Sales] > 100000, \"High\", \"Low\")"
   },
   "answer": "Status = IF([Total Sales] > 100000, \"High\", \"Low\")",
   "variants": [
    "Status = IF([Total Sales]>100000,'High','Low')"
   ]
  },
  {
   "concept": "RELATED",
   "story": {
    "ta": "Sales table-ல customer city இல்ல. Customers table-ல இருந்து கொண்டு வாங்க.",
    "en": "Customer city is not in Sales. Bring it from Customers."
   },
   "task": {
    "ta": "Customer City column: Customers[City] RELATED வச்சு கொண்டு வாங்க.",
    "en": "Customer City column: bring Customers[City] with RELATED."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Customer City = RELATED(Customers[City])",
    "en": "Customer City = RELATED(Customers[City])"
   },
   "answer": "Customer City = RELATED(Customers[City])",
   "variants": []
  },
  {
   "concept": "TOTALYTD",
   "story": {
    "ta": "இந்த வருஷம் ஆரம்பத்துல இருந்து இன்னைக்கு வரை sales — YTD!",
    "en": "Sales from year start till today — YTD!"
   },
   "task": {
    "ta": "YTD Sales measure: Total Sales, Dates[Date] வச்சு.",
    "en": "YTD Sales measure: Total Sales with Dates[Date]."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "YTD Sales = TOTALYTD([Total Sales], Dates[Date])",
    "en": "YTD Sales = TOTALYTD([Total Sales], Dates[Date])"
   },
   "answer": "YTD Sales = TOTALYTD([Total Sales], Dates[Date])",
   "variants": []
  },
  {
   "concept": "Slicer",
   "story": {
    "ta": "Manager city தேர்ந்தெடுத்து பாக்க ஒரு slicer வேணும். Step type பண்ணுங்க.",
    "en": "Manager needs a slicer to pick a city. Type the step."
   },
   "task": {
    "ta": "City தேர்ந்தெடுக்க slicer சேர்க்குற step type பண்ணுங்க: Add City slicer",
    "en": "Type the step to add a City slicer: Add City slicer"
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Add City slicer",
    "en": "Answer: Add City slicer"
   },
   "answer": "Add City slicer",
   "variants": [
    "Insert City slicer",
    "Add a City slicer",
    "City slicer"
   ]
  },
  {
   "concept": "Chart choice",
   "story": {
    "ta": "City வாரியா sales compare பண்ண எந்த chart best? பேர் type பண்ணுங்க.",
    "en": "Which chart is best to compare sales by city? Type its name."
   },
   "task": {
    "ta": "City வாரியா sales compare பண்ண best chart பேர் type பண்ணுங்க.",
    "en": "Type the best chart to compare sales by city."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Bar chart — compare பண்ண best.",
    "en": "Bar chart — best for comparing."
   },
   "answer": "Bar chart",
   "variants": [
    "Column chart",
    "Bar Chart"
   ]
  },
  {
   "concept": "Remove duplicates",
   "story": {
    "ta": "Data-ல duplicate rows இருக்கு. Power Query-ல சுத்தம் பண்ணுங்க.",
    "en": "Duplicate rows in data. Clean them in Power Query."
   },
   "task": {
    "ta": "Power Query-ல duplicate rows நீக்குற step type பண்ணுங்க.",
    "en": "Type the Power Query step to remove duplicate rows."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Remove Duplicates",
    "en": "Answer: Remove Duplicates"
   },
   "answer": "Remove Duplicates",
   "variants": [
    "Remove duplicates"
   ]
  },
  {
   "concept": "Rename column",
   "story": {
    "ta": "Amount column பேர் புரியல. 'Sales Amount' னு மாத்தணும்.",
    "en": "Amount column name is unclear. Rename to 'Sales Amount'."
   },
   "task": {
    "ta": "Amount-ஐ Sales Amount ஆ rename பண்ற step type பண்ணுங்க.",
    "en": "Type the step to rename Amount to Sales Amount."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Rename Amount to Sales Amount",
    "en": "Answer: Rename Amount to Sales Amount"
   },
   "answer": "Rename Amount to Sales Amount",
   "variants": [
    "Rename column Amount to Sales Amount"
   ]
  },
  {
   "concept": "Split column",
   "story": {
    "ta": "Name column-ல first name, last name ஒண்ணா இருக்கு. பிரிக்கணும்.",
    "en": "First and last name are together. Split them."
   },
   "task": {
    "ta": "Name-ஐ space வச்சு split பண்ற step type பண்ணுங்க.",
    "en": "Type the step to split Name by space."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Split Column by Delimiter",
    "en": "Answer: Split Column by Delimiter"
   },
   "answer": "Split Column by Delimiter",
   "variants": [
    "Split column by delimiter",
    "Split Name by space"
   ]
  },
  {
   "concept": "Relationship",
   "story": {
    "ta": "Sales-ம் Customers-ம் இணைக்க relationship வேணும். எந்த column எதோட?",
    "en": "Connect Sales and Customers. Which column to which?"
   },
   "task": {
    "ta": "Relationship type பண்ணுங்க: Sales[CustomerID] -> Customers[CustomerID]",
    "en": "Type the relationship: Sales[CustomerID] -> Customers[CustomerID]"
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Sales[CustomerID] -> Customers[CustomerID]",
    "en": "Sales[CustomerID] -> Customers[CustomerID]"
   },
   "answer": "Sales[CustomerID] -> Customers[CustomerID]",
   "variants": [
    "Sales[CustomerID] to Customers[CustomerID]"
   ]
  },
  {
   "concept": "Star schema",
   "story": {
    "ta": "Tables எல்லாம் ஒழுங்கா அடுக்குற model பேர் என்ன? நடுவுல fact, சுத்தி dimensions.",
    "en": "What model has fact in centre, dimensions around?"
   },
   "task": {
    "ta": "Fact நடுவுல, dimensions சுத்தி — model பேர் type பண்ணுங்க.",
    "en": "Fact centre, dimensions around — type the model name."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Star schema",
    "en": "Answer: Star schema"
   },
   "answer": "Star schema",
   "variants": [
    "Star Schema"
   ]
  },
  {
   "concept": "Drillthrough",
   "story": {
    "ta": "Manager ஒரு city click பண்ணா அதோட detail page திறக்கணும்.",
    "en": "Clicking a city should open its detail page."
   },
   "task": {
    "ta": "City click பண்ணா detail page திறக்க — feature பேர் type பண்ணுங்க.",
    "en": "Click city, detail page opens — type the feature name."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Drillthrough",
    "en": "Answer: Drillthrough"
   },
   "answer": "Drillthrough",
   "variants": [
    "Drillthrough page",
    "Create drillthrough page"
   ]
  },
  {
   "concept": "Publish",
   "story": {
    "ta": "Report ready! Team எல்லாரும் பாக்க publish பண்ணணும்.",
    "en": "Report ready! Publish it for the team."
   },
   "task": {
    "ta": "Report-ஐ team பாக்க publish பண்ற step type பண்ணுங்க.",
    "en": "Type the step to publish the report for the team."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "Answer: Publish to Power BI Service",
    "en": "Answer: Publish to Power BI Service"
   },
   "answer": "Publish to Power BI Service",
   "variants": [
    "Publish report",
    "Publish to service"
   ]
  },
  {
   "concept": "DAX Final Boss",
   "story": {
    "ta": "FINAL BOSS: Chennai-ஓட YTD sales measure! Manager meeting ஆரம்பிக்க போகுது!",
    "en": "FINAL BOSS: Chennai YTD sales measure! The meeting is starting!"
   },
   "task": {
    "ta": "Chennai YTD measure: TOTALYTD + Chennai filter CALCULATE-ல.",
    "en": "Chennai YTD measure: TOTALYTD + Chennai filter in CALCULATE."
   },
   "data": "Tables: Sales(Amount, City, CustomerID, Profit), Customers(CustomerID, City), Dates(Date)\nMeasures: [Total Sales], [Total Profit] ready",
   "hint": {
    "ta": "CALCULATE(TOTALYTD([Total Sales], Dates[Date]), Sales[City] = \"Chennai\")",
    "en": "CALCULATE(TOTALYTD([Total Sales], Dates[Date]), Sales[City] = \"Chennai\")"
   },
   "answer": "Chennai YTD = CALCULATE(TOTALYTD([Total Sales], Dates[Date]), Sales[City] = \"Chennai\")",
   "variants": [
    "Chennai YTD = CALCULATE(TOTALYTD([Total Sales],Dates[Date]),Sales[City]='Chennai')"
   ]
  }
 ]
};
