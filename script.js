var STORAGE_KEY = 'quotes_simple';
var quotes = [];

var input = document.getElementById('quoteInput');
var addBtn = document.getElementById('addBtn');
var list = document.getElementById('quotesUl');
var emptyMsg = document.getElementById('emptyMsg');

function loadQuotes() {
  var raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {




      quotes = JSON.parse(raw);
      if (!Array.isArray(quotes)) {
        quotes = [];
      }
    } catch (e) {


        
      quotes = [];
    }
  } else {
    quotes = [];
  }
}

function saveQuotes() {
  var raw = JSON.stringify(quotes);
  localStorage.setItem(STORAGE_KEY, raw);
}

function render() {
  list.innerHTML = '';

  if (quotes.length === 0) {
    if (emptyMsg) emptyMsg.style.display = 'block';
    return;
  } else {
    if (emptyMsg) emptyMsg.style.display = 'none';
  }

  for (var i = 0; i < quotes.length; i++) {
    var li = document.createElement('li');
    li.className = 'quote-card';




    var text = document.createElement('div');
    text.className = 'quote-text';
    text.textContent = quotes[i];





    var btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.className = 'btn-delete';
    btn.setAttribute('data-index', String(i));
    btn.onclick = function () {
      var idx = Number(this.getAttribute('data-index'));
      deleteQuote(idx);
    };

    li.appendChild(text);
    li.appendChild(btn);

    list.appendChild(li);
  }
}

function addQuote() {
  var val = input.value.trim();
  if (!val) {
    input.focus();
    return;
  }


  quotes.unshift(val);
  saveQuotes();
  render();
  input.value = '';
  input.focus();
}




function deleteQuote(index) {
  if (index < 0 || index >= quotes.length) return;
  quotes.splice(index, 1);
  saveQuotes();
  render();
}





input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    e.preventDefault();



    addQuote();
  }
});

addBtn.addEventListener('click', function () {
  addQuote();



});





loadQuotes();
render();

window._simpleQuotes = {
  all: function () { return quotes.slice(); },
  add: addQuote,
  del: deleteQuote
};