(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t=24){return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}var t={check:e(`<polyline points="20 6 9 17 4 12"/>`),plus:e(`<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>`),trash:e(`<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>`),edit:e(`<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>`),clock:e(`<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`),bell:e(`<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>`),play:e(`<polygon points="5 3 19 12 5 21 5 3"/>`),pause:e(`<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`),skipForward:e(`<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>`),rotateCcw:e(`<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>`),checkCircle:e(`<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`),target:e(`<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`),flame:e(`<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`),download:e(`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>`),upload:e(`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>`),x:e(`<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>`),chevronDown:e(`<polyline points="6 9 12 15 18 9"/>`),inbox:e(`<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>`),calendar:e(`<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`),link:e(`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`),zap:e(`<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`),menu:e(`<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>`),dismiss:e(`<path d="M18 6L6 18"/><path d="M6 6l12 12"/>`)},n=`rem_`;function r(e){return n+e}function i(e,t=null){try{let n=localStorage.getItem(r(e));return n===null?t:JSON.parse(n)}catch{return t}}function a(e,t){try{localStorage.setItem(r(e),JSON.stringify(t))}catch(t){console.error(`Store: Failed to save`,e,t)}}function o(){return i(`tasks`,[])}function s(e){a(`tasks`,e)}function c(){return i(`reminders`,[])}function l(e){a(`reminders`,e)}function u(){let e=new Date().toISOString().split(`T`)[0],t=i(`pomodoro_stats`,{});return t[e]||(t[e]={sessions:0,focusMinutes:0}),t}function d(e){let t=new Date().toISOString().split(`T`)[0],n=u();return n[t]||(n[t]={sessions:0,focusMinutes:0}),n[t].sessions+=1,n[t].focusMinutes+=e,a(`pomodoro_stats`,n),n[t]}function ee(){let e=new Date().toISOString().split(`T`)[0];return u()[e]||{sessions:0,focusMinutes:0}}function te(){let e=u(),t=Object.keys(e).sort().reverse(),n=0,r=new Date;for(let i=0;i<t.length;i++){let a=new Date(r);a.setDate(a.getDate()-i);let o=a.toISOString().split(`T`)[0];if(t[i]===o&&e[t[i]].sessions>0)n++;else break}return n}function ne(){return i(`pomodoro_timer_state`,null)}function f(e){a(`pomodoro_timer_state`,e)}function p(){return i(`settings`,{focusDuration:25,shortBreak:5,longBreak:15,autoStartBreaks:!1,sessionsBeforeLong:4,soundEnabled:!0})}function re(e){a(`settings`,e)}function ie(){let e={tasks:o(),reminders:c(),pomodoroStats:i(`pomodoro_stats`,{}),pomodoroTimerState:ne(),settings:p(),exportedAt:new Date().toISOString(),version:1};return JSON.stringify(e,null,2)}function ae(e){try{let t=JSON.parse(e);return t.tasks&&s(t.tasks),t.reminders&&l(t.reminders),t.pomodoroStats&&a(`pomodoro_stats`,t.pomodoroStats),t.pomodoroTimerState&&f(t.pomodoroTimerState),t.settings&&re(t.settings),!0}catch{return!1}}var oe=[{id:`tasks`,label:`Tasks`,icon:`checkCircle`,shortcut:`1`},{id:`reminders`,label:`Reminders`,icon:`bell`,shortcut:`2`},{id:`focus`,label:`Focus`,icon:`target`,shortcut:`3`}];function m(e,n,r,i={}){let a=o(),s=ee(),c=te(),l=a.filter(e=>{if(!e.completed||!e.completedAt)return!1;let t=new Date(e.completedAt),n=new Date;return t.getDate()===n.getDate()&&t.getMonth()===n.getMonth()&&t.getFullYear()===n.getFullYear()}).length;e.innerHTML=`
    <div class="sidebar-header">
      <div class="sidebar-logo">
        <div class="sidebar-logo-icon">R</div>
        <span class="sidebar-logo-text">Rem</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="sidebar-section-label">Navigate</div>
      ${oe.map(e=>`
        <div class="sidebar-item ${n===e.id?`active`:``}" data-view="${e.id}" role="button" tabindex="0" aria-label="Go to ${e.label}">
          <span class="sidebar-item-icon">${t[e.icon]}</span>
          <span>${e.label}</span>
          <span class="sidebar-item-shortcut">${e.shortcut}</span>
        </div>
      `).join(``)}

      <div class="sidebar-section-label" style="margin-top: 8px;">Data</div>
      <div class="sidebar-item" id="sidebar-export-btn" role="button" tabindex="0" aria-label="Export data">
        <span class="sidebar-item-icon">${t.download}</span>
        <span>Export</span>
        <span class="sidebar-item-shortcut">⌘E</span>
      </div>
      <div class="sidebar-item" id="sidebar-import-btn" role="button" tabindex="0" aria-label="Import data">
        <span class="sidebar-item-icon">${t.upload}</span>
        <span>Import</span>
      </div>
    </nav>

    <div class="sidebar-stats">
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Done today</span>
        <span class="sidebar-stat-value">${l}</span>
      </div>
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Focus today</span>
        <span class="sidebar-stat-value">${s.focusMinutes}m</span>
      </div>
      <div class="sidebar-stat">
        <span class="sidebar-stat-label">Streak</span>
        <span class="sidebar-stat-value">${c}d</span>
      </div>
    </div>
  `,e.querySelectorAll(`.sidebar-item[data-view]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.view;r(t)}),e.addEventListener(`keydown`,t=>{if(t.key===`Enter`||t.key===` `){t.preventDefault();let n=e.dataset.view;r(n)}})});let u=e.querySelector(`#sidebar-export-btn`);u&&i.onExport&&u.addEventListener(`click`,i.onExport);let d=e.querySelector(`#sidebar-import-btn`);d&&i.onImport&&d.addEventListener(`click`,i.onImport)}function se(e,n,r){e.innerHTML=`
    <div class="mobile-nav-items">
      ${oe.map(e=>`
        <div class="mobile-nav-item ${n===e.id?`active`:``}" data-view="${e.id}" role="button" tabindex="0">
          ${t[e.icon]}
          <span>${e.label}</span>
        </div>
      `).join(``)}
    </div>
  `,e.querySelectorAll(`.mobile-nav-item`).forEach(e=>{e.addEventListener(`click`,()=>{r(e.dataset.view)})})}var h=60*1e3,g=60*h,ce=24*g;function le(e){let t=new Date(e),n=new Date,r=t.getTime()-n.getTime(),i=Math.abs(r);if(i<h)return`just now`;let a=r>0,o=a?`in `:``,s=a?``:` ago`;if(i<g)return`${o}${Math.floor(i/h)}m${s}`;if(i<ce){let e=Math.floor(i/g),t=Math.floor(i%g/h);return t>0?`${o}${e}h ${t}m${s}`:`${o}${e}h${s}`}let c=Math.floor(i/ce);return c<30?`${o}${c}d${s}`:_(e)}function _(e){let t=new Date(e),n=new Date,r=t.getFullYear()===n.getFullYear(),i={month:`short`,day:`numeric`};return r||(i.year=`numeric`),t.toLocaleDateString(`en-US`,i)}function ue(e){return new Date(e).toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,hour12:!0})}function de(e){return`${_(e)} · ${ue(e)}`}function v(e){return new Date(e).getTime()<Date.now()}function fe(e){let t=new Date(e),n=new Date;return t.getDate()===n.getDate()&&t.getMonth()===n.getMonth()&&t.getFullYear()===n.getFullYear()}function pe(e){let t=e||new Date,n=t.getTimezoneOffset();return new Date(t.getTime()-n*60*1e3).toISOString().slice(0,16)}function y(e){let t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`}var me=document.getElementById(`modal-root`);function b({title:e,body:n,footer:r,onClose:i}){he();let a=document.createElement(`div`);a.className=`modal-overlay`,a.id=`active-modal`,a.innerHTML=`
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title">${e}</h2>
        <button class="btn-icon modal-close-btn" aria-label="Close modal">${t.x}</button>
      </div>
      <div class="modal-body" id="modal-body-content"></div>
      ${r?`<div class="modal-footer" id="modal-footer-content"></div>`:``}
    </div>
  `,me.appendChild(a);let o=a.querySelector(`#modal-body-content`);if(typeof n==`string`?o.innerHTML=n:n instanceof HTMLElement&&o.appendChild(n),r){let e=a.querySelector(`#modal-footer-content`);typeof r==`string`?e.innerHTML=r:r instanceof HTMLElement&&e.appendChild(r)}let s=()=>{he(),i?.()};return a.querySelector(`.modal-close-btn`).addEventListener(`click`,s),a.addEventListener(`click`,e=>{e.target===a&&s()}),requestAnimationFrame(()=>{a.querySelector(`input, textarea, select, button:not(.modal-close-btn)`)?.focus()}),{close:s,overlay:a}}function he(){let e=document.getElementById(`active-modal`);e&&e.remove()}var x=`all`;function ge(){return Date.now().toString(36)+Math.random().toString(36).substr(2,5)}function _e(e){switch(x){case`active`:return e.filter(e=>!e.completed);case`completed`:return e.filter(e=>e.completed);default:return e}}function ve(e){return{all:e.length,active:e.filter(e=>!e.completed).length,completed:e.filter(e=>e.completed).length}}function S(e,n){let r=o(),i=_e(r),a=ve(r);e.innerHTML=`
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Tasks</h1>
          <span class="page-count">${a.all}</span>
        </div>
        <button class="btn btn-primary" id="add-task-btn">
          ${t.plus}
          <span>Add Task</span>
        </button>
      </div>

      <div class="task-add-bar">
        <input type="text"
          class="input input-inline"
          id="quick-add-input"
          placeholder="Add a task... press Enter"
          aria-label="Quick add a task"
        />
      </div>

      <div class="task-filters">
        ${[`all`,`active`,`completed`].map(e=>`
          <button class="task-filter-btn ${x===e?`active`:``}" data-filter="${e}">
            ${e.charAt(0).toUpperCase()+e.slice(1)}
            <span class="task-filter-count">${a[e]}</span>
          </button>
        `).join(``)}
      </div>

      <div class="task-list" id="task-list">
        ${i.length===0?be():i.map(e=>ye(e)).join(``)}
      </div>
    </div>
  `;let s=e.querySelector(`#quick-add-input`);s.addEventListener(`keydown`,t=>{t.key===`Enter`&&s.value.trim()&&(xe({title:s.value.trim()}),s.value=``,S(e,n),n?.())}),e.querySelector(`#add-task-btn`).addEventListener(`click`,()=>{Te(e,n)}),e.querySelectorAll(`.task-filter-btn`).forEach(t=>{t.addEventListener(`click`,()=>{x=t.dataset.filter,S(e,n)})}),e.querySelectorAll(`.task-checkbox`).forEach(t=>{t.addEventListener(`click`,()=>{Se(t.dataset.id),S(e,n),n?.()}),t.addEventListener(`keydown`,r=>{(r.key===`Enter`||r.key===` `)&&(r.preventDefault(),Se(t.dataset.id),S(e,n),n?.())})}),e.querySelectorAll(`.task-edit-btn`).forEach(t=>{t.addEventListener(`click`,()=>{Ee(t.dataset.id,e,n)})}),e.querySelectorAll(`.task-delete-btn`).forEach(t=>{t.addEventListener(`click`,()=>{we(t.dataset.id),S(e,n),n?.(),Q(`Task deleted`)})}),De(e,n)}function ye(e){let n=e.dueDate?`<span class="task-due ${v(e.dueDate)&&!e.completed?`overdue`:``}">
        ${fe(e.dueDate)?`Today`:_(e.dueDate)}
       </span>`:``;return`
    <div class="task-item ${e.completed?`completed`:``}" data-id="${e.id}" draggable="true">
      <div class="task-checkbox ${e.completed?`checked`:``}" data-id="${e.id}" role="checkbox" aria-checked="${e.completed}" tabindex="0">
        ${t.check}
      </div>
      <div class="task-body">
        <span class="task-title">${Oe(e.title)}</span>
        <div class="task-meta">
          <span class="task-priority p${e.priority||4}" title="Priority ${e.priority||4}"></span>
          ${n}
        </div>
      </div>
      <div class="task-actions">
        <button class="task-action-btn task-edit-btn" data-id="${e.id}" aria-label="Edit task" title="Edit">
          ${t.edit}
        </button>
        <button class="task-action-btn delete task-delete-btn" data-id="${e.id}" aria-label="Delete task" title="Delete">
          ${t.trash}
        </button>
      </div>
    </div>
  `}function be(){let e={all:{title:`No tasks yet`,desc:`Add your first task to get started`},active:{title:`All done!`,desc:`No active tasks remaining`},completed:{title:`Nothing completed yet`,desc:`Complete a task to see it here`}}[x];return`
    <div class="empty-state">
      <div class="empty-state-icon">${t.inbox}</div>
      <div class="empty-state-title">${e.title}</div>
      <div class="empty-state-desc">${e.desc}</div>
      <div style="margin-top: 8px;">
        <span class="empty-state-kbd">N</span>
        <span style="font-size: 12px; color: var(--text-muted); margin-left: 4px;">to add a task</span>
      </div>
    </div>
  `}function xe({title:e,priority:t=4,dueDate:n=null}){let r=o();r.unshift({id:ge(),title:e,priority:t,dueDate:n,completed:!1,completedAt:null,createdAt:new Date().toISOString()}),s(r)}function Se(e){let t=o(),n=t.find(t=>t.id===e);n&&(n.completed=!n.completed,n.completedAt=n.completed?new Date().toISOString():null,s(t))}function Ce(e,t){let n=o(),r=n.findIndex(t=>t.id===e);r!==-1&&(n[r]={...n[r],...t},s(n))}function we(e){s(o().filter(t=>t.id!==e))}function Te(e,t){let n=document.createElement(`div`);n.innerHTML=`
    <div class="form-field">
      <label class="form-label" for="task-title-input">Title</label>
      <input type="text" class="input" id="task-title-input" placeholder="What needs to be done?" />
    </div>
    <div class="form-row">
      <div class="form-field">
        <label class="form-label">Priority</label>
        <div class="priority-pills">
          <button class="priority-pill" data-priority="1"><span class="dot" style="background:var(--red)"></span>P1</button>
          <button class="priority-pill" data-priority="2"><span class="dot" style="background:var(--amber)"></span>P2</button>
          <button class="priority-pill" data-priority="3"><span class="dot" style="background:var(--accent)"></span>P3</button>
          <button class="priority-pill selected" data-priority="4"><span class="dot" style="background:var(--text-muted)"></span>P4</button>
        </div>
      </div>
    </div>
    <div class="form-field">
      <label class="form-label" for="task-due-input">Due Date (optional)</label>
      <input type="date" class="input" id="task-due-input" />
    </div>
  `;let r=4;n.querySelectorAll(`.priority-pill`).forEach(e=>{e.addEventListener(`click`,()=>{n.querySelectorAll(`.priority-pill`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),r=parseInt(e.dataset.priority)})});let i=document.createElement(`div`);i.style.display=`flex`,i.style.gap=`12px`,i.style.justifyContent=`flex-end`,i.style.width=`100%`;let a=document.createElement(`button`);a.className=`btn btn-secondary`,a.textContent=`Cancel`;let o=document.createElement(`button`);o.className=`btn btn-primary`,o.textContent=`Add Task`,i.appendChild(a),i.appendChild(o);let s=b({title:`New Task`,body:n,footer:i});a.addEventListener(`click`,()=>s.close()),o.addEventListener(`click`,()=>{let i=n.querySelector(`#task-title-input`).value.trim();if(!i)return;let a=n.querySelector(`#task-due-input`).value||null;xe({title:i,priority:r,dueDate:a}),s.close(),S(e,t),t?.(),Q(`Task added`)}),n.querySelector(`#task-title-input`).addEventListener(`keydown`,e=>{e.key===`Enter`&&o.click()})}function Ee(e,t,n){let r=o().find(t=>t.id===e);if(!r)return;let i=document.createElement(`div`);i.innerHTML=`
    <div class="form-field">
      <label class="form-label" for="edit-title-input">Title</label>
      <input type="text" class="input" id="edit-title-input" value="${ke(r.title)}" />
    </div>
    <div class="form-row">
      <div class="form-field">
        <label class="form-label">Priority</label>
        <div class="priority-pills">
          <button class="priority-pill ${r.priority===1?`selected`:``}" data-priority="1"><span class="dot" style="background:var(--red)"></span>P1</button>
          <button class="priority-pill ${r.priority===2?`selected`:``}" data-priority="2"><span class="dot" style="background:var(--amber)"></span>P2</button>
          <button class="priority-pill ${r.priority===3?`selected`:``}" data-priority="3"><span class="dot" style="background:var(--accent)"></span>P3</button>
          <button class="priority-pill ${(r.priority||4)===4?`selected`:``}" data-priority="4"><span class="dot" style="background:var(--text-muted)"></span>P4</button>
        </div>
      </div>
    </div>
    <div class="form-field">
      <label class="form-label" for="edit-due-input">Due Date</label>
      <input type="date" class="input" id="edit-due-input" value="${r.dueDate||``}" />
    </div>
  `;let a=r.priority||4;i.querySelectorAll(`.priority-pill`).forEach(e=>{e.addEventListener(`click`,()=>{i.querySelectorAll(`.priority-pill`).forEach(e=>e.classList.remove(`selected`)),e.classList.add(`selected`),a=parseInt(e.dataset.priority)})});let s=document.createElement(`div`);s.style.display=`flex`,s.style.gap=`12px`,s.style.justifyContent=`flex-end`,s.style.width=`100%`;let c=document.createElement(`button`);c.className=`btn btn-secondary`,c.textContent=`Cancel`;let l=document.createElement(`button`);l.className=`btn btn-primary`,l.textContent=`Save`,s.appendChild(c),s.appendChild(l);let u=b({title:`Edit Task`,body:i,footer:s});c.addEventListener(`click`,()=>u.close()),l.addEventListener(`click`,()=>{let r=i.querySelector(`#edit-title-input`).value.trim();if(!r)return;let o=i.querySelector(`#edit-due-input`).value||null;Ce(e,{title:r,priority:a,dueDate:o}),u.close(),S(t,n),n?.(),Q(`Task updated`)}),i.querySelector(`#edit-title-input`).addEventListener(`keydown`,e=>{e.key===`Enter`&&l.click()})}function De(e,t){let n=e.querySelector(`#task-list`);if(!n)return;let r=null;n.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.task-item`);t&&(r=t.dataset.id,t.classList.add(`dragging`),e.dataTransfer.effectAllowed=`move`)}),n.addEventListener(`dragend`,e=>{let t=e.target.closest(`.task-item`);t&&t.classList.remove(`dragging`),n.querySelectorAll(`.task-item`).forEach(e=>e.classList.remove(`drag-over`))}),n.addEventListener(`dragover`,e=>{e.preventDefault();let t=e.target.closest(`.task-item`);!t||t.dataset.id===r||(n.querySelectorAll(`.task-item`).forEach(e=>e.classList.remove(`drag-over`)),t.classList.add(`drag-over`))}),n.addEventListener(`drop`,n=>{n.preventDefault();let i=n.target.closest(`.task-item`);if(!i||!r)return;let a=i.dataset.id;if(r===a)return;let c=o(),l=c.findIndex(e=>e.id===r),u=c.findIndex(e=>e.id===a);if(l!==-1&&u!==-1){let[n]=c.splice(l,1);c.splice(u,0,n),s(c),S(e,t),t?.()}r=null})}function Oe(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}function ke(e){return e.replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function Ae(){return o().filter(e=>!e.completed)}var C=!1;async function je(){return`Notification`in window?Notification.permission===`granted`?(C=!0,!0):Notification.permission===`denied`?!1:(C=await Notification.requestPermission()===`granted`,C):!1}function Me(){return`Notification`in window&&Notification.permission===`granted`}function w(e,t={}){if(!Me())return null;try{let n=new Notification(e,{icon:`/favicon.svg`,badge:`/favicon.svg`,silent:!1,...t});return setTimeout(()=>n.close(),1e4),n}catch{return null}}var T=null,E=`rem_last_reminder_check_at`;function Ne(e,t){Pe();let n=Date.now()-6e4;try{let e=Number(localStorage.getItem(E));Number.isFinite(e)&&e>0&&(n=e)}catch{}T=setInterval(()=>{let r=e(),i=Date.now();r.forEach(e=>{if(e.dismissed)return;let r=new Date(e.datetime).getTime();r<=i&&r>n&&t(e)}),n=i;try{localStorage.setItem(E,String(n))}catch{}},5e3)}function Pe(){T&&=(clearInterval(T),null)}function D(){try{let e=new(window.AudioContext||window.webkitAudioContext),t=(t,n,r)=>{let i=e.createOscillator(),a=e.createGain();i.connect(a),a.connect(e.destination),i.type=`sine`,i.frequency.setValueAtTime(t,n),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.3,n+.02),a.gain.exponentialRampToValueAtTime(.001,n+r),i.start(n),i.stop(n+r)},n=e.currentTime;t(880,n,.3),t(1108.73,n+.15,.4),setTimeout(()=>e.close(),1e3)}catch{}}var O=null;function Fe(){return Date.now().toString(36)+Math.random().toString(36).substr(2,5)}function k(e,n){let r=c().sort((e,t)=>e.dismissed&&!t.dismissed?1:!e.dismissed&&t.dismissed?-1:new Date(e.datetime)-new Date(t.datetime));r.filter(e=>!e.dismissed&&!v(e.datetime)).length,r.filter(e=>!e.dismissed&&v(e.datetime)).length,e.innerHTML=`
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Reminders</h1>
          <span class="page-count">${r.length}</span>
        </div>
        <button class="btn btn-primary" id="add-reminder-btn">
          ${t.plus}
          <span>Add Reminder</span>
        </button>
      </div>

      <div class="reminder-list" id="reminder-list">
        ${r.length===0?Le():r.map(e=>Ie(e)).join(``)}
      </div>
    </div>
  `,e.querySelector(`#add-reminder-btn`).addEventListener(`click`,()=>{He(e,n)}),e.querySelectorAll(`.reminder-dismiss-btn`).forEach(t=>{t.addEventListener(`click`,()=>{ze(t.dataset.id),k(e,n),n?.(),Q(`Reminder dismissed`)})}),e.querySelectorAll(`.reminder-delete-btn`).forEach(t=>{t.addEventListener(`click`,()=>{Be(t.dataset.id),k(e,n),n?.(),Q(`Reminder deleted`)})}),e.querySelectorAll(`.reminder-snooze-btn`).forEach(t=>{t.addEventListener(`click`,()=>{Ve(t.dataset.id,parseInt(t.dataset.minutes)),k(e,n),n?.(),Q(`Snoozed for ${t.textContent.trim()}`)})}),Ue(e,n)}function Ie(e){let n=!e.dismissed&&v(e.datetime),r=e.dismissed,i=r?`dismissed`:n?`overdue`:`upcoming`;return`
    <div class="reminder-card" data-id="${e.id}">
      <div class="reminder-indicator ${i}"></div>
      <div class="reminder-body">
        <div class="reminder-title" ${r?`style="text-decoration: line-through; color: var(--text-muted);"`:``}>
          ${Ke(e.title)}
        </div>
        <div class="reminder-time">
          <span>${de(e.datetime)}</span>
          ${r?``:`
            <span class="reminder-countdown ${n?`overdue`:``}" data-time="${e.datetime}">
              ${le(e.datetime)}
            </span>
          `}
        </div>
        ${r?``:`
          <div class="reminder-actions">
            <button class="reminder-snooze-btn" data-id="${e.id}" data-minutes="15">+15m</button>
            <button class="reminder-snooze-btn" data-id="${e.id}" data-minutes="60">+1h</button>
            <button class="reminder-snooze-btn" data-id="${e.id}" data-minutes="1440">+1d</button>
          </div>
        `}
      </div>
      <div class="reminder-card-actions">
        ${r?``:`
          <button class="btn-icon reminder-dismiss-btn" data-id="${e.id}" aria-label="Dismiss reminder" title="Dismiss">
            ${t.checkCircle}
          </button>
        `}
        <button class="btn-icon btn-danger reminder-delete-btn" data-id="${e.id}" aria-label="Delete reminder" title="Delete">
          ${t.trash}
        </button>
      </div>
    </div>
  `}function Le(){return`
    <div class="empty-state">
      <div class="empty-state-icon">${t.bell}</div>
      <div class="empty-state-title">No reminders</div>
      <div class="empty-state-desc">Set a reminder so you never forget what matters.</div>
      <div style="margin-top: 8px;">
        <span class="empty-state-kbd">N</span>
        <span style="font-size: 12px; color: var(--text-muted); margin-left: 4px;">to add a reminder</span>
      </div>
    </div>
  `}function Re({title:e,datetime:t}){let n=c();n.push({id:Fe(),title:e,datetime:t,dismissed:!1,createdAt:new Date().toISOString()}),l(n),je()}function ze(e){let t=c(),n=t.find(t=>t.id===e);n&&(n.dismissed=!0,l(t))}function Be(e){l(c().filter(t=>t.id!==e))}function Ve(e,t){let n=c(),r=n.find(t=>t.id===e);r&&(r.datetime=new Date(Date.now()+t*60*1e3).toISOString(),r.dismissed=!1,l(n))}function He(e,t){let n=new Date(Date.now()+3600*1e3),r=document.createElement(`div`);r.innerHTML=`
    <div class="form-field">
      <label class="form-label" for="reminder-title-input">What to remember</label>
      <input type="text" class="input" id="reminder-title-input" placeholder="e.g., Team standup call" />
    </div>
    <div class="form-field">
      <label class="form-label" for="reminder-time-input">When</label>
      <input type="datetime-local" class="input" id="reminder-time-input" value="${pe(n)}" />
    </div>
  `;let i=document.createElement(`div`);i.style.display=`flex`,i.style.gap=`12px`,i.style.justifyContent=`flex-end`,i.style.width=`100%`;let a=document.createElement(`button`);a.className=`btn btn-secondary`,a.textContent=`Cancel`;let o=document.createElement(`button`);o.className=`btn btn-primary`,o.textContent=`Set Reminder`,i.appendChild(a),i.appendChild(o);let s=b({title:`New Reminder`,body:r,footer:i});a.addEventListener(`click`,()=>s.close()),o.addEventListener(`click`,()=>{let n=r.querySelector(`#reminder-title-input`).value.trim(),i=r.querySelector(`#reminder-time-input`).value;!n||!i||(Re({title:n,datetime:new Date(i).toISOString()}),s.close(),k(e,t),t?.(),Q(`Reminder set`))}),r.querySelector(`#reminder-title-input`).addEventListener(`keydown`,e=>{e.key===`Enter`&&o.click()})}function Ue(e,t){clearInterval(O),O=setInterval(()=>{e.querySelectorAll(`.reminder-countdown`).forEach(e=>{let t=e.dataset.time;t&&(e.textContent=le(t),v(t)&&e.classList.add(`overdue`))})},3e4)}function We(){clearInterval(O)}function Ge(e){w(`⏰ ${e.title}`,{body:de(e.datetime),tag:`reminder-${e.id}`,requireInteraction:!0})}function Ke(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}var A=null,j={container:null,onUpdate:null},M=!1,N=!1,P={mode:`focus`,running:!1,totalSeconds:0,remaining:0,session:1,linkedTaskId:null},F={focus:{label:`Focus`,color:`var(--accent)`},shortBreak:{label:`Short Break`,color:`var(--green)`},longBreak:{label:`Long Break`,color:`var(--amber)`}},qe=60;function I(e){let t=p();switch(e){case`focus`:return t.focusDuration*60;case`shortBreak`:return t.shortBreak*60;case`longBreak`:return t.longBreak*60;default:return 1500}}function L(){f({...P,updatedAt:Date.now()})}function Je(){if(M)return;M=!0;let e=ne();if(!e||typeof e!=`object`)return;let t=F[e.mode]?e.mode:`focus`,n=Number.isFinite(e.totalSeconds)&&e.totalSeconds>0?Math.floor(e.totalSeconds):I(t),r=Number.isFinite(e.remaining)?Math.floor(e.remaining):n;if(r=Math.max(0,Math.min(r,n)),P.mode=t,P.totalSeconds=n,P.remaining=r,P.running=!!e.running,P.session=Number.isFinite(e.session)&&e.session>0?Math.floor(e.session):1,P.linkedTaskId=typeof e.linkedTaskId==`string`&&e.linkedTaskId?e.linkedTaskId:null,P.running){let t=Number(e.updatedAt);if(Number.isFinite(t)&&t>0){let e=Math.floor((Date.now()-t)/1e3);e>0&&(P.remaining=Math.max(0,P.remaining-e))}P.remaining<=0&&(P.running=!1,N=!0)}}function R(){A||(A=new Worker(new URL(`/assets/timer-worker-CqWBV2rM.js`,``+import.meta.url),{type:`module`}),A.onmessage=e=>{let{type:t,remaining:n}=e.data;t===`tick`&&(P.remaining=n,L(),j.container&&$e(j.container)),t===`complete`&&z()})}function z(){P.running=!1;let e=p();if(P.mode===`focus`){let t=e.focusDuration;d(t),e.soundEnabled&&D(),w(`Focus session complete!`,{body:`${t} minutes of focused work. Time for a break.`});let n=e.sessionsBeforeLong||4;P.session>=n?(P.mode=`longBreak`,P.session=1):(P.mode=`shortBreak`,P.session+=1)}else p().soundEnabled&&D(),w(`Break is over!`,{body:`Ready to focus again?`}),P.mode=`focus`;P.totalSeconds=I(P.mode),P.remaining=P.totalSeconds,e.autoStartBreaks&&P.mode!==`focus`&&V(),L(),j.container&&B(j.container,j.onUpdate)}function B(e,n){if(Je(),j.container=e,j.onUpdate=n,N){N=!1,z();return}let r=p(),i=ee(),a=te(),o=r.sessionsBeforeLong||4;P.totalSeconds||(P.totalSeconds=I(P.mode),P.remaining=P.totalSeconds,L());let s=Ae().find(e=>e.id===P.linkedTaskId),c=2*Math.PI*125,l=c*(1-(P.totalSeconds>0?P.remaining/P.totalSeconds:1)),u=F[P.mode].color;e.innerHTML=`
    <div class="content-inner">
      <div class="page-header">
        <div class="page-header-left">
          <h1 class="heading-xl">Focus</h1>
        </div>
      </div>

      <div class="pomodoro-container">
        <!-- Mode Selector -->
        <div class="pomodoro-modes">
          ${Object.entries(F).map(([e,t])=>`
            <button class="pomodoro-mode-btn ${P.mode===e?`active`:``}" data-mode="${e}"
              style="${P.mode===e?`background: ${t.color}`:``}">
              ${t.label}
            </button>
          `).join(``)}
        </div>

        <!-- Timer Ring -->
        <div class="timer-ring-container">
          <div class="timer-ring-glow ${P.running?`active`:``}" style="background: radial-gradient(circle at center, ${u} 0%, transparent 60%); opacity: ${P.running?.15:0};"></div>
          <svg class="timer-svg" viewBox="0 0 260 260">
            <circle class="timer-track" cx="130" cy="130" r="125" />
            <circle class="timer-progress" cx="130" cy="130" r="125"
              style="stroke: ${u}; stroke-dasharray: ${c}; stroke-dashoffset: ${l};"
            />
          </svg>
          <div class="timer-display">
            <div class="timer-time" id="timer-time">${y(P.remaining)}</div>
            <div class="timer-label">${F[P.mode].label}</div>
            ${P.mode===`focus`?`<div class="timer-session">Session ${P.session} of ${o}</div>`:``}
          </div>
        </div>

        <!-- Controls -->
        <div class="pomodoro-controls">
          <button class="pomodoro-secondary-btn" id="reset-btn" aria-label="Reset timer" title="Reset">
            ${t.rotateCcw}
          </button>
          <button class="pomodoro-play-btn" id="play-btn" aria-label="${P.running?`Pause`:`Start`}" title="${P.running?`Pause`:`Start`}"
            style="background: ${u}">
            ${P.running?t.pause:t.play}
          </button>
          <button class="pomodoro-secondary-btn" id="skip-btn" aria-label="Skip to next" title="Skip">
            ${t.skipForward}
          </button>
        </div>

        <div class="timer-adjuster" role="group" aria-label="Timer adjuster">
          <span class="timer-adjuster-label">Adjust</span>
          <div class="timer-adjuster-actions">
            <button class="timer-adjust-btn" data-adjust="-5" aria-label="Subtract 5 minutes">-5m</button>
            <button class="timer-adjust-btn" data-adjust="-1" aria-label="Subtract 1 minute">-1m</button>
            <button class="timer-adjust-btn" data-adjust="1" aria-label="Add 1 minute">+1m</button>
            <button class="timer-adjust-btn" data-adjust="5" aria-label="Add 5 minutes">+5m</button>
          </div>
        </div>

        <!-- Task Link -->
        <div class="pomodoro-task-link" id="task-link-btn" tabindex="0" role="button">
          ${t.link}
          <div>
            <div class="pomodoro-task-link-label">${s?`Focusing on`:`Link a task`}</div>
            ${s?`<div class="pomodoro-task-link-name">${rt(s.title)}</div>`:`<div class="pomodoro-task-link-name" style="color: var(--text-muted)">Select a task to focus on</div>`}
          </div>
        </div>

        <!-- Stats -->
        <div class="pomodoro-stats">
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${i.focusMinutes}</div>
            <div class="pomodoro-stat-label">Minutes</div>
          </div>
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${i.sessions}</div>
            <div class="pomodoro-stat-label">Sessions</div>
          </div>
          <div class="pomodoro-stat">
            <div class="pomodoro-stat-value">${a}</div>
            <div class="pomodoro-stat-label">Day Streak</div>
          </div>
        </div>
      </div>
    </div>
  `,R(),P.running&&A.postMessage({type:`start`,seconds:P.remaining}),e.querySelectorAll(`.pomodoro-mode-btn`).forEach(t=>{t.addEventListener(`click`,()=>{P.running||(P.mode=t.dataset.mode,P.totalSeconds=I(P.mode),P.remaining=P.totalSeconds,L(),B(e,n))})}),e.querySelector(`#play-btn`).addEventListener(`click`,()=>{P.running?Ye():V(),B(e,n)}),e.querySelector(`#reset-btn`).addEventListener(`click`,()=>{Xe(),B(e,n)}),e.querySelector(`#skip-btn`).addEventListener(`click`,()=>{Ze()}),e.querySelector(`#task-link-btn`).addEventListener(`click`,()=>{et(e,n)}),e.querySelectorAll(`.timer-adjust-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let r=Number(t.dataset.adjust);!Number.isFinite(r)||r===0||(Qe(r),B(e,n))})})}function V(){A||R(),P.running=!0,A.postMessage({type:`start`,seconds:P.remaining}),L()}function Ye(){P.running=!1,A?.postMessage({type:`pause`}),L()}function Xe(){P.running=!1,A?.postMessage({type:`reset`,seconds:0}),P.totalSeconds=I(P.mode),P.remaining=P.totalSeconds,L()}function Ze(){P.running=!1,A?.postMessage({type:`reset`,seconds:0}),z()}function Qe(e){P.totalSeconds||=I(P.mode);let t=e*60,n=Math.max(qe,P.remaining+t),r=n-P.remaining;P.remaining=n,P.totalSeconds=Math.max(qe,P.totalSeconds+r),P.running&&A&&A.postMessage({type:`start`,seconds:P.remaining}),L()}function $e(e){let t=e.querySelector(`#timer-time`);t&&(t.textContent=y(P.remaining));let n=e.querySelector(`.timer-progress`);if(n){let e=2*Math.PI*125*(1-(P.totalSeconds>0?P.remaining/P.totalSeconds:1));n.style.strokeDashoffset=e}P.running&&(document.title=`${y(P.remaining)} — Rem`)}function et(e,n){let r=Ae(),i=document.createElement(`div`);r.length===0?i.innerHTML=`
      <div class="empty-state" style="padding: 24px 0;">
        <div class="empty-state-icon">${t.inbox}</div>
        <div class="empty-state-title">No active tasks</div>
        <div class="empty-state-desc">Add a task first, then link it here.</div>
      </div>
    `:i.innerHTML=`
      <div style="display: flex; flex-direction: column; gap: 4px;">
        <button class="task-item ${P.linkedTaskId?``:`active`}" data-task-id="" style="cursor: pointer; border: 1px solid ${P.linkedTaskId?`transparent`:`var(--accent)`}; margin-bottom: 4px;">
          <div class="task-body">
            <span class="task-title" style="color: var(--text-muted)">No task (free focus)</span>
          </div>
        </button>
        ${r.map(e=>`
          <button class="task-item ${P.linkedTaskId===e.id?`active`:``}" data-task-id="${e.id}" style="cursor: pointer; border: 1px solid ${P.linkedTaskId===e.id?`var(--accent)`:`transparent`};">
            <span class="task-priority p${e.priority||4}"></span>
            <div class="task-body">
              <span class="task-title">${rt(e.title)}</span>
            </div>
          </button>
        `).join(``)}
      </div>
    `;let{close:a}=b({title:`Focus on a task`,body:i});i.querySelectorAll(`.task-item[data-task-id]`).forEach(t=>{t.addEventListener(`click`,()=>{P.linkedTaskId=t.dataset.taskId||null,L(),a(),B(e,n)})})}function tt(){j.container=null,j.onUpdate=null}function nt(e,t){j.container=e,j.onUpdate=t,P.running?Ye():(A||R(),V()),B(e,t)}function rt(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}var H=`tasks`,U=document.getElementById(`sidebar`),W=document.getElementById(`content`),G=document.createElement(`button`);G.className=`mobile-menu-btn`,G.id=`mobile-menu-btn`,G.setAttribute(`aria-label`,`Open navigation menu`),G.innerHTML=t.menu,document.body.appendChild(G),G.addEventListener(`click`,()=>{U.classList.toggle(`open`)});var K=document.createElement(`nav`);K.className=`mobile-nav`,K.id=`mobile-nav`,document.body.appendChild(K);var q=document.createElement(`div`);q.className=`toast-container`,q.id=`toast-container`,document.body.appendChild(q);var J=document.createElement(`input`);J.type=`file`,J.accept=`.json`,J.style.display=`none`,J.id=`import-file-input`,document.body.appendChild(J),J.addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=e=>{ae(e.target.result)?(Q(`Data imported successfully`),Z()):Q(`Import failed — invalid file`),J.value=``},n.readAsText(t)});var Y={onExport:$,onImport:()=>J.click()};function X(e){e!==H&&(H===`reminders`&&We(),H===`focus`&&tt(),H=e,window.location.hash=e,Z(),U.classList.remove(`open`))}function Z(){switch(m(U,H,X,Y),se(K,H,X),H){case`tasks`:S(W,()=>m(U,H,X,Y));break;case`reminders`:k(W,()=>m(U,H,X,Y));break;case`focus`:B(W,()=>m(U,H,X,Y));break}H!==`focus`&&(document.title=`Rem — Focus. Remember. Ship.`)}function it(){document.addEventListener(`keydown`,e=>{let t=e.target.tagName.toLowerCase();if(t===`input`||t===`textarea`||t===`select`)return;let n=document.getElementById(`active-modal`);if(n){e.key===`Escape`&&n.remove();return}switch(e.key){case`1`:X(`tasks`);break;case`2`:X(`reminders`);break;case`3`:X(`focus`);break;case` `:H===`focus`&&(e.preventDefault(),nt(W,()=>m(U,H,X,Y)));break;case`n`:case`N`:if(e.preventDefault(),H===`tasks`){let e=W.querySelector(`#add-task-btn`);e&&e.click()}else if(H===`reminders`){let e=W.querySelector(`#add-reminder-btn`);e&&e.click()}break;case`e`:case`E`:(e.ctrlKey||e.metaKey)&&(e.preventDefault(),$());break;case`Escape`:U.classList.remove(`open`);break}})}function Q(e,n=3e3){let r=document.createElement(`div`);r.className=`toast`,r.innerHTML=`
    <span>${t.checkCircle}</span>
    <span>${e}</span>
  `,q.appendChild(r),setTimeout(()=>{r.classList.add(`toast-exit`),setTimeout(()=>r.remove(),200)},n)}function $(){let e=ie(),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`rem-backup-${new Date().toISOString().split(`T`)[0]}.json`,r.click(),URL.revokeObjectURL(n),Q(`Data exported`)}function at(){let e=window.location.hash.replace(`#`,``);[`tasks`,`reminders`,`focus`].includes(e)&&(H=e),Z(),it(),Ne(c,Ge),window.addEventListener(`hashchange`,()=>{let e=window.location.hash.replace(`#`,``);[`tasks`,`reminders`,`focus`].includes(e)&&e!==H&&(H=e,Z())}),W.addEventListener(`click`,()=>{U.classList.remove(`open`)})}at();