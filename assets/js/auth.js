(() => {
  'use strict';
  const USERS_KEY='bsena_users_v2', DEMO_KEY='SENA-DEMO-2026';
  const demoUsers=[
    {id:'u-admin',name:'María Fernanda Torres',email:'admin.general@bienestar.sena.edu.co',password:'Admin#2026',role:'admin-general',roleName:'Administradora general',area:'Bienestar institucional',status:'Activo'},
    {id:'u-area',name:'Carlos Andrés Rojas',email:'admin.area@bienestar.sena.edu.co',password:'Area#2026',role:'admin-area',roleName:'Administrador de área',area:'Deporte y recreación',status:'Activo'},
    {id:'u-new',name:'Valentina Gómez',email:'aprendiz.nuevo@bienestar.sena.edu.co',password:'Aprendiz#2026',role:'aprendiz-nuevo',roleName:'Aprendiz nuevo',area:'Tecnología en análisis y desarrollo de software',status:'Activo',record:'2890011',program:'Análisis y Desarrollo de Software'},
    {id:'u-old',name:'Juan Camilo Pérez',email:'aprendiz.antiguo@bienestar.sena.edu.co',password:'Aprendiz#2026',role:'aprendiz-antiguo',roleName:'Aprendiz antiguo',area:'Tecnología en gestión administrativa',status:'Activo',record:'2750432',program:'Gestión Administrativa'}
  ];
  const readUsers=()=>{try{return JSON.parse(localStorage.getItem(USERS_KEY))||[]}catch{return[]}};
  const writeUsers=users=>localStorage.setItem(USERS_KEY,JSON.stringify(users));
  if(!localStorage.getItem(USERS_KEY)) writeUsers(demoUsers);
  const $=id=>document.getElementById(id);
  const setMessage=(el,msg,ok=false)=>{if(!el)return;el.textContent=msg;el.classList.toggle('success',ok)};
  document.querySelectorAll('[data-toggle-password]').forEach(btn=>btn.addEventListener('click',()=>{const input=$(btn.dataset.togglePassword);input.type=input.type==='password'?'text':'password';btn.setAttribute('aria-label',input.type==='password'?'Mostrar contraseña':'Ocultar contraseña')}));

  const loginForm=$('loginForm');
  if(loginForm) loginForm.addEventListener('submit',e=>{
    e.preventDefault();const email=$('loginEmail').value.trim().toLowerCase(),password=$('loginPassword').value;const msg=$('loginMessage');
    const lock=Number(sessionStorage.getItem('bsena_lock_until')||0);if(Date.now()<lock){setMessage(msg,'Demasiados intentos. Espera un momento antes de volver a intentar.');return}
    const users=readUsers();const user=users.find(u=>u.email.toLowerCase()===email&&u.password===password);
    if(!user||user.status!=='Activo'){let attempts=Number(sessionStorage.getItem('bsena_attempts')||0)+1;sessionStorage.setItem('bsena_attempts',attempts);if(attempts>=5){sessionStorage.setItem('bsena_lock_until',Date.now()+60000);sessionStorage.removeItem('bsena_attempts');setMessage(msg,'Se alcanzó el límite de intentos. Acceso bloqueado durante 60 segundos.')}else setMessage(msg,'Correo o contraseña incorrectos, o cuenta pendiente de aprobación. Intentos restantes: '+(5-attempts));return}
    sessionStorage.removeItem('bsena_attempts');sessionStorage.removeItem('bsena_lock_until');sessionStorage.setItem('bsena_session',JSON.stringify({userId:user.id,issuedAt:Date.now(),remember:$('rememberMe')?.checked||false}));location.href='app.html#dashboard';
  });

  const openDemo=$('openDemo');if(openDemo)openDemo.addEventListener('click',()=>$('demoDialog').showModal());
  const gate=$('demoGateForm');if(gate)gate.addEventListener('submit',e=>{e.preventDefault();if($('demoKey').value!==DEMO_KEY){setMessage($('demoMessage'),'La clave de demostración no es válida.');return}$('demoDialog').close();$('demoProfiles').showModal();renderDemoProfiles()});
  function renderDemoProfiles(){const root=$('demoProfileList');if(!root)return;root.innerHTML=demoUsers.map(u=>`<button class="demo-profile" type="button" data-demo-user="${u.id}"><span class="demo-icon">${u.role==='admin-general'?'AG':u.role==='admin-area'?'AA':u.role==='aprendiz-nuevo'?'AN':'AA'}</span><span><b>${u.roleName}</b><small>${u.email}</small></span></button>`).join('');root.querySelectorAll('[data-demo-user]').forEach(btn=>btn.addEventListener('click',()=>{const u=demoUsers.find(x=>x.id===btn.dataset.demoUser);sessionStorage.setItem('bsena_session',JSON.stringify({userId:u.id,issuedAt:Date.now(),demo:true}));location.href='app.html#dashboard'}))}

  const registerForm=$('registerForm');if(registerForm)registerForm.addEventListener('submit',e=>{
    e.preventDefault();const f=new FormData(registerForm),msg=$('registerMessage');const email=String(f.get('email')).trim().toLowerCase(),password=String(f.get('password'));
    if(password!==f.get('confirmPassword')){setMessage(msg,'Las contraseñas no coinciden.');return}if(password.length<8){setMessage(msg,'La contraseña debe tener al menos 8 caracteres.');return}if(!email.endsWith('@misena.edu.co')&&!email.endsWith('@sena.edu.co')){setMessage(msg,'Utiliza tu correo institucional @misena.edu.co o @sena.edu.co.');return}
    const users=readUsers();if(users.some(u=>u.email.toLowerCase()===email||u.document===f.get('document'))){setMessage(msg,'Ya existe una cuenta con ese correo o documento.');return}
    const user={id:'reg-'+Date.now(),name:`${f.get('firstName').trim()} ${f.get('lastName').trim()}`,email,password,role:'aprendiz-nuevo',roleName:'Aprendiz nuevo',status:'Pendiente',documentType:f.get('documentType'),document:f.get('document'),phone:f.get('phone'),record:f.get('record'),program:f.get('program'),center:f.get('center'),schedule:f.get('schedule'),createdAt:new Date().toISOString()};users.push(user);writeUsers(users);registerForm.reset();setMessage(msg,'Solicitud registrada. Tu cuenta está pendiente de validación por Bienestar.',true);
  });
  const google=$('googleRegister');if(google)google.addEventListener('click',()=>alert('La autenticación con Google requiere configurar un proyecto OAuth y un backend. El botón queda como punto de integración; no se simula una autenticación real.'));
  const recover=$('recoverForm');if(recover)recover.addEventListener('submit',e=>{e.preventDefault();setMessage($('recoverMessage'),'Solicitud registrada en este prototipo. Para enviar un correo real debes conectar un servicio de autenticación.',true);recover.reset()});
})();
