/* ============================================================ */
/* admin-pages.js — All admin dashboard page scripts            */
/* ============================================================ */

/* ── Settings Page ─────────────────────────────────────────── */
function settingsInit() {
    if (!document.getElementById('teamBody')) return;
    let teamMembers = [
        {name:'Alex Harper',   role:'Super Admin',    initial:'A', color:'#0B6BA0'},
        {name:'Jordan Carter', role:'Content Manager', initial:'J', color:'#27ae60'},
        {name:'Riley Bennett', role:'User Support',    initial:'R', color:'#e67e22'},
    ];
    let editIdx = null, delIdx = null;
    const roleColors = {'Super Admin':'#0B6BA0','Content Manager':'#27ae60','User Support':'#e67e22','Admin':'#9b59b6'};

    window.renderTeam = function() {
        document.getElementById('teamBody').innerHTML = teamMembers.map((m,i) => `
            <tr>
                <td><div style="display:flex;align-items:center;gap:10px">
                    <div style="width:34px;height:34px;border-radius:50%;background:${m.color};color:#fff;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${m.initial}</div>
                    <span style="font-weight:600;font-size:13px;color:#1A1A1A">${m.name}</span>
                </div></td>
                <td><span style="font-size:12px;font-weight:600;color:${roleColors[m.role]||'#666'}">${m.role}</span></td>
                <td><div style="display:flex;gap:6px">
                    <button onclick="openEditMember(${i})" style="background:none;border:none;color:#0B6BA0;cursor:pointer;font-size:14px;padding:2px" title="Edit"><i class="bi bi-pencil"></i></button>
                    <button onclick="openDelMember(${i})" style="background:none;border:none;color:#e74c3c;cursor:pointer;font-size:14px;padding:2px" title="Remove"><i class="bi bi-trash"></i></button>
                </div></td>
            </tr>`).join('');
    };

    function showFieldErr(id, msg) {
        const el=document.getElementById('err-'+id), inp=document.getElementById(id);
        if(el){el.textContent=msg;el.style.display='block';}
        if(inp)inp.style.borderColor='#e74c3c';
    }
    function clearFieldErr(id) {
        const el=document.getElementById('err-'+id), inp=document.getElementById(id);
        if(el){el.textContent='';el.style.display='none';}
        if(inp)inp.style.borderColor='';
    }

    function showSaved(msg) {
        const t=document.createElement('div');
        t.innerHTML='<i class="bi bi-check-circle-fill" style="margin-right:8px"></i>'+msg;
        Object.assign(t.style,{position:'fixed',top:'20px',left:'50%',transform:'translateX(-50%)',background:'#27ae60',color:'#fff',padding:'12px 24px',borderRadius:'10px',fontSize:'14px',fontWeight:'700',zIndex:'9999',boxShadow:'0 4px 16px rgba(39,174,96,.3)',fontFamily:"'Inter',sans-serif",display:'flex',alignItems:'center'});
        document.body.appendChild(t);
        setTimeout(()=>t.remove(),2500);
    }

    window.saveAccount = function() {
        const name=document.getElementById('adminName').value.trim();
        const email=document.getElementById('adminEmail').value.trim();
        let ok=true;
        clearFieldErr('adminName'); clearFieldErr('adminEmail');
        if(!name){showFieldErr('adminName','Admin name is required.');ok=false;}
        if(!email){showFieldErr('adminEmail','Email is required.');ok=false;}
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showFieldErr('adminEmail','Enter a valid email.');ok=false;}
        if(!ok)return;
        showSaved('Account settings saved!');
        if(teamMembers[0]){teamMembers[0].name=name;teamMembers[0].initial=name[0].toUpperCase();renderTeam();}
    };

    window.savePlatform = function() {
        const site=document.getElementById('siteName').value.trim();
        const email=document.getElementById('contactEmail').value.trim();
        let ok=true;
        clearFieldErr('siteName'); clearFieldErr('contactEmail');
        if(!site){showFieldErr('siteName','Site name is required.');ok=false;}
        if(!email){showFieldErr('contactEmail','Contact email is required.');ok=false;}
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showFieldErr('contactEmail','Enter a valid email.');ok=false;}
        if(!ok)return;
        showSaved('Platform settings saved!');
    };

    window.openAddMember = function() {
        editIdx=null;
        document.getElementById('memberModalTitle').textContent='Add Team Member';
        document.getElementById('memberName').value='';
        document.getElementById('memberRole').value='Admin';
        document.getElementById('err-memberName').style.display='none';
        admShowModal('memberModal');
    };

    window.openEditMember = function(i) {
        editIdx=i;
        document.getElementById('memberModalTitle').textContent='Edit Team Member';
        document.getElementById('memberName').value=teamMembers[i].name;
        document.getElementById('memberRole').value=teamMembers[i].role;
        document.getElementById('err-memberName').style.display='none';
        admShowModal('memberModal');
    };

    window.saveMember = function() {
        const name=document.getElementById('memberName').value.trim();
        const role=document.getElementById('memberRole').value;
        const errEl=document.getElementById('err-memberName');
        const nameInp=document.getElementById('memberName');
        errEl.style.display='none'; nameInp.style.borderColor='';
        if(!name){errEl.textContent='Name is required.';errEl.style.display='block';nameInp.style.borderColor='#e74c3c';return;}
        const color=roleColors[role]||'#666';
        const initial=name[0].toUpperCase();
        if(editIdx!==null){teamMembers[editIdx]={name,role,initial,color};}
        else{teamMembers.push({name,role,initial,color});}
        admCloseModal('memberModal');
        renderTeam();
        showSaved(editIdx!==null?'Member updated!':'Member added!');
        editIdx=null;
    };

    window.openDelMember = function(i) {
        delIdx=i;
        document.getElementById('delMemberName').textContent='"'+teamMembers[i].name+'"';
        admShowModal('delMemberModal');
    };

    window.doDeleteMember = function() {
        if(delIdx===null)return;
        teamMembers.splice(delIdx,1);
        delIdx=null;
        admCloseModal('delMemberModal');
        renderTeam();
    };

    // Live clear errors
    ['adminName','adminEmail','siteName','contactEmail'].forEach(id=>{
        const el=document.getElementById(id);
        if(el)el.addEventListener('input',()=>clearFieldErr(id));
    });

    renderTeam();
}

