const projects=[
["classic-framed-kitchen-worktop","kitchen","מטבח כפרי עם אי עץ בשעות הערב","חזיתות מסגרת, סלסלות אחסון ותאורה תלויה"],
["classic-kitchen-oak-island","kitchen","אי עץ במטבח כפרי","משטח עץ טבעי וסלסלות אחסון משולבות"],
["dark-kitchen-oak-bar-wide","kitchen","מטבח כהה עם דלפק עץ","מבט רחב על הארונות והדלפק"],
["dark-kitchen-oak-bar-tall","kitchen","דלפק עץ ומטבח כהה","מבט נוסף על הדלפק וקיר הארונות"],
["marble-kitchen-vitrine-wide","kitchen","מטבח עם ויטרינות ופסי עץ","מבט מהכניסה אל הוויטרינה המוארת"],
["marble-kitchen-corner","kitchen","מטבח פינתי עם ויטרינה מוארת","מבט רחב על משטח העבודה והחזיתות"],
["marble-kitchen-window","kitchen","מטבח עם משטח במראה שיש","מבט אל הכיור והוויטרינה העליונה"],
["marble-kitchen-tall-vitrine","kitchen","מטבח עם ויטרינה גבוהה","זכוכית כהה וגב מחופה פסי עץ"],
["marble-kitchen-appliance-wall","kitchen","קיר ארונות ונישה למקרר","חלוקה מובנית לאחסון ולמכשירי חשמל"],
["photo-222736","kitchen","מטבח עם מחיצת טלוויזיה","נגרות המשלבת בין המטבח לסלון"],
["white-kitchen-u-shape","kitchen","מטבח לבן בתכנון בצורת ח׳","חזיתות חלקות ומשטח בהיר במראה שיש"],
["photo-222728","kitchen","מטבח לבן עם ארונות גבוהים","חזיתות חלקות ותאורה היקפית"],
["grey-kitchen-long-worktop","kitchen","מטבח אפור עם משטח עבודה ארוך","מבט רחב על הארונות והדלפק"],
["IMG-20251210-WA0067","kitchen","מטבח אפור בהיר","נגרות נקייה וידיות בגוון זהב"],
["grey-kitchen-oven-wall","kitchen","קיר ארונות אפור עם תנור משולב","חזיתות גבוהות וידיות בגוון זהב"],
["light-stone-kitchen-breakfast-bar","kitchen","מטבח בהיר עם דלפק ישיבה","משטח אבן רציף וחזיתות חלקות"],
["salon-oak-stations-wide","storage","מספרה עם דלפק עץ מרחף","מבט רחב על עמדות העבודה והארונות"],
["salon-oak-stations-front","storage","קיר עמדות במספרה","דלפק עץ רציף עם שלוש מראות עגולות"],
["salon-oak-stations-reverse","storage","עמדות המספרה מזווית נוספת","דלפק עץ, מראות עגולות ומדפי תצוגה"],
["salon-storage-and-wash","storage","אחסון ועמדות חפיפה במספרה","ארונות שחורים ומדפים בנישת עץ"],
["salon-black-storage","storage","נגרות בהתאמה אישית למספרה","ארונות שחורים, מדפים פתוחים ועמדות חפיפה"],
["black-oak-cabinet-front","storage","ארון שחור עם תאי תצוגה מעץ","מבט חזיתי על החלוקה הפנימית והמגירות"],
["black-oak-cabinet-side","storage","ארון שחור במסגרת עץ","מבט מהצד על מסגרת העץ ותאי התצוגה"],
["fluted-bedroom-mirror-side","storage","חדר שינה בגוון שמנת","מיטה מחורצת לצד ארון מראות"],
["fluted-bedroom-wardrobe-side","storage","חדר השינה מזווית נוספת","ראש מיטה מחורץ, שידות וארון תואם"],
["cream-fluted-desk-drawers","storage","שולחן עם מגירות מחורצות","נגרות בגוון שמנת וידיות בגוון זהב"],
["white-wardrobe-oak-niche","storage","ארונות קיר עם נישת עץ","חזיתות מסגרת ונגרות עד התקרה"],
["living-room-long-oak-console","living","מזנון עץ ארוך לסלון","חזיתות חלקות וקו אחיזה כהה"],
["bathroom-white-oak-vanity","storage","ארון אמבטיה עם משטח עץ","חזיתות לבנות, כיור מונח ומראה בגוון זהב"],
["bathroom-graphite-walnut-vanity","storage","ארון אמבטיה בגוון גרפיט","נישות עץ, כיור כהה וברז בגוון פליז"],
["bathroom-framed-brass-vanity","storage","ארון אמבטיה מרחף עם ידיות זהב","חזיתות מסגרת וכיור משולב במשטח"],
["kitchen-lit-glass-and-fluted-wood","kitchen","מטבח עם דלפק מחופה עץ","חזיתות בהירות, חיפוי עץ מחורץ וויטרינות מוארות"],
["kitchen-tall-cabinetry","kitchen","קיר ארונות גבוה במטבח","חזיתות בהירות, מכשירים משולבים ונישת קפה בגוון עץ"],
["kitchen-fluted-peninsula","kitchen","מטבח עם דלפק מחורץ וויטרינות","מבט מפינת האוכל אל הדלפק והוויטרינות המוארות"],
["wine-bar-backlit-mirror","living","בר יין עם מראה מוארת","נגרות עץ, מדפי תצוגה וכיור בגוון טרקוטה"],
["IMG-20260326-WA0037","kitchen","מטבח בהיר עם ידיות זהב","נגרות מסגרת בתכנון אישי"],
["photo-222931-wine-fridge","kitchen","מטבח עם אי וויטרינה מוארת","גוונים חמים ונגרות בהתאמה אישית"],
["kitchen-05-psalm-mixer","kitchen","מטבח בקווים נקיים","חזיתות לבנות ואי בגוון אבן"],
["photo-222532-final","kitchen","מטבח סהרה עם קלפות אגוז","ארונות גבוהים בגוון חם"],
["photo-222551-final","kitchen","מטבח קטן עם קלפות אגוז","חלוקה מדויקת לחלל קומפקטי"],
["IMG-20250630-WA0111","kitchen","מטבח לבן קלאסי","חזיתות מסגרת ואי מרכזי"],
["20181217_143015","kitchen","מטבח קלאסי עם אי מרכזי","חזיתות מסגרת ופרטי נגרות מעוצבים"],
["IMG-20180913-WA0198","kitchen","מטבח קלאסי לבן מזווית נוספת","ארונות גבוהים ואי מרכזי"],
["IMG-20231116-WA0120","kitchen","מטבח כפרי עם אי עץ","חזיתות בהירות ומשטח עץ טבעי"],
["IMG-20260225-WA0134","kitchen","מטבח עם ויטרינות מוארות","חזיתות בהירות, שיש טאג׳ מהל ותאורה חמה"],
["IMG-20260403-WA0002","kitchen","נגרות גבוהה למטבח","ארונות ומשטח עבודה בגוונים טבעיים"],
["20251023_175221","kitchen","נגרות למטבח מסעדה","תכנון לחלל עבודה מקצועי"],
["restaurant-dining-kitchen","kitchen","המסעדה · מבט מחלל האירוח","מטבח פתוח ונגרות בגוונים חמים"],
["IMG-20251205-WA0022","living","קיר יין מואר במסעדה","נגרות עץ, זכוכית ותאורה חמה"],
["restaurant-wine-dining-evening","living","המסעדה · פינת אירוח וקיר יין","נגרות, אבן ותאורה חמה בשעות הערב"],
["photo-224050","kitchen","מטבח עם קלפה בגוון אגוז","משטח בהיר וידיות כהות"],
["photo-224057","storage","ויטרינת יין בתאורה פנימית","מדפי תצוגה ופינת קפה"],
["photo-224146","storage","פרטי יחידת היין","מרקם אגוז וזכוכית"],
["photo-224126","living","קיר סלון ומזנון","חיפוי בגוון אבן ונגרות נקייה"],
["IMG-20250509-WA0037","living","קיר סלון עם ויטרינה מוארת","חיפוי עץ ומזנון מרחף"],
["IMG-20260226-WA0151","living","קיר האח בשעות הערב","עץ ותאורה חמה"],
["IMG-20230212-WA0077","living","קיר טלוויזיה בחיפוי פסים","עץ טבעי ומזנון כהה"],
["IMG-20230212-WA0076","living","חיפוי פסים מקרוב","מפגש בין עץ למזנון כהה"],
["IMG-20260625-WA0052","storage","חדר ארונות עם תאורה","מדפים, מגירות ופסי תאורה"],
["IMG-20260625-WA0048","storage","פרטי חדר הארונות","מרקם עץ ותאורה פנימית"],
["IMG-20250704-WA0082","storage","ארון קיר עם מראות","חזיתות בגוון חם וידיות טבעת שחורות"],
["cab40229-aac5-4df0-8a72-32b61eb965c2","storage","ארונות פינתיים עד התקרה","חזיתות בהירות וידיות שקועות"],
["IMG-20250508-WA0158","storage","ארון ופינת איפור","פתרון אחסון בגוון חם"],
["IMG-20240818-WA0036","storage","פינת איפור מרחפת","מראה גבוהה ונגרות מינימליסטית"],
["IMG-20250703-WA0024(1)","storage","פינת איפור עם מראה מוארת","תאורה היקפית וקווים שקטים"],
["IMG-20250703-WA0023(1)","storage","פינת כניסה עם מראה מוארת","חיפוי עץ וקונסולה מרחפת"],
["entry-mirror-soft-light","storage","קונסולה מרחפת ומראה מוארת","תאורה היקפית עדינה ונגרות בגוון חם"],
];
const asset=p=>'assets/'+encodeURIComponent(({'photo-222532-final':'photo-222532-even-light-cropped','photo-222551-final':'photo-222551-even-light','IMG-20260225-WA0134':'kitchen-vitrines-taj-mahal-clean','photo-222736':'kitchen-tv-fluted-clean','IMG-20260403-WA0002':'kitchen-natural-green-view','IMG-20260326-WA0037':'gold-kitchen-stools-pendants'})[p[0]]||p[0])+'.webp?v='+(p[0]==='marble-kitchen-tall-vitrine'?'vitrine-crop':p[0].startsWith('classic-')?'country-kitchen':'project-sections');let visible=projects,photoIndex=0;const gallery=document.querySelector('#gallery'),viewer=document.querySelector('#viewer');
function showPhoto(i){photoIndex=(i+visible.length)%visible.length;const p=visible[photoIndex];document.querySelector('#full-photo').src=asset(p);document.querySelector('#full-photo').alt=p[2];document.querySelector('#photo-title').textContent=p[2];}
const galleryGroups = [
  ['מטבח כפרי עם אי עץ', ['classic-framed-kitchen-worktop', 'classic-kitchen-oak-island']],
  ['מטבח כהה עם דלפק עץ', ['dark-kitchen-oak-bar-wide', 'dark-kitchen-oak-bar-tall']],
  ['מטבח עם ויטרינות ופסי עץ', ['marble-kitchen-vitrine-wide', 'marble-kitchen-corner', 'marble-kitchen-window', 'marble-kitchen-tall-vitrine', 'marble-kitchen-appliance-wall']],
  ['מטבח לבן עם מחיצת טלוויזיה', ['photo-222736', 'white-kitchen-u-shape', 'photo-222728']],
  ['מטבח אפור עם ידיות זהב', ['grey-kitchen-long-worktop', 'IMG-20251210-WA0067', 'grey-kitchen-oven-wall']],
  ['נגרות למספרה', ['salon-oak-stations-wide', 'salon-oak-stations-front', 'salon-oak-stations-reverse', 'salon-storage-and-wash', 'salon-black-storage']],
  ['ארון שחור במסגרת עץ', ['black-oak-cabinet-front', 'black-oak-cabinet-side']],
  ['חדר שינה בגוון שמנת', ['fluted-bedroom-mirror-side', 'fluted-bedroom-wardrobe-side']],
  ['מטבח עם דלפק מחופה עץ', ['kitchen-lit-glass-and-fluted-wood', 'kitchen-tall-cabinetry', 'kitchen-fluted-peninsula']],
  ['נגרות למסעדה', ['20251023_175221', 'restaurant-dining-kitchen', 'IMG-20251205-WA0022', 'restaurant-wine-dining-evening']],
  ['ויטרינת יין ופינת קפה', ['photo-224057', 'photo-224146']],
  ['קיר טלוויזיה בחיפוי פסים', ['IMG-20230212-WA0077', 'IMG-20230212-WA0076']],
  ['חדר ארונות עם תאורה', ['IMG-20260625-WA0052', 'IMG-20260625-WA0048']],
];
const groupByPhoto = new Map(galleryGroups.flatMap(group => group[1].map(id => [id, group])));

