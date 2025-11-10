      $(document).ready(function () {
        const randomColorGenerator = () => {
          return "#" + Math.floor(Math.random() * 16777215).toString(16);
        };
        $("#changeColorBtn").click(function () {
          let RandonColorsForEvenRows = randomColorGenerator();
          let randomColorForOddRows = randomColorGenerator();

          $("#myTable tr").css("background-color", "");
          $("#myTable tr:even").css(
            "background-color",
            RandonColorsForEvenRows
          );
          $("#myTable tr:odd").css("background-color", randomColorForOddRows);
        });
      });