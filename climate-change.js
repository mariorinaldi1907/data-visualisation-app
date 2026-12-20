    function changeinClimatetemp() 
    {

      // Name for the visualisation to appear in the menu bar.
      this.name = 'Changes over Climate Change';

      // Each visualisation must have a unique ID with no special
      // characters.
      this.id = 'mariorinaldiclimate-change-overyears';

      // Names for each axis.
      this.xAxisLabel = 'Years in comparison';
      this.yAxisLabel = 'Temperature: ℃';

      var marginSize = 37;

      // Layout object to store all common plot layout parameters and
      // methods.
      this.layout = 
      {
        marginSize: marginSize,

        // Locations of margin positions. Left and bottom have double margin
        // size due to axis and tick labels.
        leftMargin: marginSize * 2.2,
        rightMargin: width - marginSize,
        topMargin: marginSize,
        bottomMargin: height - marginSize * 2.2,
        pad: 9,

        plotWidth: function() 
        {
          return this.rightMargin - this.leftMargin;
        },

        plotHeight: function() 
        {
          return this.bottomMargin - this.topMargin;
        },

        // Boolean to enable/disable background grid.
        grid: false,

        // Number of axis tick labels to draw so that they are not drawn on
        // top of one another.
        numXTickLabels: 8,
        numYTickLabels: 8,
      };

      // Property to represent whether data has been loaded.
      this.loaded = false;

      // Preload the data. This function is called automatically by the
      // gallery when a visualisation is added.
      this.preload = function() 
      {
        var selfve = this;
        this.data = loadTable(
          './data/surface-temperature/surface-temperature.csv', 'csv', 'header',
          // Callback function to set the value
          // this.loaded to true.
          function(table) 
          {
            selfve.loaded = true;
          });
      };

      this.setup = function() 
      {
        // Font defaults.
        textSize(17);
        textAlign('left', 'center');

        // Set min and max years: assumes data is sorted by year.
        this.minYear = this.data.getNum(0, 'year');
        this.maxYear = this.data.getNum(this.data.getRowCount() - 1, 'year');

        // Find min and max temperature for mapping to canvas height.
        this.minTemperature = min(this.data.getColumn('temperature'));
        this.maxTemperature = max(this.data.getColumn('temperature'));

        // Find mean temperature to plot average marker.
        this.meanTemperature = mean(this.data.getColumn('temperature'));

        // Count the number of frames drawn since the visualisation
        // started so that we can animate the plot.
        this.frameCount = 0;

        // Create sliders to control start and end years. Default to
        // visualise full range.
        this.startSlider = createSlider(this.minYear,
                                        this.maxYear - 1,
                                        this.minYear,
                                        1);
        this.startSlider.position(400, 10);

        this.endSlider = createSlider(this.minYear + 1,
                                      this.maxYear,
                                      this.maxYear,
                                      1);
        this.endSlider.position(600, 10);
      };

      this.destroy = function() 
      {
        this.startSlider.remove();
        this.endSlider.remove();
      };

      this.draw = function() 
      {
        if (!this.loaded) 
        {
          console.log('Data is not being loaded yet ');
          return;
        }

        // Prevent slider ranges overlapping.
        if (this.startSlider.value() >= this.endSlider.value()) 
        {
          this.startSlider.value(this.endSlider.value() - 1);
        }
        this.startYear = this.startSlider.value();
        this.endYear = this.endSlider.value();

        // Draw all y-axis tick labels.
        drawYAxisTickLabels(this.minTemperature,
                            this.maxTemperature,
                            this.layout,
                            this.mapTemperatureToHeight.bind(this),
                            1);

        // Draw x and y axis.
        drawAxis(this.layout);

        // Draw x and y axis labels.
        drawAxisLabels(this.xAxisLabel,
                       this.yAxisLabel,
                       this.layout);

        // Plot average line.
        stroke(207);
        strokeWeight(2.3);
        line(this.layout.leftMargin,
             this.mapTemperatureToHeight(this.meanTemperature),
             this.layout.rightMargin,
             this.mapTemperatureToHeight(this.meanTemperature));

        // Plot all temperatures between startYear and endYear using the
        // width of the canvas minus margins.
        var thisispreviousyear;
        var thenumberofYear = this.endYear - this.startYear;
        var thesegWidth = this.layout.plotWidth() / thenumberofYear;

        // Count the number of years plotted each frame to create
        // animation effect.
        var yearcountsys = 0;

        // Loop over all rows but only plot those in range.
        for (var a = 0; a < this.data.getRowCount(); a++) 
        {

          // Create an object to store data for the current year.
          var thecurrentyear = 
          {
            // Convert strings to numbers.
            'year': this.data.getNum(a, 'year'),
            'temperature': this.data.getNum(a, 'temperature')
          };

    //start of original code

          if (thisispreviousyear != null
              && thecurrentyear.year > this.startYear
              && thecurrentyear.year <= this.endYear) 
          {

            // Draw background gradient to represent colour temperature of
            // the current year.
            noStroke();
              fill(this.mapTemperatureToColour(thecurrentyear.temperature));
              var rangeoftheyear = this.endSlider.value() - this.startSlider.value();
              var offsetsfrom = 
                  map(thecurrentyear.year,this.startSlider.value(),this.endSlider.value(),0,rangeoftheyear);
              rect(this.layout.leftMargin+(offsetsfrom-1)*thesegWidth,
                  this.layout.topMargin,
                  thesegWidth,
                  this.layout.bottomMargin-this.layout.topMargin);

            // Draw line segment connecting previous year to current
            // year temperature.
            stroke(1);
            line(this.mapYearToWidth(thisispreviousyear.year),
                 this.mapTemperatureToHeight(thisispreviousyear.temperature),
                 this.mapYearToWidth(thecurrentyear.year),
                 this.mapTemperatureToHeight(thecurrentyear.temperature));

              //end of original code 

            // The number of x-axis labels to skip so that only
            // numXTickLabels are drawn.
            var skipXlab= ceil(thenumberofYear / this.layout.numXTickLabels);

            // Draw the tick label marking the start of the previous year.
            if (yearcountsys % skipXlab == 0) 
            {
              drawXAxisTickLabel(thisispreviousyear.year, this.layout,
                                 this.mapYearToWidth.bind(this));
            }
            // When six or fewer years are displayed also draw the final
            // year x tick label.
            if ((thenumberofYear <= 6
                 && yearcountsys == thenumberofYear - 1)) 
            {
              drawXAxisTickLabel(thecurrentyear.year, this.layout,
                                 this.mapYearToWidth.bind(this));
            }
            yearcountsys++;
          }
          if (yearcountsys >= this.frameCount) 
          {
            break;
          }
          thisispreviousyear = thecurrentyear;
        }
        this.frameCount++;
        // Stop animation when all years have been drawn.
        if (this.frameCount >= thenumberofYear) 
        {
          //noLoop();
        }
      };
         this.mapTemperatureToColour = function(value) 
         {
        var marRed =  map(value,
                       this.minTemperature,
                       this.maxTemperature,
                       0,
                       245);
        var marBlue = 245 - marRed;
        return color(marRed, 0, marBlue, 98);
        };
      this.mapTemperatureToHeight = function(value) 
      {
        return map(value,
                   this.minTemperature,
                   this.maxTemperature,
                   this.layout.bottomMargin,
                   this.layout.topMargin);   
      };
      this.mapYearToWidth = function(value) 
      {
        return map(value,
                   this.startYear,
                   this.endYear,
                   this.layout.leftMargin,   
                   this.layout.rightMargin);
      };
    }
