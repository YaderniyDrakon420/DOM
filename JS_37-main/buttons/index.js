"use strict";
import { Button } from "./Button.js";
const btn1 = new Button("OK", 200, 300, "red");
btn1.show();
const btn2 = new Button("Cancel", 200, 300, "yellow");
btn2.show(function () {
  //document.body.style.backgroundColor = "grey";
  const div = document.getElementsByTagName("div")[0];
  div.classList.toggle("block");
  div.classList.toggle("block-2");  
});

const form = document.getElementById("frm-btn");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formObj = new FormData(form);
  const data = Object.fromEntries(formObj.entries());
  console.log(data);
  const btn3 = new Button(data.title, `${data.h}px`, `${data.w}px`, data.col);
  btn3.show();

  // const title = document.getElementById("title").value;
  // const h = document.getElementById("h").value;
  // const w = document.getElementById("w").value;
  // const col = document.getElementById("col").value;
  // const btn3 = new Button(title,h,w,col);
  // btn3.show();
})
