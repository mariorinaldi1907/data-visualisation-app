    function Waffle(x, y, width, height, boxes_across, boxes_down, table, columnHeading, possibleValues) 
    {
        // Initializing all variables
        var WafX = x;
        var Wafy = y;
        var wafHeight = height;
        var wafWidth = width;
        var WafBoxesdownit = boxes_down;
        var WafBoxesacrossit = boxes_across;

        // Get columns data from table
        var wafColumns = table.getColumn(columnHeading);
        var wafPossibleVal = possibleValues;

        // Defining all the respective colors for each category 
        var WafColours = ["yellow", "orange", "blue", "purple", "grey", "red"];

        // Initialising all the arrays for categories and boxes
        var wafCategories = [];
        var wafBoxes = [];

            // Storing all the column headings accurately 
        this.day = columnHeading;

        //  Help to find the category index respectively 
        function categoryLocation(categoryName) {
            for (var a = 0; a < wafCategories.length; a++) 
            {
                if (categoryName == wafCategories[a].name) 
                {
                    return a;
                }
            }
            return -1;
        }

        // Function to help add boxes in the waffle 
        function addBoxes() {
            var currentCategory = 0;
            var currentCategoryBox = 0;

            var wafboxWidth = width / boxes_across;
            var wafboxHeight = height / WafBoxesdownit;
            for (var i = 0; i < WafBoxesdownit; i++) 
            {
                wafBoxes.push([]);
                for (var j = 0; j < WafBoxesacrossit; j++) 
                {
                    if (currentCategoryBox == wafCategories[currentCategory].boxes) 
                    {
                        currentCategoryBox = 0;
                        currentCategory++;
                    }
                    wafBoxes[i].push(new Box(x + (j * wafboxWidth), y + (i * wafboxHeight), wafboxWidth, wafboxHeight, wafCategories[currentCategory]));
                    currentCategoryBox++;
                }
            }
        }

        // Function to add categories for each waffle 
        function addCategories() 
        {
            // Add categories
            for (var b = 0; b < possibleValues.length; b++) 
            {
                wafCategories.push({
                    "name": possibleValues[b],
                    "count": 0,
                    "colour": WafColours[b % WafColours.length]
                })
            }

            // Counting the various occurrences of each category
            for (var s = 0; s < wafColumns.length; s++) 
            {
                var catLocation = categoryLocation(wafColumns[s]);

                if (catLocation != -1) 
                {
                    wafCategories[catLocation].count++;
                }
            }

            // Calculating the number of boxes per category
            for (var b = 0; b < wafCategories.length; b++) 
            {
                wafCategories[b].boxes = round((wafCategories[b].count / wafColumns.length) * (WafBoxesdownit * boxes_across));
            }
        }

        // Calling all functions to add the respective boxes and categories 
        addCategories();
        addBoxes();

        // draw the waffle diagram itself 
        this.draw = function () 
        {
            fill(0);
            strokeWeight(1.1);
            stroke("black");
            textSize(20);
            textAlign(LEFT, BOTTOM);
            text(columnHeading, x, y);

            // Draw waffle chart 
            for (var i = 0; i < wafBoxes.length; i++) 
            {
                for (var j = 0; j < wafBoxes[i].length; j++) 
                {
                    if (wafBoxes[i][j].category != undefined) 
                    {
                        wafBoxes[i][j].draw();
                    }
                }
            }
        }

        // check mouse position accurately 
        this.checkMouse = function (mouseX, mouseY) 
        {
            for (var c = 0; c < wafBoxes.length; c++) 
            {
                for (var d = 0; d < wafBoxes[c].length; d++) 
                {
                    if (wafBoxes[c][d].category != undefined) 
                    {
                        var mouseOver = wafBoxes[c][d].mouseOver(mouseX, mouseY);
                        if (mouseOver != false) 
                        {
                            push();
                            fill(0);
                            textSize(21);
                            var tWidth = textWidth(mouseOver);
                            textAlign(LEFT, TOP);
                            rect(mouseX, mouseY, tWidth + 22, 39);
                            fill(250);
                            text(mouseOver, mouseX + 11, mouseY + 11);
                            break;
                        }
                    }
                }
            }
        }
    }
