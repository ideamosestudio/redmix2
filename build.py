from pathlib import Path
from urllib.parse import quote
from html import escape
icons={'arr':'M4 12H20 M13 5L20 12L13 19','up':'M5 19L19 5M5 5H19V19','down':'M12 3V21M5 14L12 21L19 14','cube':'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22M7.5 4.5L16.5 9.5','close':'M5 5L19 19M5 19L19 5','chev':'M6 9L12 15L18 9','calc':'M5 2H19V22H5ZM8 6H16M8 11H9M12 11H13M16 11H16.2M8 15H9M12 15H13M16 15V19M8 19H9M12 19H13','wa':'M3 21L4.5 16.2A9.25 9.25 0 1 1 7.7 19.6ZM8 7C5 9 10 17 15 16.5Q17 16 17 14L14 12.7L12.7 14Q10.5 13 9.5 10.8L10.4 9.5L9.2 7Z'}
def icon(k):return f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{icons[k]}"/></svg>'
def tag(s):return f'<span class="tag"><i></i>{s}</span>'
def button(txt,url,cls='',ico='up'):return f'<a class="btn {cls}" href="{url}">{txt}{icon(ico)}</a>'
def wa(txt='Hola Redmix, quisiera consultar por mi obra.'):return 'https://wa.me/5491138245680?text='+quote(txt)
services=[
 ('hormigon-elaborado','Hormigón elaborado','hormigon-descarga','Preparamos la mezcla que indica tu proyecto y coordinamos la entrega en obra.',['Tipo de hormigón','Volumen en m³','Dirección y fecha'], 'Preparación y entrega','Desde nuestra planta en Longchamps organizamos el suministro de hormigón en camiones mixer. Para coordinar la descarga, necesitamos conocer el acceso a la obra y dónde se va a colocar el material.'),
 ('acarreo-bomba','Acarreo de bomba','camion-bomba','Trasladamos el equipo de bombeo y coordinamos su ubicación en la obra.',['Dirección de obra','Acceso y espacio disponible','Fecha y horario previstos'],'El equipo en posición','El acarreo cubre el traslado y la puesta a disposición del equipo. Antes de salir revisamos con vos el espacio de maniobra y el lugar donde puede ubicarse la bomba. El bombeo del material se cotiza por separado.'),
 ('bombeo-hormigon','Bombeo de hormigón','bombeo-obra','Llevamos el hormigón hasta el punto de colocación mediante cañerías.',['Volumen a bombear','Altura y distancia horizontal','Punto de descarga'],'Del mixer al encofrado','Cuando el mixer no llega al punto de descarga, una bomba impulsa el hormigón por una línea de cañerías. Revisamos el recorrido, la altura y el acceso. El servicio se calcula por volumen bombeado.')]
grades=['H17','H21','H25','H30','H30 proyectable']
def serviceurl(i):return 'servicios/'+services[i][0]+'/'
def nav():
 links=''.join(f'<a href="{serviceurl(i)}">{s[1]} {icon("up")}</a>' for i,s in enumerate(services))
 return f"""<header><a href="./" class="logo"><img src="a/redmix-logo.webp" alt="Redmix Hormigonera"></a>
 <nav id="nav"><a href="./">Inicio</a><a href="quienes-somos/">Nosotros</a><div class="drop"><button aria-expanded="false" aria-controls="service-list">Servicios {icon('chev')}</button><div id="service-list">{links}</div></div><a href="./#calculadora">Calculadora</a><a href="contacto/">Contacto</a></nav>
 <a class="whats" href="{wa()}">{icon('wa')} WhatsApp</a><button class="hamb" aria-label="Menú" aria-controls="nav" aria-expanded="false"><span></span><span></span></button></header>"""
