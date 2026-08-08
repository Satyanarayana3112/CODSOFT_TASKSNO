let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

const $=id=>document.getElementById(id);

function save(){
  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function show(){
  let q=$("search").value.toLowerCase();
  let f=$("filter").value;

  let data=tasks.filter(t=>
    t.text.toLowerCase().includes(q) &&
    (f=="all" || (f=="done"?t.done:!t.done))
  );

  $("list").innerHTML=data.map(t=>`
    <li>
      <input type="checkbox" ${t.done?"checked":""}
        onchange="toggle(${t.id})">

      <span class="${t.done?"done":""}"
        onclick="toggle(${t.id})">
        ${t.text}
        <small> ${t.priority} | ${t.category}
        ${t.date?" | 📅 "+t.date:""}</small>
      </span>

      <button class="edit"
        onclick="edit(${t.id})">✏️</button>

      <button class="del"
        onclick="del(${t.id})">🗑</button>
    </li>
  `).join("");

  $("total").textContent=tasks.length;
  $("done").textContent=tasks.filter(t=>t.done).length;
  $("pending").textContent=tasks.filter(t=>!t.done).length;

  $("empty").style.display=tasks.length?"none":"block";
}

$("form").onsubmit=e=>{
  e.preventDefault();

  tasks.push({
    id:Date.now(),
    text:$("task").value.trim(),
    priority:$("priority").value,
    category:$("category").value,
    date:$("date").value,
    done:false
  });

  save();
  e.target.reset();
  show();
};

function toggle(id){
  let t=tasks.find(x=>x.id==id);
  t.done=!t.done;
  save();
  show();
}

function del(id){
  tasks=tasks.filter(x=>x.id!=id);
  save();
  show();
}

function edit(id){
  let t=tasks.find(x=>x.id==id);
  let text=prompt("Edit task:",t.text);

  if(text&&text.trim()){
    t.text=text.trim();
    save();
    show();
  }
}

function clearAll(){
  if(tasks.length&&confirm("Delete all tasks?")){
    tasks=[];
    save();
    show();
  }
}

$("search").oninput=show;
$("filter").onchange=show;

$("theme").onclick=()=>{
  document.body.classList.toggle("dark");
  $("theme").textContent=
    document.body.classList.contains("dark")?"☀️":"🌙";
};

show();