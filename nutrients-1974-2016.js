    function nutrientsLineGraphSeries() 
    {

      // Name of the visualization for the menu bar.
      this.name = 'Nutrients Information from 1974-2016';

      // Unique ID for the visualization.
      this.id = 'mariorinaldi-nutrients-linegraphseries';

      // Title displayed above the plot.
      this.title = 'Nutrients Information';

      // Axis labels.
      this.xAxisLabel = 'Years: 1974-2016';
      this.yAxisLabel = 'Percentage: %';


      // Array to store colors for each data point.
      this.colors = ["green","blue","orange","black","purple","red","brown","grey","magenta"];

      // Margin size for the layout.
      var marginsinSize = 32;

      // Layout object to store plot layout parameters and methods.
      this.layout = 
      {
        marginSize: marginsinSize,

        // Margin positions. Left and bottom have double margin size due to axis and tick labels.
        leftMargin: marginsinSize * 2.1,
        rightMargin: width - marginsinSize,
        topMargin: marginsinSize,
        bottomMargin: height - marginsinSize * 2.1,
        pad: 5.1,

        plotWidth: function() 
        {
          return this.rightMargin - this.leftMargin;
        },

        plotHeight: function() 
        {
          return this.bottomMargin - this.topMargin;
        },

        grid: true,

        // Number of axis tick labels to draw.
        numXTickLabels: 10,
        numYTickLabels: 8,
      };

      // Property to represent whether data has been loaded.
      this.loaded = false;

      // Preload data.
      this.preload = function() 
      {
        var self = this;
        this.data = loadTable(
          './data/food/nutrients74-16.csv', 'csv', 'header',
          // Callback function to set loaded to true.
          function(table) 
          {
            self.loaded = true;
          }
        );
      };

      // Setup function for initialization.
      this.setup = function() 
      {
        // Font defaults.
        textSize(15.5);

        // Set min and max years: assumes data is sorted by date.
        this.startYear = Number(this.data.columns[1]);
        this.endYear = Number(this.data.columns[this.data.columns.length - 1]);

        // Generate random colors for each data point.
        for (var i = 0; i < this.data.getRowCount(); i++) 
        {
          this.colors.push(color(random(0, 255), random(0, 255), random(0, 255)));
        }

        // Set min and max percentage.
        // Dynamic calculation based on data source.
        this.minPercentage = 60;
        this.maxPercentage = 420;

        // Create sliders to control start and end years.
        this.startSlider = createSlider(this.startYear, this.endYear - 1, this.startYear, 1);
        this.startSlider.position(402, 12);

        this.endSlider = createSlider(this.startYear + 1, this.endYear, this.endYear, 1);
        this.endSlider.position(606, 12);
      };

      // Function to remove sliders when the visualization is destroyed.
      this.destroy = function() 
      {
        this.startSlider.remove();
        this.endSlider.remove();
      };

      // Draw function for rendering the plot.
      this.draw = function() 
      {
        if (!this.loaded) 
        {
          console.log('Data is not being loaded yet');
          return;
        }

        // Draw the title above the plot.
        this.drawTitle();

        // Draw y-axis labels.
        drawYAxisTickLabels(this.minPercentage, this.maxPercentage, this.layout, this.mapNutrientsToHeight.bind(this), 0);

        // Drawing x and y axis.
        drawAxis(this.layout);

        // Drawing x and y axis labels.
        drawAxisLabels(this.xAxisLabel, this.yAxisLabel, this.layout);

        // Plotting pay gaps between startYear and endYear.
        var numYears = this.endSlider.value() - this.startSlider.value();

        // Loop over all rows and draw lines connecting previous and current values.
        for (var a = 0; a < this.data.getRowCount(); a++) 
        {
          var row = this.data.getRow(a);
          var previous = null;
          var title = row.getString(0);

          stroke(this.colors[a]);
          strokeWeight(1.5);
          for (var c = 1; c < numYears; c++) 
          {
            var current = 
            {
              'year': this.startYear + c - 1,
              'percentage': row.getNum(c)
            };

            if (previous != null) 
            {
              // Draw line segment connecting previous year to current year pay gap.
              stroke(this.colors[a]);
              line(
                this.mapYearToWidth(previous.year),
                this.mapNutrientsToHeight(previous.percentage),
                this.mapYearToWidth(current.year),
                this.mapNutrientsToHeight(current.percentage)
              );

              // Draw x-axis tick label for the start of the previous year.
              var xLabelSkip = ceil(numYears / this.layout.numXTickLabels);
              if (a % xLabelSkip == 0) {
                var latestTSize = textSize();
                textSize(9);
                drawXAxisTickLabel(previous.year, this.layout, this.mapYearToWidth.bind(this));
              }
            } 
            else 
            {
              // Display legend for the first data point.
              noStroke();
              this.createLegend(title, a, this.colors[a]);
              fill(this.colors[a]);
              text(title, 100, this.mapNutrientsToHeight(current.percentage));
            }

            // Set current year to previous year for the next iteration.
            previous = current;

            // Prevent sliders from overlapping.
            if (this.startSlider.value() >= this.endSlider.value()) 
            {
              this.startSlider.value(this.endSlider.value() - 1);
            }
            this.startYear = this.startSlider.value();
            this.endYear = this.endSlider.value();
          }
        }
        // Draw the year beside the mouse cursor.
        this.drawYearBesideMouse();
      };

      // Function to create a legend for each data point.
      this.createLegend = function(label, i, color) 
      {
        var heightOfBox = 23;
        var widthOfBox = 23;
        var xAxisMax = 803;
        var yAxisMax = 53 + (heightOfBox + 3) * i;

        noStroke();
        fill(color);
        rect(xAxisMax, yAxisMax, widthOfBox, heightOfBox);

        fill('black');
        noStroke();
        textAlign('left', 'center');
        textSize(12);
        text(label, xAxisMax + widthOfBox + 10, yAxisMax + heightOfBox / 2);
      };

      // Function to draw the year beside the mouse cursor.
      this.drawYearBesideMouse = function() {
        var yearsNearMouse = this.mapMouseXtoYear(mouseX);
        fill(0);
        noStroke();
        text(yearsNearMouse, mouseX, mouseY);
      };

      // Function to draw the title of the plot.
      this.drawTitle = function() {
        fill(0);
        noStroke();
        textAlign('center', 'center');
        var tSize = textSize(10);

        textSize(19.5);
        text(this.title, (this.layout.plotWidth() / 2) + this.layout.leftMargin, this.layout.topMargin - (this.layout.marginSize / 2));
      };

      // Function to map year to width within the layout.
      this.mapYearToWidth = function(value) {
        return map(value, 
                   this.startYear, 
                   this.endYear, 
                   this.layout.leftMargin, 
                   this.layout.rightMargin);
      };

      // Function to map nutrient percentage to height within the layout.
      this.mapNutrientsToHeight = function(value) {
        return map(value, 
                   this.minPercentage, 
                   this.maxPercentage, 
                   this.layout.bottomMargin, 
                   this.layout.topMargin);
      };

      // Function to map mouseX position to a corresponding year.
      this.mapMouseXtoYear = function(value) {
        return int(map(value, 
                       this.layout.leftMargin, 
                       this.layout.rightMargin, 
                       this.startYear, 
                       this.endYear));
      };
    }
