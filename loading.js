const middleOfPage = "\n\n\n\n\n\n\n\n\n\n\n\n\n";
const middleOfALine = "\t\t\t\t\t\t";
const dots = "•";

function delay(times) {
  for (let n = 0; n < times ** 10 ; n++ ) {
  }
}

function showLoading(loading) {
  for (let times = 0; times < 4; times++) {
    loading +=  dots;
    delay(8);
    console.clear();
    console.log(middleOfPage);
    console.log(middleOfALine + loading);
  } 
}

function loadingPage() {
  let loading = "𝓛𝓸𝓪𝓭𝓲𝓷𝓰";
  let n = 0;
  while (n < 10) {
    showLoading(loading);
    n++;
  } 
}

loadingPage()
