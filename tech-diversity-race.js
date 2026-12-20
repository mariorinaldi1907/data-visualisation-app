function raceWithinTechDiversity() {

  // Name for the visualisation to appear in the menu bar.
  this.name = 'Technology Diversity for Race';

  // Each visualisation must have a unique ID with no special
  // characters.
  this.id = 'mariorintechnology-diversity-race';

  // Property to represent whether data has been loaded.
  this.loaded = false;

  // Preload the data. This function is called automatically by the
  // gallery when a visualisation is added.
  this.preload = function() {
    var selfs = this;
    this.data = loadTable(
      './data/tech-diversity/race-2018.csv', 'csv', 'header',
      // Callback function to set the value
      // this.loaded to true.
      function(table) {
        selfs.loaded = true;
      });
  };

// start of orginal code 
    
  this.setup = function() {
    if (!this.loaded) {
      console.log('this data is not being loaded ');
      return;
    }

    // Create a select DOM element.
    // this.select = // ???
      this.select = createSelect();
    // Set select position.
      this.select.position(width / 2,10);

    // Fill the options with all company names.
        var allthecompanies = this.data.columns;
        for (var i = 0; i < allthecompanies.length; i++)
        {
            if (allthecompanies[i] != "")
            {
                this.select.option(allthecompanies[i]);
            }
        }
  };

    this.destroy = function() {
    this.select.remove();
  };

  // Create a new pie chart object.
  this.pie = new PieChart(width / 2, height / 2, width * 0.4);

  this.draw = function() {
    if (!this.loaded) {
      console.log('this data is not being loaded');
      return;
    }

    // Get the value of the company we're interested in from the
    // select item.
    // Use a temporary hard-code example for now.
    var allthecompanynames = this.select.value();

    // Get the column of raw data for companyName.
    var getthecolumns = this.data.getColumn(allthecompanynames);

    // Convert all data strings to numbers.
    getthecolumns = stringsToNumbers(getthecolumns);

    // Copy the row labels from the table (the first item of each row).
    var rowlabelsintable = this.data.getColumn(0);

    // Colour to use for each category.
    var allcoloursused = ['green', 'pink', 'gray', 'purple', 'blue', 'orange'];

    // Make a title.
    var thisatitle = 'The employee diversities at ' + allthecompanynames;

    // Draw the pie chart!
    this.pie.draw(getthecolumns, rowlabelsintable, allcoloursused, thisatitle);
  };
}
// end of original code 