def hero():
 wheels=''
 for j,(x,y,rx,ry) in enumerate([(1154,791,33,57),(1291,795,25,49),(1477,791,19,41),(1547,789,16,39)]):
  ratio=rx/ry
  wheels+=f'<g transform="translate({x} {y}) scale({ratio} 1)"><clipPath id="hub{j}"><circle r="{ry}"/></clipPath><g clip-path="url(#hub{j})"><g class="rim"><use href="#vehicle" transform="scale({1/ratio} 1) translate(-{x} -{y})"/></g></g></g>'
 return f"""<section class="drive" aria-label="Redmix Hormigonera">
 <h1>Hormigón elaborado en Longchamps</h1>
 <div class="plantPhoto" aria-hidden="true"></div>
 <div class="typeStage" aria-hidden="true"><span>HORMIG<b>O</b>N</span><span>PRECISI<b>O</b>N</span><span>REDMIX</span></div>
 <div class="vehicle" aria-hidden="true">
 <svg viewBox="620 280 1052 661">
 <defs><image id="vehicle" width="1672" height="941" href="a/arocs.webp"/>
 <clipPath id="silhouette"><path clip-rule="evenodd" d="M650 790L649 703L657 700L661 681L679 674L678 658L665 649L670 574L677 571L683 544L668 541L662 532L668 488L674 442L669 440L690 412L706 405L710 413L722 380L746 367L761 371L804 357L834 351L841 344L849 295L850 343L949 323L968 320Q1026 316 1050 326L1062 330L1071 329L1127 354Q1137 360 1143 397L1172 392L1174 388L1184 389L1187 397L1227 406L1239 422Q1293 403 1317 407L1413 429L1445 441L1511 431L1536 441L1524 460L1554 462L1566 456L1582 462L1583 472L1601 478L1606 554L1584 562L1599 689L1584 689L1590 725L1604 730L1604 760L1597 760L1608 784L1616 786L1616 800L1576 806Q1571 861 1540 862L1494 865L1446 870L1377 863L1321 869Q1303 889 1261 883L1192 882L1168 893L1084 890Q998 884 982 837L870 835Q858 886 819 887L761 883Q715 868 716 795L679 793L678 805L707 805L706 815L660 815L663 792Z
 M690 504L708 431L697 438Z M1559 462L1579 464L1581 506L1562 511Z M1584 476L1598 480L1600 507L1585 507Z M1563 515L1581 511L1582 541L1564 541Z M1586 519L1601 516L1603 546L1588 543Z M1560 563L1580 561L1585 589L1564 587Z M1568 592L1586 594L1589 619L1569 616Z M1572 623L1588 625L1592 650L1573 647Z M1576 653L1592 655L1595 681L1578 677Z"/></clipPath>
 <radialGradient id="shade"><stop stop-opacity=".94"/><stop offset="1" stop-opacity="0"/></radialGradient>
 <radialGradient id="flare"><stop stop-color="white"/><stop offset=".21" stop-color="#ffbf74" stop-opacity=".6"/><stop offset="1" stop-color="#ff9d49" stop-opacity="0"/></radialGradient>
 </defs><ellipse cx="1136" cy="869" rx="506" ry="54" fill="url(#shade)"/><ellipse cx="1116" cy="886" rx="440" ry="23" fill="url(#shade)"/>
 <use href="#vehicle" clip-path="url(#silhouette)"/>{wheels}
 <g class="beams" fill="url(#flare)"><circle cx="976" cy="720" r="77"/><circle cx="669" cy="731" r="53"/></g>
 </svg></div><canvas class="dust" aria-hidden="true"></canvas>
 <div class="lead"><div class="town">Longchamps, Buenos Aires</div>
 <p>Elaboramos, transportamos<br> y bombeamos hormigón en tu obra.</p>
 <a class="estimate" href="contacto/"><i>{icon('up')}</i><span>Pedí tu presupuesto</span></a></div>
 <a href="#losa" class="discover">{icon('down')} Explorá la losa</a>
 <button id="play" hidden aria-label="Pausar animación">Ⅱ</button></section>
 <div class="sectionSlab" id="losa" hidden><section class="inside deck"><div class="structure"></div><div class="cutaway">
 <div class="chapter">{tag("01 / En obra")}<h2>Dentro de <br>la losa<em>.</em></h2><p>En una losa de hormigón armado, la mezcla envuelve una malla de acero. Bajá para ver el interior.</p></div>
 <div class="chapter">{tag("02 / La armadura")}<h2>Acero y <br>hormigón<em>.</em></h2><p>El acero resiste la tracción. El hormigón lo envuelve y trabaja principalmente a compresión.</p></div>
 <div class="chapter">{tag("03 / El volumen")}<h2>Medí <br>tu obra<em>.</em></h2><p>Con el largo, el ancho y el espesor podés estimar cuántos metros cúbicos necesitás.</p>{button('Calcular volumen','#calculadora','', 'calc')}</div>
 <div class="trackline"></div><a href="#servicios" class="skip">Ir a servicios {icon('down')}</a></div></section></div>"""
def cards(except_id=-1):
 return f"""<section class="pad" id="servicios">{tag('Servicios')}<h2 data-fx>{'De la planta a tu obra' if except_id==-1 else 'Otros servicios'}<em>.</em></h2><div class="cards">"""+''.join(f"""<a data-fx class="card" href="{serviceurl(i)}"><img loading="lazy" alt="" src="a/{s[2]}.webp"><small>/ 0{i+1}</small><div><h3>{s[1]}</h3><p>{s[3]}</p></div><span class="ring">{icon('up')}</span></a>""" for i,s in enumerate(services) if i!=except_id)+'</div></section>'
