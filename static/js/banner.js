/* Launch banner. To update or remove: set window.ANC_HANDLE before this script, or delete the script tag. */
(()=>{const H=window.ANC_HANDLE||'ascendnexucircle',U=window.ANC_IG_URL||'https://anc.pentaminds.in/instagram'; /* handle text + official redirect link */
try{if(sessionStorage.getItem('anc-banner-closed'))return}catch(e){}
const b=document.createElement('aside');b.className='anc-banner';b.setAttribute('role','region');b.setAttribute('aria-label','Launch status');
b.innerHTML=`<svg class=orb viewBox="0 0 280 280" aria-hidden=true><circle cx=140 cy=140 r=50 /><circle cx=140 cy=140 r=95 /><circle cx=140 cy=140 r=135 /><circle class=n cx=188 cy=108 r=8 /><circle class=n cx=62 cy=170 r=6 /><circle class=n cx=205 cy=210 r=6 /></svg>
<div class=in><div class=txt><span class=ab-tag><i class=dot></i>In progress</span><strong>Launching process in progress</strong><span class=sub>Ascend Nexus Circle is getting ready to launch. Stay tuned on our official channels for updates.</span></div>
<a class=go href="${U}" target=_blank rel="noopener noreferrer" aria-label="Follow Ascend Nexus Circle on Instagram, opens in a new tab"><svg width=20 height=20 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 aria-hidden=true><rect x=3 y=3 width=18 height=18 rx=5 /><circle cx=12 cy=12 r=4 /><circle cx=17.2 cy=6.8 r=1 fill=currentColor stroke=none /></svg>@${H}</a></div>
<button class=x aria-label="Close launch notice">&times;</button><div class=ab-bar aria-hidden=true></div>`;
b.querySelector('.x').onclick=()=>{b.remove();document.body.classList.remove('has-banner');try{sessionStorage.setItem('anc-banner-closed','1')}catch(e){}};
document.body.classList.add('has-banner');document.body.prepend(b)})();
