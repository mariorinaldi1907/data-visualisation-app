function UCLGoalsVisualization() 
{
  this.name = 'UCL Goals Visualization';
  this.id = 'UCL-goals';
  this.loaded = false;
  this.data;
  this.xAxisLabel = 'YEARS: 2000-2022';
  this.yAxisLabel = 'UCL Goals Scored';
  this.legend = [];
  this.layout = null;
  this.hoveredBarDetails = null;
  this.hoveredPieSliceDetails = null;

  this.preload = function ()
  {
    var self = this;
    // Load your data here
    // Replace the URL with the actual location of your CSV data
    this.data = loadTable('./data/Football/PlayerGoalDetails.csv', 'csv', 'header', function (table) {
      self.loaded = true;
    });
  };

  
    this.setup = function () {
    // Font defaults.
    textSize(15.5);

    // Set min and max years: assumes data is sorted by date.
    this.startYear = Number(this.data.columns[0]);
    this.endYear = Number(this.data.columns[this.data.columns.length - 1]);

    // Manually define a color palette for footballPlayers
    var colorPalette = ['#4E79A7', '#F28E2B', '#E15759', '#76B7B2', '#59A14F', '#EDC948', '#B07AA1', '#FF9DA7', '#9C755F', '#BAB0AC', '#7D7D7D'];

    // Generating colors for each specific player.
    var footballPlayers = [...new Set(this.data.getColumn('Player'))];
    for (var i = 0; i < footballPlayers.length; i++) {
      this.legend.push({
        'player': footballPlayers[i],
        'color': color(colorPalette[i % colorPalette.length]), 
        // Add visibility property for each player, initially set to true
          'visible': true
      });
    }

    // Define layout and also the various y -axis and x-asis labels 
    this.layout = {
     // y-axis labels 
      leftMargin: 80, 
      rightMargin: width - 50,
      topMargin: 80, 
      bottomMargin: height - 100,
      marginSize: 10,
      plotWidth: function () {
        return this.rightMargin - this.leftMargin;
      },
      plotHeight: function () {
        return this.bottomMargin - this.topMargin;
      }
    };

    this.hoveredPieSliceDetails = null;
  };

// destroy the necessary 
  this.destroy = function () {
    this.legend = [];
  };

// draw function for the things that need to be drawn 
  this.draw = function () 
  {
    if (!this.loaded) 
    {
      console.log('Data is not loaded yet');
      return;
    }

    background(255);
    textAlign(CENTER, CENTER);

    // Draw title
    fill(0);
    textSize(18);
    text('UCL TOP SCORERS', width / 2, this.layout.topMargin / 2);

    var years = [...new Set(this.data.getColumn('Year'))];

    // Determine the width of each bar based on the number of years
    var barWidth = this.layout.plotWidth() / years.length;

    // Draw axis with helper.js
    drawAxis(this.layout);

    // Draw x-axis label and y-axis label with helper.js 
    draw12AxisLabels(this.xAxisLabel, this.yAxisLabel, this.layout);

    // Draw y-axis labels
    for (var i = 0; i <= 40; i += 10) 
    {
      var yLabel = map(i, 0, 40, this.layout.bottomMargin, this.layout.topMargin);
      textAlign(RIGHT, CENTER);
      textSize(12);
      fill(0);
      text(i, this.layout.leftMargin - 10, yLabel);
    }

    // Draw slanted year labels
    for (var i = 0; i < years.length; i++) 
    {
      var year = years[i];
      var xaxisPosition = i * barWidth + this.layout.leftMargin + barWidth / 2;
      var yaxisPosition = this.layout.bottomMargin + this.layout.marginSize * 0.5;

      push();
      translate(xaxisPosition, yaxisPosition);
      rotate(radians(45));
      textAlign(LEFT, TOP);
      textSize(10);
      fill(0);
      text(year, 0, 0);
      pop();
    }

    for (var i = 0; i < years.length; i++) 
    {
      var year = years[i];
      var yearData = this.data.rows.filter(row => row.get('Year') === year);

      // Initialize variables for stacking
      var yOffset = this.layout.bottomMargin;

      for (var j = 0; j < yearData.length; j++) 
      {
        var player = yearData[j].obj['Player'];
        var goals = parseFloat(yearData[j].obj['Goals']);

        // Draw the stacked bar with the appropriate height
        fill(this.getLegendColor(player));
        stroke(0);
        strokeWeight(2);

          // appearance of the bar graph itself 
        var barX = i * barWidth + this.layout.leftMargin;
        var barY = yOffset - goals * 10;
        var barHeight = goals * 10; 

        rect(barX, barY, barWidth, barHeight);

        // Check if mouse is over the current bar
        if (this.isMouseOverBar(barX, barY, barWidth, barHeight)) 
        {
          this.hoveredBarDetails = 
          {
            player: player,
            goals: goals,
            year: year
          };
        }
        // Update yOffset for the next player
        yOffset -= goals * 10; 
      }
    }

    this.drawingPieChart();
    // Draw legend
    this.drawingLegend();
    // Draw tooltip
    this.drawingTooltip();
  };

//color for the legend 
  this.getLegendColor = function (player) 
  {
    for (var i = 0; i < this.legend.length; i++) 
    {
      if (this.legend[i].player === player) 
      {
        return this.legend[i].color;
      }
    }
    // Default color if not found.
    return color(0, 0, 0);
  };
//draw legend function 
  this.drawingLegend = function () 
  {
    for (var i = 0; i < this.legend.length; i++) 
    {
      var player = this.legend[i].player;
      var playerColor = this.legend[i].color;

      // Display legend for each player with checkboxes
      noStroke();
      fill(playerColor);
      rect(this.layout.rightMargin - 100, 30 + (25 * i), 20, 20);
      //aligning the legend and text of the legend 
      fill(0);
      textAlign(LEFT, CENTER); 
      textSize(12);
      text(player, this.layout.rightMargin - 70, 40 + (25 * i)); 

    }
  };

  // mouse hover functions
  this.isMouseOverBar = function (x, y, w, h) 
  {
    return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
  };

  // this is for the entire pie chart function 
  this.drawingPieChart = function () 
  {
    var playerYears = [];
    stroke(0);
    strokeWeight(0.2);

    // Count the number of years each player has been a top scorer
    for (var i = 0; i < this.legend.length; i++) 
    {
      var player = this.legend[i].player;
      var yearsCount = this.data.rows.filter(row => row.get('Player') === player).length;
      playerYears.push({
        player: player,
        years: yearsCount
      });
    }

    // Calculate total years
    var totalYears = playerYears.reduce((total, player) => total + player.years, 0);

    // Draw pie chart
    var centerX = this.layout.rightMargin - 700;
    var centerY = this.layout.topMargin + (this.layout.plotHeight() / 2) - 120;
    var diameter = 200;

    var lastAngle = 0;

    for (var i = 0; i < playerYears.length; i++) 
    {
      var player = playerYears[i].player;
      var playerColor = this.getLegendColor(player);
      var angle = (playerYears[i].years / totalYears) * TWO_PI;
      // fill the pie-chart with the necessary color 
      fill(playerColor);
      arc(centerX, centerY, diameter, diameter, lastAngle, lastAngle + angle, PIE);
      lastAngle += angle;
    }
  };

  // drawing the tooltip or so called information box function 
  this.drawingTooltip = function () 
  {
    if (this.hoveredBarDetails) 
    {
      fill(255);
      stroke(0);
      rect(mouseX + 10, mouseY - 50, 150, 60);

      fill(0);
      noStroke();
      textAlign(LEFT, CENTER);
      textSize(12);
      //details for the hovered tooltip 
      if (this.hoveredBarDetails) 
      {
        text(this.hoveredBarDetails.player, mouseX + 15, mouseY - 35);
        text('Goals: ' + this.hoveredBarDetails.goals, mouseX + 15, mouseY - 20);
        text('Year: ' + this.hoveredBarDetails.year, mouseX + 15, mouseY - 5);
      } 
    }
  };
}