/* ── Register Page ─────────────────────────────────────────── */
function registerInit() {
    if (!document.getElementById('regFullName')) return;
    let selectedGender = '';

    window.selectGender = function(g) {
        selectedGender=g;
        ['Male','Female'].forEach(s=>{
            const btn=document.getElementById('gender'+s+'Btn');
            if(btn)btn.classList.toggle('selected',g===s.toLowerCase());
        });
        const err=document.getElementById('err-gender');
        if(err){err.textContent='';err.style.display='none';}
    };

    window.toggleVis = function(id,iconId) {
        const inp=document.getElementById(id),ico=document.getElementById(iconId);
        if(inp.type==='password'){inp.type='text';ico.className='bi bi-eye-slash';}
        else{inp.type='password';ico.className='bi bi-eye';}
    };

    function showErr(id,msg){
        const e=document.getElementById('err-'+id),i=document.getElementById(id);
        if(e){e.textContent=msg;e.style.display='block';}
        if(i)i.classList.add('error');
    }
    function clearErr(id){
        const e=document.getElementById('err-'+id),i=document.getElementById(id);
        if(e){e.textContent='';e.style.display='none';}
        if(i)i.classList.remove('error');
    }
    ['regFullName','regEmail','regPass','regConfirm','regPhone'].forEach(id=>{
        const el=document.getElementById(id);
        if(el)el.addEventListener('input',()=>clearErr(id));
    });

    window.doRegister = function() {
        const name=document.getElementById('regFullName').value.trim();
        const email=document.getElementById('regEmail').value.trim();
        const pass=document.getElementById('regPass').value;
        const confirm=document.getElementById('regConfirm').value;
        const phone=document.getElementById('regPhone').value.trim();
        let ok=true;
        ['regFullName','regEmail','regPass','regConfirm','regPhone','gender'].forEach(clearErr);
        if(!name){showErr('regFullName','Full name is required.');ok=false;}
        if(!email){showErr('regEmail','Email is required.');ok=false;}
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showErr('regEmail','Enter a valid email address.');ok=false;}
        if(!pass){showErr('regPass','Password is required.');ok=false;}
        else if(pass.length<8){showErr('regPass','Minimum 8 characters.');ok=false;}
        if(!confirm){showErr('regConfirm','Please confirm your password.');ok=false;}
        else if(pass&&pass!==confirm){showErr('regConfirm','Passwords do not match.');ok=false;}
        if(!phone){showErr('regPhone','Phone number is required.');ok=false;}
        else if(!/^[0-9]{10,11}$/.test(phone)){showErr('regPhone','Enter a valid 10-11 digit number.');ok=false;}
        if(!selectedGender){showErr('gender','Please select your gender.');ok=false;}
        if(!ok)return;
        window.location.href='dashboard.html';
    };
}