function createWorkCard(project, index) {
  const button = document.createElement('button');
  button.className = 'work-card';
  button.type = 'button';
  button.setAttribute('aria-label', 'פתיחת תמונה: ' + project[2]);
  const img = document.createElement('img');
  img.src = asset(project);
  img.alt = project[2];
  img.loading = 'lazy';
  img.decoding = 'async';
  const title = document.createElement('span');
  title.textContent = project[2];
  const description = document.createElement('small');
  description.textContent = project[3];
  button.append(img, title, description);
  button.addEventListener('click', () => {
    showPhoto(index);
    viewer.showModal();
  });
  return button;
}

function renderGallery(filter = 'all') {
  const filtered = projects.filter(project => filter === 'all' || project[1] === filter);
  const byId = new Map(filtered.map(project => [project[0], project]));
  const renderedGroups = new Set();
  const sections = [];
  let individualGrid;
  visible = [];
  for (const project of filtered) {
    const group = groupByPhoto.get(project[0]);
    if (group && renderedGroups.has(group)) continue;
    if (group) {
      individualGrid = undefined;
      renderedGroups.add(group);
      const [title, ids] = group;
      const section = document.createElement('section');
      section.className = 'gallery-project';
      const heading = document.createElement('h3');
      heading.textContent = title;
      const grid = document.createElement('div');
      grid.className = 'gallery';
      for (const id of ids) {
        const photo = byId.get(id);
        if (!photo) continue;
        grid.append(createWorkCard(photo, visible.length));
        visible.push(photo);
      }
      section.append(heading, grid);
      sections.push(section);
    } else {
      if (!individualGrid) {
        individualGrid = document.createElement('div');
        individualGrid.className = 'gallery';
        sections.push(individualGrid);
      }
      individualGrid.append(createWorkCard(project, visible.length));
      visible.push(project);
    }
  }
  gallery.replaceChildren(...sections);
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b))});renderGallery(b.dataset.filter)}));renderGallery();
document.querySelector('.close').addEventListener('click',()=>viewer.close());document.querySelector('#next').addEventListener('click',()=>showPhoto(photoIndex+1));document.querySelector('#previous').addEventListener('click',()=>showPhoto(photoIndex-1));viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(photoIndex+1);if(e.key==='ArrowRight')showPhoto(photoIndex-1)});
const backgrounds=['IMG-20260326-WA0037','kitchen-lit-glass-and-fluted-wood','photo-222931-wine-fridge','20251023_175221','IMG-20260403-WA0002','kitchen-05-psalm-mixer','kitchen-fluted-peninsula','wine-bar-backlit-mirror','photo-222736','IMG-20180913-WA0198','IMG-20231116-WA0120','IMG-20251205-WA0022','IMG-20250509-WA0037','photo-224057','IMG-20250704-WA0082','cab40229-aac5-4df0-8a72-32b61eb965c2'].map(id=>id==='kitchen-05-psalm-mixer'?[id,'kitchen','מטבח לבן עם ארונות בגוון בטון','']:projects.find(p=>p[0]===id));let slide=0,active=0,slideTimer;const layers=[document.querySelector('#bg1'),document.querySelector('#bg2')];function selectSlide(i){if(i===slide)return;const layer=layers[1-active],preload=new Image();preload.onload=()=>{layer.src=preload.src;layer.classList.add('active');layers[active].classList.remove('active');active=1-active;slide=i;document.querySelectorAll('[data-slide]').forEach(b=>{b.classList.toggle('selected',Number(b.dataset.slide)===i);b.setAttribute('aria-pressed',String(Number(b.dataset.slide)===i))})};preload.src=asset(backgrounds[i]);}function startTimer(){clearInterval(slideTimer);if(!document.hidden)slideTimer=setInterval(()=>selectSlide((slide+1)%backgrounds.length),7000);}document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>{selectSlide(Number(b.dataset.slide));startTimer()}));document.addEventListener('visibilitychange',startTimer);startTimer();


const films=[...document.querySelectorAll('.video-gallery video')];const filmObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.play().catch(()=>{});}else{e.target.pause();}}),{threshold:.25});films.forEach(v=>filmObserver.observe(v));







