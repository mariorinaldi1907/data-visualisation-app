function paygaps2017joblist() {

  // Name for the visualisation to appear in the menu bar.
  this.name = '2017-Job by Pay Gap';

  // Each visualisation must have a unique ID with no special
  // characters.
  this.id = 'paygap-mario-by-jobin2017';

  // Property to represent whether data has been loaded.
  this.loaded = false;

  // Graph properties.
  this.pad = 21;
  this.dotSizeMin = 17;
  this.dotSizeMax = 43;

  // Preload the data. This function is called automatically by the
  // gallery when a visualisation is added.
  this.preload = function() {
    var selfes = this;
    this.data = loadTable(
      './data/pay-gap/occupation-hourly-pay-by-gender-2017.csv', 'csv', 'header',
      // Callback function to set the value
      // this.loaded to true.
      function(table) {
        selfes.loaded = true;
      });

  };
  this.setup = function() {
  };

  this.destroy = function() {
  };

    //start of original code 
  this.draw = function() {
    if (!this.loaded) {
      console.log('this is not being drawn');
      return;
    }
    // Draw the axes.
    this.addAxes();

    // Get data from the table object.
    var thesejobsare = this.data.getColumn('job_subtype');
    var percentofFemale = this.data.getColumn('proportion_female');
    var thisispaydiff = this.data.getColumn('pay_gap');
    var thenumberofJob = this.data.getColumn('num_jobs');

    // Convert numerical data from strings to numbers.
    percentofFemale = stringsToNumbers(percentofFemale);
    thisispaydiff = stringsToNumbers(thisispaydiff);
    thenumberofJob = stringsToNumbers(thenumberofJob);

    // Set ranges for axes.
    //
    // Use full 100% for x-axis (proportion of women in roles).
    var percentofFemaleMin = 0;
    var percentofFemaleMax = 100;

    // For y-axis (pay gap) use a symmetrical axis equal to the
    // largest gap direction so that equal pay (0% pay gap) is in the
    // centre of the canvas. Above the line means men are paid
    // more. Below the line means women are paid more.
    var thisispaydiffMin = -20.2;
    var thisispaydiffMax = 20.2;

    // Find smallest and largest numbers of people across all
    // categories to scale the size of the dots.
    var thenumberofJobMin = min(thenumberofJob);
    var thenumberofJobMax = max(thenumberofJob);

    fill(255);
    stroke(0);
    strokeWeight(1);

    for (a = 0; a < this.data.getRowCount(); a++) {
      // Draw an ellipse for each point.
      // x = propFemale
        var lenX = map(percentofFemale[a],percentofFemaleMin,percentofFemaleMax,0+this.pad,width - this.pad);
      // y = payGap
        var lenY = map(thisispaydiff[a],thisispaydiffMax,thisispaydiffMin,0 +this.pad,height - this.pad);
      // size = numJobs
        var tsizes = map(thenumberofJob[a],thenumberofJobMin,thenumberofJobMax,this.dotSizeMin,this.dotSizeMax);
      ellipse(
        lenX,lenY,tsizes,tsizes
      );
    }
  };
//end of original code 
    
  this.addAxes = function () {
    stroke(206);

    // Add vertical line.
    line(width / 2.1,
         0 + this.pad,
         width / 2.1,
         height - this.pad);

    // Add horizontal line.
    line(0 + this.pad,
         height / 2.1,
         width - this.pad,
         height / 2.1);
  };
}
