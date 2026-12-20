    function foodTypeWaffleChart() 
    {

        // Name for the visualization to appear in the menu bar.
        this.name = 'Type of Foods Eaten Waffle Chart';

        // Each visualization must have a unique ID with no special
        // characters.
        this.id = 'mariorinaldiwaffle-chart-foodeaten';

        // Property to represent whether data has been loaded.
        var fooddatavalues;
        var listofdays;
        this.loaded = false;
        this.waffle = [];
        this.dayFilter = "All";

        /* Preload the data. This function is called automatically by the
        gallery when a visualization is added.*/
        this.preload = function() 
        {
            var selfev = this;
            this.data = loadTable(
                './data/waffle/finalData.csv', 'csv', 'header',
                // Callback function to set the value
                // this.loaded to true.
                function(table) 
                {
                    selfev.loaded = true;
                });
        };

        this.setup = function() 
        {
            var self = this;
            listofdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday",
                "Saturday", "Sunday"];

            fooddatavalues = ["Take-away", "Cooked from fresh", "Ready meal", "Ate out",
                "Skipped meal", "Left overs"];

            // Create waffle charts for each day
            for (var a = 0; a < listofdays.length; a++) 
            {
                if (a < 4) 
                {
                    var waff = new Waffle(22 + (a * 221), 45, 206, 206, 10, 10, this.data, listofdays[a], fooddatavalues);
                    this.waffle.push(waff);
                } else 
                {
                    var waff = new Waffle(122 + ((a - 4) * 221), 285, 206, 206, 10, 10, this.data, listofdays[a], fooddatavalues);
                    this.waffle.push(waff);
                }
            }

            // Creating a dropdown menu for day filtering
            dayFilterDropdown = createSelect();
            dayFilterDropdown.id('day-filter-dropdown');
            dayFilterDropdown.parent('controls'); 
            dayFilterDropdown.option("All"); 
            for (var b = 0; b < listofdays.length; b++) 
            {
                dayFilterDropdown.option(listofdays[b]);
            }

            // Seting the change of event for the dropdown
            dayFilterDropdown.changed(function() 
            {
                self.filterDataByDay(dayFilterDropdown.value());
            });
        };

        // check the filters data with the selected data 
        this.filterDataByDay = function(selectedDay) 
        {
            this.dayFilter = selectedDay;
        };

        // Remove the dropdown menu
        this.destroy = function() 
        {
            dayFilterDropdown.remove();
        };

        // Draw legend for the waffle chart
        this.drawLegend = function() 
        {
            var mariolegY = 315; 
            var mariolegX = 820;  
            var mariolegTextSize = 13;
            var mariolegSize = 16;
            var mariolegSpacing = 24; 

            var colors = ["yellow", "orange", "blue", "purple", "grey", "red"];
            var categories = ['Take-away', 'Cooked from fresh', 'Ready meal', 'Ate out', 'Skipped meal', 'Left overs'];
            textSize(mariolegTextSize);
            for (var i = 0; i < categories.length; i++) 
            {
              fill(colors[i]);
              rect(mariolegX, mariolegY + i * mariolegSpacing, mariolegSize, mariolegSize); 
              fill(0); 
              text(categories[i], mariolegX + mariolegSize * 1.5, mariolegY + i * mariolegSpacing + mariolegTextSize); 
            }
        };

        // Draw the waffle chart itself 
        this.draw = function() 
        {
            if (!this.loaded) 
            {
                console.log('The data is not loaded yet ');
                return;
            }
            background(251);
            for (var x = 0; x < this.waffle.length; x++) 
            {
                var waffchart = this.waffle[x];
                if (this.dayFilter == "All" || waffchart.day == this.dayFilter) 
                {
                    waffchart.draw();
                }
            }
            for (var x = 0; x < this.waffle.length; x++) 
            {
                var waffchart = this.waffle[x];
                if (this.dayFilter == "All" || waffchart.day == this.dayFilter) 
                {
                    waffchart.checkMouse(mouseX, mouseY);
                }
            }
            // callingt the Draw legend function for the waffle chart
            this.drawLegend(); 
        };
    }
