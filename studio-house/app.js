(function () {
  'use strict';
  const pages={
    overview:{
      chapter:'00 / WELCOME', scene:'STUDIO HOUSE',
      html:'<h1>Dipanko<em>Misra.</em></h1><p class="intro">ECE undergraduate and full-stack developer exploring interactive web experiences, Java and 3D graphics.</p><div class="actions"><a class="button primary" href="#about">Explore the house <span aria-hidden="true">↗</span></a><a class="button" href="#projects">View projects</a></div><div class="facts"><span class="tag">Java</span><span class="tag">JavaScript</span><span class="tag">Three.js</span></div>'
    },
    about:{
      chapter:'01 / ABOUT', scene:'LOUNGE',
      html:'<h2>About me</h2><p class="intro">I’m Dipanko Misra, an Electronics and Communication Engineering undergraduate who builds interactive web applications and visual experiences.</p><div class="detail-list"><div class="detail-item"><strong>Education</strong><p>B.Tech, Electronics and Communication Engineering<br>Techno India University · 2023–Present</p></div><div class="detail-item"><strong>Coursework</strong><p>Apna College Delta Full-Stack Web Development and Alpha Java &amp; Data Structures and Algorithms.</p></div></div><div class="actions"><a class="button primary" href="#skills">Explore skills ↗</a></div>'
    },
    skills:{
      chapter:'02 / SKILLS', scene:'WORKBENCH',
      html:'<h2>Technical skills</h2><p class="intro">The tools and concepts behind my projects.</p><div class="detail-list"><div class="detail-item"><strong>Languages</strong><p>Java, JavaScript, Python, C</p></div><div class="detail-item"><strong>Web development</strong><p>HTML, CSS, React, Redux Toolkit, Node.js, Express.js, REST APIs, SQL, MongoDB</p></div><div class="detail-item"><strong>Graphics &amp; tools</strong><p>Three.js, Cannon.js, GSAP, Git, GitHub</p></div><div class="detail-item"><strong>Java &amp; DSA</strong><p>OOP, Collections Framework, recursion, trees, graphs, dynamic programming</p></div></div>'
    },
    projects:{
      chapter:'03 / PROJECTS', scene:'PROJECT GALLERY',
      html:'<h2>Selected projects</h2><div class="detail-list"><div class="detail-item"><strong>Text Creator</strong><div class="project-tech">JAVASCRIPT · THREE.JS · GSAP</div><p>Animated 12,000 particles between a rotating sphere and user-entered text.</p><a href="https://alpha231001002001.github.io/Text-Creator/" target="_blank" rel="noreferrer">Demo ↗</a> · <a href="https://github.com/Alpha231001002001/Text-Creator" target="_blank" rel="noreferrer">Source ↗</a></div><div class="detail-item"><strong>3D Stack Game</strong><div class="project-tech">JAVASCRIPT · THREE.JS · CANNON.JS</div><p>Physics-based block stacking with overlap detection, trimming and score tracking.</p><a href="https://alpha231001002001.github.io/stack-game/" target="_blank" rel="noreferrer">Demo ↗</a> · <a href="https://github.com/Alpha231001002001/stack-game" target="_blank" rel="noreferrer">Source ↗</a></div><div class="detail-item"><strong>Currency Converter</strong><div class="project-tech">JAVASCRIPT · REST API</div><p>Exchange-rate requests, currency selection and amount validation.</p><a href="https://alpha231001002001.github.io/JS-Projects/currency-converter/h.html" target="_blank" rel="noreferrer">Demo ↗</a> · <a href="https://github.com/Alpha231001002001/JS-Projects/tree/main/currency-converter" target="_blank" rel="noreferrer">Source ↗</a></div><div class="detail-item"><strong>Simon Memory Game</strong><div class="project-tech">JAVASCRIPT · HTML · CSS</div><p>Responsive memory game with keyboard and pad input.</p><a href="https://alpha231001002001.github.io/simon-game/" target="_blank" rel="noreferrer">Demo ↗</a> · <a href="https://github.com/Alpha231001002001/simon-game" target="_blank" rel="noreferrer">Source ↗</a></div></div>'
    },
    contact:{
      chapter:'04 / CONTACT', scene:'CONTACT DESK',
      html:'<h2>Get in touch</h2><p class="intro">Have a project or an entry-level development opportunity in mind? I’d love to hear from you.</p><div class="actions"><a class="button primary" href="mailto:misradipanko@gmail.com">Email me ↗</a></div><div class="detail-list"><div class="detail-item"><strong>GitHub</strong><a href="https://github.com/Alpha231001002001" target="_blank" rel="noreferrer">Alpha231001002001 ↗</a></div><div class="detail-item"><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/dipanko-misra-a06257354" target="_blank" rel="noreferrer">Dipanko Misra ↗</a></div></div>'
    }
  };
  const escapeText = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  pages.skills.html='<h2>Technical skills</h2><p class="intro">Languages, tools and concepts from my development work and coursework.</p><div class="detail-list">'+
    window.PortfolioData.skills.map(([name,description])=>'<div class="detail-item"><strong>'+escapeText(name)+'</strong><p>'+escapeText(description)+'</p></div>').join('')+'</div>';
  pages.projects.html='<h2>Projects</h2><div class="detail-list">'+window.PortfolioData.projects.map(project=>
    '<div class="detail-item"><strong>'+escapeText(project.name)+'</strong><div class="project-tech">'+escapeText(project.tech)+'</div><p>'+escapeText(project.description)+'</p>'+
    (project.live?'<a href="'+escapeText(project.live)+'" target="_blank" rel="noreferrer">Demo ↗</a> · ':'')+
    '<a href="https://github.com/Alpha231001002001/'+escapeText(project.repo)+'" target="_blank" rel="noreferrer">Source ↗</a></div>'
  ).join('')+'</div>';
  function showRoom() {
    const key=location.hash.slice(1);
    const room=Object.hasOwn(pages,key)?key:'overview';
    const page=pages[room];
    document.getElementById('chapter').textContent=page.chapter;
    document.getElementById('scene-name').textContent=page.scene;
    document.getElementById('story-content').innerHTML=page.html;
    document.getElementById('story-content').className=room;
    document.querySelectorAll('.room-nav a').forEach(a=>{
      if(a.dataset.room===room) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    document.getElementById('hotspots').classList.toggle('hidden',room!=='overview');
    window.StudioScene.select(room);
  }
  document.querySelectorAll('.hotspot').forEach(button=>{
    button.addEventListener('click',()=>{ location.hash=button.dataset.room; });
  });
  document.getElementById('reset-view').addEventListener('click',()=>window.StudioScene.reset());
  window.addEventListener('hashchange',showRoom);
  showRoom();
})();