def about(full=False):
 return f"""<section class="about pad"><figure data-fx><img loading="lazy" src="a/{'mixer-planta' if full else 'planta-redmix'}.webp" alt="Planta Redmix en Longchamps"><figcaption>Longchamps · Buenos Aires</figcaption></figure><div data-fx>{tag('Nosotros')}<h2>Más de <em>20 años</em><br>en el rubro.</h2><p>Somos una empresa joven con un equipo que lleva más de dos décadas en la construcción. Desde Longchamps, coordinamos la producción, el traslado y la colocación del hormigón.</p>{button('Hablemos de tu obra','contacto/') if full else button('Conocé Redmix','quienes-somos/','black')}</div></section>"""
def calc():
 return f"""<section class="pad calc" id="calculadora"><div data-fx>{tag('Calculadora de hormigón')}<h2>¿Cuántos m³<br>necesitás<em>?</em></h2><p>Ingresá las medidas de una losa o base rectangular. El volumen es orientativo y no incluye desperdicio.</p></div><form id="volume" data-fx><div class="dims">"""+''.join(f'<label>{name} <span>({unit})</span><input type="number" step="any" min="0.001" max="10000" required inputmode="decimal" name="{key}" value="{v}"></label>' for name,unit,key,v in [('Largo','m','l',6),('Ancho','m','w',4),('Espesor','cm','t',12)])+f"""</div><div class="result"><span>Volumen estimado</span><output>2,88 m³</output></div><button class="btn">Cotizar este volumen {icon('up')}</button></form></section>"""
def faq(i=-1):
 qs=[('¿Cómo confirmo si llegan a mi obra?','Estamos en Longchamps, provincia de Buenos Aires. Pasanos la dirección y localidad para confirmar la cobertura y las condiciones de entrega.'),('¿Qué hormigón tengo que pedir?','La clase de hormigón la define el profesional responsable de la obra. Podés consultar disponibilidad de H17, H21, H25, H30 y H30 proyectable.'),('¿Qué diferencia hay entre acarreo y bombeo?','El acarreo es el traslado y la puesta a disposición de la bomba. El bombeo es la colocación del hormigón a través de cañerías y se calcula por volumen.'),('¿Cómo coordino una entrega?','Indicá el volumen, la ubicación y la fecha que tenés prevista. Contanos también si el mixer puede acceder al lugar de descarga. El equipo te va a confirmar la disponibilidad.')]
 if i>0:qs=qs[2:]+qs[:1]
 return f'<section class="pad faq" data-fx><div>{tag("Consultas")}<h2>Preguntas<br>frecuentes<em>.</em></h2></div><div>'+''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in qs)+'</div></section>'
def cover(title,lead,pic,label,url='',text='Solicitar presupuesto'):
 return f"""<section class="cover"><img class="scene" src="a/{pic}.webp" alt=""><div class="copy">{tag(label)}<h1>{title}<em>.</em></h1><p>{lead}</p>{button(text,url) if url else ''}</div></section>"""
def service(i):
 slug,title,pic,desc,needs,h,body=services[i]
 url=f'contacto/?servicio={i}'
 html=cover(title,desc,pic,f'Servicios / 0{i+1}',url)
 html+=f'<section class="pad split"><div data-fx>{tag("El servicio")}<h2>{h}<em>.</em></h2><p>{body}</p></div><div data-fx class="list"><h3>Datos para cotizar</h3>'+''.join(f'<div><em>0{j+1}</em> {item}</div>' for j,item in enumerate(needs))+'</div></section>'
 if i==0:
  html+=f'<section class="products pad">{tag("Productos de línea")}<h2>Tipos de hormigón<em>.</em></h2><p>Elegí la clase indicada en tu proyecto para consultar disponibilidad.</p><div>'+''.join(f'<a data-fx href="{url}&amp;tipo={quote(g)}"><img loading="lazy" src="a/{g.lower().replace(" ","-")}.webp" alt=""><strong>{g}</strong>{icon("up")}</a>' for g in grades)+'</div></section>'+calc()
 else:
  html+=f'<section class="story"><img loading="lazy" src="a/{["","mixer-planta","hormigon-descarga"][i]}.webp" alt=""><div data-fx>{tag("Coordinación en obra")}<h2>{"¿Hay lugar para la bomba?" if i==1 else "¿Hasta dónde hay que bombear?"}</h2><p>{"Con una foto del acceso y una referencia de la calle podemos revisar la ubicación del equipo antes del traslado." if i==1 else "Contanos cuántos pisos hay que subir y qué distancia separa al camión del punto de colocación."}</p>{button("Consultar por WhatsApp",wa("Hola Redmix, quiero consultar por "+title.lower()+"."))}</div></section>'
 return html+faq(i)+cards(i)
