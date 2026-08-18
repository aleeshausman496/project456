

const cols = document.querySelectorAll(".box");
const btns = document.querySelectorAll(".btn");
const fm = document.getElementById("fm");

const td = document.getElementById("td");
const pn = document.getElementById("pn");
const pg = document.getElementById("pg");
const hd = document.getElementById("hd");
const al = document.getElementById("al");

td.addEventListener("click", function() {
  show("todo");
  active(td);
});

pn.addEventListener("click", function() {
  show("pending");
  active(pn);
});

pg.addEventListener("click", function() {
  show("progress");
  active(pg);
});

hd.addEventListener("click", function() {
  show("hold");
  active(hd);
});

al.addEventListener("click", function() {
  cols.forEach(function(col) {
    col.classList.add("on");
  });

  btns.forEach(function(btn) {
    btn.classList.remove("on");
  });

  al.classList.add("on");
});

function show(id) {
  cols.forEach(function(col) {
    if (col.id === id) {
      col.classList.add("on");
    } else {
      col.classList.remove("on");
    }
  });
}

function active(btn) {
  btns.forEach(function(b) {
    b.classList.remove("on");
  });

  btn.classList.add("on");
}

cols.forEach(function(col) {
  col.addEventListener("click", function(e) {

    if (e.target.classList.contains("del")) {
      return;
    }

    show(col.id);

    btns.forEach(function(btn) {
      btn.classList.remove("on");
    });

    if (col.id === "todo") {
      td.classList.add("on");
    }

    if (col.id === "pending") {
      pn.classList.add("on");
    }

    if (col.id === "progress") {
      pg.classList.add("on");
    }

    if (col.id === "hold") {
      hd.classList.add("on");
    }
  });
});

document.addEventListener("click", function(e) {

  if (e.target.classList.contains("del")) {
    e.target.parentElement.remove();
  }

});

fm.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("ttl").value.trim();
  const desc = document.getElementById("des").value.trim();
  const due = document.getElementById("due").value.trim();
  const pri = document.getElementById("pri").value;
  const col = document.getElementById("col").value;

  if (title === "" || desc === "" || due === "") {
    return;
  }

  let text = "";

  if (pri === "high") {
    text = "High Priority";
  }

  if (pri === "medium") {
    text = "Medium Priority";
  }

  if (pri === "low") {
    text = "Low Priority";
  }

  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML =
    '<button class="del">&times;</button>' +
    '<h3>' + title + '</h3>' +
    '<p>' + desc + '</p>' +
    '<p class="due"><b>Due:</b> ' + due + '</p>' +
    '<span class="tag ' + pri + '">' + text + '</span>';

  document.getElementById(col).appendChild(card);

  fm.reset();
});