/* ── Notifications / Feedback ──────────────────────────────── */
function notificationsInit() {
    if (!document.getElementById('fbBody')) return;

    window.switchTab = function(id,btn) {
        document.querySelectorAll('.ntab-panel').forEach(p=>p.classList.remove('active'));
        document.querySelectorAll('.ntab-btn').forEach(b=>b.classList.remove('active'));
        document.getElementById('panel-'+id).classList.add('active');
        btn.classList.add('active');
    };

    window.sendNotification = function() {
        const title=document.getElementById('notifTitle').value.trim();
        const body=document.getElementById('notifBody').value.trim();
        let ok=true;
        ['notifTitle','notifBody'].forEach(id=>{
            const el=document.getElementById(id),err=document.getElementById('err-'+id);
            el.classList.remove('error');if(err)err.style.display='none';
        });
        if(!title){document.getElementById('notifTitle').classList.add('error');document.getElementById('err-notifTitle').style.display='block';ok=false;}
        if(!body){document.getElementById('notifBody').classList.add('error');document.getElementById('err-notifBody').style.display='block';ok=false;}
        if(!ok)return;
        const btn=event.target.closest('button');
        const orig=btn.innerHTML;
        btn.innerHTML='<i class="bi bi-check-lg"></i> Sent!';
        btn.style.background='#27ae60';
        document.getElementById('notifTitle').value='';
        document.getElementById('notifBody').value='';
        document.getElementById('notifImg').value='';
        setTimeout(()=>{btn.innerHTML=orig;btn.style.background='';},2000);
    };

    const avatarImages = Array(15).fill(0).map((_,i)=>i%2===0?'../assets/images/users1.png':'../assets/images/users2.png');
    let feedbacks = [
        {name:'Sarah Johnson',  text:"The AI assistant is incredibly helpful and provides insightful career advice. I've already recommended it to several friends.", date:'2024-01-15',rating:5},
        {name:'Michael Chen',   text:"I appreciate the personalized approach of the AI, but I think it could be more proactive in suggesting resources.", date:'2024-01-10',rating:4},
        {name:'Emily Rodriguez',text:"The interface is clean and easy to use. However, I'd love to see more options for customizing the AI's responses.", date:'2024-01-05',rating:4},
        {name:'James Wilson',   text:"Great platform overall! The career recommendations are spot-on and very detailed.", date:'2023-12-28',rating:5},
        {name:'Olivia Brown',   text:"The assessment tools are excellent, but the loading times could be improved.", date:'2023-12-20',rating:3},
        {name:'Liam Martinez',  text:"Very impressed with the accuracy of career path suggestions. Highly recommend!", date:'2023-12-15',rating:5},
        {name:'Ava Thompson',   text:"Good experience overall. Would appreciate more industry-specific resources.", date:'2023-12-10',rating:4},
        {name:'Noah Davis',     text:"The AI chatbot is responsive and knowledgeable. Made career planning much easier.", date:'2023-12-05',rating:5},
        {name:'Sophia Garcia',  text:"Interface needs some work but the content quality is excellent.", date:'2023-11-30',rating:3},
        {name:'Mason Anderson', text:"Best career planning tool I've used. The personalization is fantastic.", date:'2023-11-25',rating:5},
        {name:'Isabella Taylor',text:"Would love more interactive features and video content.", date:'2023-11-20',rating:4},
        {name:'Lucas Jackson',  text:"The feedback system helped me understand my strengths better.", date:'2023-11-15',rating:4},
        {name:'Mia White',      text:"Excellent tool for students entering the job market. Very comprehensive.", date:'2023-11-10',rating:5},
        {name:'Ethan Harris',   text:"The daily tips feature is a great addition. Very motivating!", date:'2023-11-05',rating:4},
        {name:'Charlotte Clark',text:"Would benefit from more regional career market insights.", date:'2023-10-30',rating:3},
    ];
    const FB_PER=3;
    let fbPg=1, fbDelIdx=null, replyIdx=null;

    function stars(n){return '★'.repeat(n)+'☆'.repeat(5-n);}

    window.renderFb = function() {
        const start=(fbPg-1)*FB_PER, page=feedbacks.slice(start,start+FB_PER);
        document.getElementById('fbBody').innerHTML = page.map((f,i)=>{
            const gi=start+i;
            const img=avatarImages[gi]||'';
            const avaHtml=img?`<img src="${img}" class="fb-ava" alt="${f.name}" onerror="this.outerHTML='<div class=\\'fb-ava-placeholder\\'>${f.name[0]}</div>'">`:`<div class="fb-ava-placeholder">${f.name[0]}</div>`;
            return `<tr>
                <td><div style="display:flex;align-items:center;gap:10px">${avaHtml}<span class="fb-user-name">${f.name}</span></div></td>
                <td><div class="fb-feedback-txt">${f.text}</div></td>
                <td><span class="fb-date">${f.date}</span></td>
                <td><span class="fb-stars">${stars(f.rating)}</span></td>
                <td style="display:flex;gap:8px;align-items:center">
                    <button class="fb-reply-btn" onclick="openReply(${gi})"><i class="bi bi-reply me-1"></i>Reply</button>
                    <button class="fb-del-btn" onclick="openFbDel(${gi})" title="Delete"><i class="bi bi-trash"></i></button>
                </td>
            </tr>`;
        }).join('');
    };

    window.renderFbPg = function() {
        const total=Math.ceil(feedbacks.length/FB_PER);
        const el=document.getElementById('fbPg');
        el.innerHTML='';
        const prev=document.createElement('div');
        prev.className='adm-pg-btn';prev.innerHTML='<i class="bi bi-chevron-left"></i>';
        prev.style.opacity=fbPg===1?'0.4':'1';
        prev.onclick=()=>{if(fbPg>1){fbPg--;renderFb();renderFbPg();}};
        el.appendChild(prev);
        for(let i=1;i<=total;i++){const b=document.createElement('div');b.className='adm-pg-btn'+(i===fbPg?' active':'');b.textContent=i;b.onclick=()=>{fbPg=i;renderFb();renderFbPg();};el.appendChild(b);}
        const next=document.createElement('div');
        next.className='adm-pg-btn';next.innerHTML='<i class="bi bi-chevron-right"></i>';
        next.style.opacity=fbPg===total?'0.4':'1';
        next.onclick=()=>{if(fbPg<total){fbPg++;renderFb();renderFbPg();}};
        el.appendChild(next);
    };

    window.openReply=function(gi){replyIdx=gi;document.getElementById('replyUserName').textContent='Replying to: '+feedbacks[gi].name;document.getElementById('replyText').value='';document.getElementById('replyModal').classList.add('show');};
    window.closeReply=function(){document.getElementById('replyModal').classList.remove('show');};
    window.sendReply=function(){
        const txt=document.getElementById('replyText').value.trim();
        if(!txt){document.getElementById('replyText').style.borderColor='#e74c3c';return;}
        closeReply();
        const t=document.createElement('div');
        t.innerHTML='<i class="bi bi-check-circle-fill" style="margin-right:8px"></i>Reply sent successfully!';
        Object.assign(t.style,{position:'fixed',top:'24px',left:'50%',transform:'translateX(-50%)',background:'#27ae60',color:'#fff',padding:'12px 24px',borderRadius:'10px',fontSize:'13px',fontWeight:'700',zIndex:'9999',fontFamily:"'Inter',sans-serif",display:'flex',alignItems:'center'});
        document.body.appendChild(t);
        setTimeout(()=>t.remove(),2500);
    };
    window.openFbDel=function(gi){fbDelIdx=gi;admShowModal('fbDelModal');};
    window.doFbDel=function(){
        if(fbDelIdx===null)return;
        feedbacks.splice(fbDelIdx,1);fbDelIdx=null;
        admCloseModal('fbDelModal');
        if((fbPg-1)*FB_PER>=feedbacks.length&&fbPg>1)fbPg--;
        renderFb();renderFbPg();
    };

    renderFb();renderFbPg();
}