def contact():
 return f"""<section class="contact pad"><div data-fx>{tag('Contacto')}<h1>Cotizá<br>tu obra<em>.</em></h1><p>Completá los datos y revisá tu consulta en WhatsApp antes de enviarla.</p><a href="tel:+5491138245680">+54 9 11 3824 5680</a><a href="tel:+5491133583377">+54 9 11 3358 3377</a><a href="mailto:info@redmix.com.ar">info@redmix.com.ar</a><a href="{maps}">Ver planta en Google Maps ↗</a></div><form id="quote">
 <label>Nombre<input required maxlength="80" name="nombre" autocomplete="name" placeholder="Tu nombre"></label>
 <label>Localidad de la obra<input required maxlength="100" name="zona" placeholder="Ciudad o barrio"></label>
 <label>Servicio<select name="servicio">{''.join('<option>'+s[1]+'</option>' for s in services)}<option>Consulta general</option></select></label>
 <div class="pair"><label>Volumen (m³)<input type="number" min="0.001" step="any" name="vol" placeholder="Opcional"></label><label id="tipo">Hormigón<select name="tipo"><option value="">A definir</option>{''.join('<option>'+g+'</option>' for g in grades)}</select></label></div>
 <label>Detalles<textarea name="detalles" maxlength="650" placeholder="Fecha estimada, altura, acceso o consultas"></textarea></label>
 <button class="btn">Continuar en WhatsApp {icon('wa')}</button><a id="mail" href="mailto:info@redmix.com.ar">Prefiero enviar un correo</a></form></section>"""+faq()
maps='https://www.google.com/maps/search/?api=1&amp;query=Redmix+Hormigonera+Ruta+16+3297+Longchamps'
def footer(c):
 return ('' if c else f'<section class="band"><h2>Hablemos de tu obra.</h2>{button("Solicitar presupuesto","contacto/","black")}</section>')+f"""<footer><div><a href="./"><img width="180" src="a/redmix-logo.webp" alt="Redmix Hormigonera"></a></div><div><small>Planta</small><a href="{maps}">Ruta Provincial 16 3297<br>Longchamps, Buenos Aires ↗</a></div><div><small>Contacto</small><a href="tel:+5491138245680">+54 9 11 3824 5680</a><a href="tel:+5491133583377">+54 9 11 3358 3377</a></div><div><small>Correo</small><a href="mailto:info@redmix.com.ar">info@redmix.com.ar</a><a href="mailto:adm@redmix.com.ar">adm@redmix.com.ar</a></div><div class="bottom">© REDMIX Hormigonera <a href="https://www.ideamos.com.ar">Diseño por <img width="78" src="a/ideamos-light.webp" alt="Ideamos"></a><button aria-label="Volver arriba" class="ring top">{icon('down')}</button></div></footer>"""
def page(url,title,desc,content):
 path=Path(url);path.mkdir(parents=True,exist_ok=True)
 base='../'*url.count('/') or './'
 doc=f"""<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><base href="{base}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#131313"><title>{title} | Redmix Hormigonera</title><meta name="description" content="{escape(desc)}"><meta property="og:title" content="{title} | Redmix"><meta property="og:image" content="https://ideamosestudio.github.io/redmix2/a/mixer.webp"><link rel="icon" href="favicon.png"><link rel="preload" href="a/f1.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="site.css?v=7"><script defer src="site.js?v=7"></script></head><body>{nav()}<main>{content}</main>{footer(url=='contacto/')}</body></html>"""
 (path/'index.html').write_text(doc,encoding='utf8')
page('','Hormigón elaborado en Longchamps','Producción de hormigón elaborado, acarreo de bomba y bombeo. Calculá el volumen y pedí presupuesto a Redmix.',hero()+cards()+about()+calc()+faq())
page('quienes-somos/','Nosotros','La empresa y nuestra planta en Longchamps.',cover('Somos<br>Redmix','Una planta en Longchamps y un equipo para acompañarte desde el pedido hasta la descarga.','planta-redmix','Nosotros','contacto/','Contactanos')+about(True)+cards())
for i,s in enumerate(services):page(serviceurl(i),s[1],s[3],service(i))
page('contacto/','Contacto y presupuestos','Pedí una cotización de hormigón o bombeo y consultá cobertura.',contact())
