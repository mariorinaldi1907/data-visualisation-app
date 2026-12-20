function PayGapsinTiming() {

  // Name for the visualisation to appear in the menu bar.
  this.name = '1997-2017 :PayGap Male & Female';

  // Each visualisation must have a unique ID with no special
  // characters.
  this.id = 'mariorinaldipaygap-timegraph';

  // Title to display above the plot.
  this.title = 'Pay Difference by Gender : This is the average difference between a Female and Male';

    // Names for each axis.
  this.xAxisLabel = 'Years in comparison';
  this.yAxisLabel = 'Percentage : %';

  var marginSize = 33;

  // Layout object to store all common plot layout parameters and
  // methods.
  this.layout = {
    marginSize: marginSize,

    // Locations of margin positions. Left and bottom have double margin
    // size due to axis and tick labels.
    leftMargin: marginSize * 2.1,
    rightMargin: width - marginSize,
    topMargin: marginSize,
    bottomMargin: height - marginSize * 2.1,
    pad: 5,

    plotWidth: function() {
      return this.rightMargin - this.leftMargin;
    },

    plotHeight: function() {
      return this.bottomMargin - this.topMargin;
    },

    // Boolean to enable/disable background grid.
    grid: true,

    // Number of axis tick labels to draw so that they are not drawn on
    // top of one another.
    numXTickLabels: 10,
    numYTickLabels: 8,
  };

  // Property to represent whether data has been loaded.
  this.loaded = false;

  // Preload the data. This function is called automatically by the
  // gallery when a visualisation is added.
  this.preload = function() {
    var selfev = this;
    this.data = loadTable(
      './data/pay-gap/all-employees-hourly-pay-by-gender-1997-2017.csv', 'csv', 'header',
      // Callback function to set the value
      // this.loaded to true.
      function(table) {
        selfev.loaded = true;
      });

  };

      this.destroy = function() {
  };

  this.setup = function() {
    // Font defaults.
    textSize(16);

    // Set min and max years: assumes data is sorted by date.
    this.startYear = this.data.getNum(0, 'year');
    this.endYear = this.data.getNum(this.data.getRowCount() - 1, 'year');

    // Find min and max pay gap for mapping to canvas height.
    this.minPayGap = 0;         // Pay equality (zero pay gap).
    this.maxPayGap = max(this.data.getColumn('pay_gap'));
  };

  this.draw = function() {
    if (!this.loaded) {
      console.log('this data is not yet loaded');
      return;
    }

    // Draw the title above the plot.
    this.drawTitle();
     
    // Draw x and y axis labels.
    drawAxisLabels(this.xAxisLabel,
                   this.yAxisLabel,
                   this.layout);
 
     // Draw x and y axis.
    drawAxis(this.layout);
    // Draw all y-axis labels.
    drawYAxisTickLabels(this.minPayGap,
                        this.maxPayGap,
                        this.layout,
                        this.mapPayGapToHeight.bind(this),
                        0);

    // Plot all pay gaps between startYear and endYear using the width
    // of the canvas minus margins.
    var thepreviousyears;
    var numberofYears = this.endYear - this.startYear;

    // Loop over all rows and draw a line from the previous value to
    // the current.
    for (var i = 0; i < this.data.getRowCount(); i++) {

      //start of original code 
        
        // store data for the current year.
      var currentyearnow = {
          'year':this.data.getNum(i,"year"),
          'payGap':this.data.getNum(i,"pay_gap")
      };

      if (thepreviousyears != null) {
        stroke(0);
          var   linesx1 = this.mapYearToWidth(thepreviousyears.year);
          var   linesy1 = this.mapPayGapToHeight(thepreviousyears.payGap);
          var   linesx2 = this.mapYearToWidth(currentyearnow .year);
          var   linesy2 = this.mapPayGapToHeight(currentyearnow .payGap);
          line(linesx1,linesy1,linesx2,linesy2);

        // The number of x-axis labels to skip so that only
        // numXTickLabels are drawn.
        var xLabelSkip = ceil(numberofYears/ this.layout.numXTickLabels);

        // Draw the tick label marking the start of the previous year.
        if (i % xLabelSkip == 0) {
          drawXAxisTickLabel(thepreviousyears.year, this.layout,
                             this.mapYearToWidth.bind(this));
        }
      }
      thepreviousyears = currentyearnow;
    }
  };

  this.drawTitle = function() {
    fill(0);
    noStroke();
    textAlign('center', 'left');

    text(this.title,
         (this.layout.plotWidth() / 2) + this.layout.leftMargin,
         this.layout.topMargin - (this.layout.marginSize / 2));
  };
  this.mapYearToWidth = function(value) {
    return map(value,
               this.startYear,
               this.endYear,
               this.layout.leftMargin,   
               this.layout.rightMargin);
  };
    this.mapPayGapToHeight = function(value) {
    return map(value,
              this.minPayGap,
              this.maxPayGap,
              this.layout.bottomMargin,
              this.layout.topMargin);
  };
}

//end of original code 