/* ── Language Switcher (Profile Page) ──────────────────────── */
const LANGS = [
    {code:'en',flag:'🇬🇧',name:'English'},
    {code:'ar',flag:'🇸🇦',name:'العربية',rtl:true},
    {code:'fr',flag:'🇫🇷',name:'Français'},
    {code:'de',flag:'🇩🇪',name:'Deutsch'},
    {code:'es',flag:'🇪🇸',name:'Español'},
    {code:'it',flag:'🇮🇹',name:'Italiano'},
    {code:'pt',flag:'🇵🇹',name:'Português'},
    {code:'tr',flag:'🇹🇷',name:'Türkçe'},
    {code:'zh',flag:'🇨🇳',name:'中文'},
    {code:'ja',flag:'🇯🇵',name:'日本語'},
    {code:'ko',flag:'🇰🇷',name:'한국어'},
    {code:'ru',flag:'🇷🇺',name:'Русский'},
];

function buildLangMenu() {
    const menu=document.getElementById('langMenu');
    if(!menu)return;
    const curLang=localStorage.getItem('tamyez_lang')||'en';
    menu.innerHTML=LANGS.map(l=>`
        <label class="lang-option" style="display:flex;align-items:center;gap:10px;cursor:pointer;padding:9px 16px;transition:background .15s;" onmouseover="this.style.background='#f5f7fa'" onmouseout="this.style.background=''">
            <input type="radio" name="langChoice" value="${l.code}" ${l.code===curLang?'checked':''} style="accent-color:#0B6BA0;width:16px;height:16px;cursor:pointer">
            <span>${l.flag}</span>
            <span style="font-size:14px;font-weight:${l.code===curLang?'700':'500'};color:#1A1A1A">${l.name}</span>
        </label>`).join('');
    menu.querySelectorAll('input[type=radio]').forEach(radio=>{
        radio.addEventListener('change',()=>{
            const chosen=LANGS.find(l=>l.code===radio.value);
            if(chosen)applyLanguage(chosen);
            closeLangMenu();
        });
    });
}

