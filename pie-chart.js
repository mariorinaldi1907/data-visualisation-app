function PieChart(mX, mY, totaldiameter) {

  this.x = mX;
  this.y = mY;
  this.diameter = totaldiameter;
  this.labelSpace = 33;

  this.get_radians = function(data) {
    var thistotalis = sum(data);
    var radiansofcir = [];

    for (let b = 0; b  < data.length; b++) {
      radiansofcir.push((data[b] / thistotalis) * TWO_PI);
    }

    return radiansofcir;
  };

  this.draw = function(data, labels, colours, title) {

    // Test that data is not empty and that each input array is the
    // same length.
    if (data.length == 0) {
      alert('Data has length zero!');
    } else if (![labels, colours].every((array) => {
      return array.length == data.length;
    })) {
      alert(`The Data (length: ${data.length})
The Label are (length: ${labels.length})
The Colours are  (length: ${colours.length})
Array need to be same length!`);
    }

    // https://p5js.org/examples/form-pie-chart.html

    var anglesOf = this.get_radians(data);
    var thelastAngleis = 0;
    var coloursare;

    for (var a = 0; a < data.length; a++) {
      if (colours) {
        coloursare = colours[a];
      } else {
        colour = map(a, 0, data.length, 0, 255);
      }

      fill(coloursare);
      stroke(0);
      strokeWeight(2);

      arc(this.x, this.y,
          this.diameter, this.diameter,
          thelastAngleis, thelastAngleis + anglesOf[a] + 0.001); // Hack for 0!

      if (labels) {
        this.makeLegendItem(labels[a], a, coloursare);
      }

      thelastAngleis += anglesOf[a];
    }

    if (title) {
      noStroke();
      textAlign('center', 'center');
      textSize(24);
      text(title, this.x, this.y - this.diameter * 0.6);
    }
  };

  this.makeLegendItem = function(label, b, coloursare) {
    var spaceX = this.x + 55 + this.diameter / 2.1;
    var spaceY = this.y + (this.labelSpace * b) - this.diameter / 3.1;
    var boxWidth = this.labelSpace / 2.1;
    var boxHeight = this.labelSpace / 2.1;

    fill(coloursare);
    rect(spaceX, spaceY, boxWidth, boxHeight);

    fill('black');
    noStroke();
    textAlign('left', 'center');
    textSize(13);
    text(label, spaceX + boxWidth + 10, spaceY + boxWidth / 2);
  };
}
