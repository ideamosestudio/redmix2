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
 slides=[('mixer','Hormigón','elaborado','Producimos, transportamos y bombeamos hormigón para tu obra desde Longchamps, Buenos Aires.'),('camion-bomba','Acarreo','de bomba',services[1][3]),('bombeo-obra','Bombeo de','hormigón',services[2][3])]
 html=''
 for i,(img,a,b,desc) in enumerate(slides):
  h='h1' if i==0 else 'h2'
  html+=f"""<article class="slide {'active' if not i else ''}" {'inert' if i else ''}><img class="scene" src="a/{img}.webp" alt="" {'fetchpriority="high"' if not i else 'loading="lazy"'}><div class="copy">{tag('Redmix Hormigonera' if not i else 'Servicios de obra')}<{h}>{a}<br>{b}<em>.</em></{h}><p>{desc}</p>
  <div class="actions">{button('Solicitar presupuesto','contacto/' if i==0 else 'contacto/?servicio='+str(i))}<a class="second" href="{'#servicios' if not i else serviceurl(i)}">{'Ver servicios' if not i else 'Ver servicio'}{icon('down' if not i else 'up')}</a></div></div></article>"""
 return f"""<div class="journey"><section class="hero" aria-label="Servicios destacados">{html}<div class="rail"><div class="controls"><button class="ring prev" aria-label="Anterior">{icon('arr')}</button><button class="ring next" aria-label="Siguiente">{icon('arr')}</button><span class="num" aria-live="polite">01</span><span class="line"></span>03</div><button class="explore">Explorá la obra {icon('down')}</button><div class="cam" hidden><label for="angle">{icon('cube')} Vista 3D</label><input type="range" aria-label="Ángulo de la cámara" min="-100" max="100" value="0" id="angle"><button id="play" aria-label="Pausar movimiento"><svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg></button></div></div>
 <div class="wipe" aria-hidden="true"><strong>REDMIX</strong></div><div class="cutaway" inert>
 <div class="chapter">{tag("01 / En obra")}<h2>Dentro de <br>la losa<em>.</em></h2><p>Seguí bajando para ver cómo se combinan el acero y el hormigón.</p></div>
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
 doc=f"""<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><base href="{base}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#131313"><title>{title} | Redmix Hormigonera</title><meta name="description" content="{escape(desc)}"><meta property="og:title" content="{title} | Redmix"><meta property="og:image" content="https://ideamosestudio.github.io/redmix2/a/mixer.webp"><link rel="icon" href="favicon.png"><link rel="preload" href="a/f1.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="site.css?v=4"><script defer src="site.js?v=4"></script></head><body>{nav()}<main>{content}</main>{footer(url=='contacto/')}</body></html>"""
 (path/'index.html').write_text(doc,encoding='utf8')
page('','Hormigón elaborado en Longchamps','Producción de hormigón elaborado, acarreo de bomba y bombeo. Calculá el volumen y pedí presupuesto a Redmix.',hero()+cards()+about()+calc()+faq())
page('quienes-somos/','Nosotros','La empresa y nuestra planta en Longchamps.',cover('Somos<br>Redmix','Una planta en Longchamps y un equipo para acompañarte desde el pedido hasta la descarga.','planta-redmix','Nosotros','contacto/','Contactanos')+about(True)+cards())
for i,s in enumerate(services):page(serviceurl(i),s[1],s[3],service(i))
page('contacto/','Contacto y presupuestos','Pedí una cotización de hormigón o bombeo y consultá cobertura.',contact())