function applyLanguage(lang) {
    localStorage.setItem('tamyez_lang',lang.code);
    localStorage.setItem('tamyez_lang_name',lang.name);
    const langValEl=document.getElementById('langVal');
    if(langValEl)langValEl.textContent=lang.name;
    document.documentElement.setAttribute('dir',lang.rtl?'rtl':'ltr');
    document.documentElement.setAttribute('lang',lang.code);
    const t=document.createElement('div');
    t.innerHTML=`<i class="bi bi-check-circle-fill" style="margin-right:8px"></i>Language changed to ${lang.name}`;
    Object.assign(t.style,{position:'fixed',top:'20px',left:'50%',transform:'translateX(-50%)',background:'#27ae60',color:'#fff',padding:'12px 24px',borderRadius:'10px',fontSize:'14px',fontWeight:'700',zIndex:'9999',boxShadow:'0 4px 16px rgba(39,174,96,.3)',fontFamily:"'Inter',sans-serif",display:'flex',alignItems:'center',whiteSpace:'nowrap'});
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),2500);
}

/* ── Init all page scripts on DOM ready ────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
    settingsInit();
    registerInit();
    notificationsInit();
    // Apply saved language
    const savedLang=localStorage.getItem('tamyez_lang')||'en';
    const savedLangName=localStorage.getItem('tamyez_lang_name')||'English';
    const langValEl=document.getElementById('langVal');
    if(langValEl)langValEl.textContent=savedLangName;
    const chosen=LANGS.find(l=>l.code===savedLang);
    if(chosen?.rtl)document.documentElement.setAttribute('dir','rtl');
    buildLangMenu();
});
