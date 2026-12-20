function TechnoDiversitybetweenGen() {

  // Name for the visualisation to appear in the menu bar.
  this.name = 'Tech Diversity for Gender';

  // Each visualisation must have a unique ID with no special
  // characters.
  this.id = 'mariorinatech-diversity-gender';

  // Layout object to store all common plot layout parameters and
  // methods.
  this.layout = {
    // Locations of margin positions. Left and bottom have double margin
    // size due to axis and tick labels.
    leftMargin: 130,
    rightMargin: width,
    topMargin: 30,
    bottomMargin: height,
    pad: 5,

    plotWidth: function() {
      return this.rightMargin - this.leftMargin;
    },

    // Boolean to enable/disable background grid.
    grid: true,

    // Number of axis tick labels to draw so that they are not drawn on
    // top of one another.
    numXTickLabels: 10,
    numYTickLabels: 8,
  };

  // Middle of the plot: for 50% line.
  this.midX = (this.layout.plotWidth() / 2) + this.layout.leftMargin;

  this.femaleColour = color(226, 10 ,30);
  this.maleColour = color(30, 198, 28);
  // Property to represent whether data has been loaded.
  this.loaded = false;

  // Preload the data. This function is called automatically by the
  // gallery when a visualisation is added.
  this.preload = function() {
    var selfse = this;
    this.data = loadTable(
      './data/tech-diversity/gender-2018.csv', 'csv', 'header',
      // Callback function to set the value
      // this.loaded to true.
      function(table) {
        selfse.loaded = true;
      });

  };

  this.setup = function() {
    textSize(16.1);
  };

  this.destroy = function() {
  };

  this.draw = function() {
    if (!this.loaded) {
      console.log('This data is not being loaded');
      return;
    }

    // Draw Female/Male labels at the top of the plot.
    this.drawCategoryLabels();

    var linesinHeight = (height - this.layout.topMargin) /
        this.data.getRowCount();

    for (var i = 0; i < this.data.getRowCount(); i++) {

      // Calculate the y position for each company.
      var lineY = (linesinHeight * i) + this.layout.topMargin;

      // Create an object that stores data from the current row.
     // start of original code 
      var company = {
        'name':this.data.getString(i,"company"),
        'female':this.data.getNum(i,"female"),
        'male':this.data.getNum(i,"male")
      };

      // Draw all the company name
      fill(0);
      noStroke();
      textAlign('right', 'top');
      text(company.name,
           this.layout.leftMargin - this.layout.pad,
           lineY);

      // Draw all the female employees rectangle.
      fill(this.femaleColour);
      rect(this.layout.leftMargin,
           lineY,
           this.mapPercentToWidth(company.female),
           linesinHeight - this.layout.pad);

      // Draw all the male employees rectangle.
        fill(this.maleColour);
        rect(this.layout.leftMargin + this.mapPercentToWidth(company.female),
            lineY,
            this.mapPercentToWidth(company.male),
            linesinHeight - this.layout.pad);
    }

    // Draw 50% line
    stroke(137);
    strokeWeight(1.2);
    line(this.midX,
         this.layout.topMargin,
         this.midX,
         this.layout.bottomMargin);

  };
// end of original code
     this.mapPercentToWidth = function(percent) {
    return map(percent,
               0,
               100,
               0,
               this.layout.plotWidth());
  };

  this.drawCategoryLabels = function() {
    fill(0);
    noStroke();
    textAlign('left', 'top');
    text('Females',
         this.layout.leftMargin,
         this.layout.pad);
    textAlign('center', 'top');
    text('50%',
         this.midX,
         this.layout.pad);
    textAlign('right', 'top');
    text('Males',
         this.layout.rightMargin,
         this.layout.pad);
  };


}
