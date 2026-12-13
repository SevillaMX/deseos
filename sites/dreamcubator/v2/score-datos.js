/* Sueño Score: preguntas, áreas y consejos. Lo usan aplica.html (quiz) y score.html (reporte). */
window.SCORE = {
  areas: [
    {id:"sueno", nombre:"Sueño claro", q:[
      ["¿Puedes decir en una frase qué quieres lograr con tu negocio este año?","Escribe tu sueño en una frase que puedas decir en voz alta en 10 segundos. Si no cabe en una frase, todavía no es un plan."],
      ["¿Sabes cuánto quieres ganar cada mes y para cuándo?","Ponle número y fecha a tu meta. Con eso se calcula cuántos clientes necesitas y cuántas conversaciones por semana."],
      ["¿Tienes por escrito a quién le vendes y qué problema le resuelves?","Describe a tu cliente ideal en tres líneas: quién es, qué le duele y qué ya intentó. Todo tu contenido sale de ahí."]]},
    {id:"oferta", nombre:"Oferta", q:[
      ["¿Tienes un producto o servicio con precio fijo que la gente ya compra?","Empaqueta lo que ya haces en una oferta con nombre, entregables y precio fijo. Sin precio fijo cada venta es una negociación."],
      ["¿Tu oferta cuesta más de US$300 (~$6,000 MXN)?","Con tickets bajos necesitas muchísimos clientes. Revisa si puedes armar una versión más completa que valga más de US$300 (~$6,000 MXN)."],
      ["¿Puedes explicar en 30 segundos por qué te eligen a ti?","Escribe tu diferencia en una frase: qué haces distinto y qué resultado se llevan. Pruébala con tres clientes."]]},
    {id:"contenido", nombre:"Contenido y marca", q:[
      ["¿Publicas al menos 3 veces por semana?","Elige un formato que puedas sostener, como un reel corto de una toma, y publícalo 3 veces por semana durante 33 días."],
      ["¿Tu marca se ve igual en todas tus redes?","Usa los mismos colores, foto y frase en todas tus redes. La gente compra lo que reconoce."],
      ["¿Alguna vez te han escrito para comprar por algo que publicaste?","Cierra cada publicación con una sola acción clara, como «escríbeme la palabra PLAN». Sin acción, el contenido no vende."]]},
    {id:"ventas", nombre:"Clientes y ventas", q:[
      ["¿Corres anuncios o los corriste en los últimos 3 meses?","Empieza con un presupuesto chico en Meta para la pieza que mejor te funcionó sola, y míralo todos los días."],
      ["¿Contestas todos los mensajes en menos de 24 horas?","Un mensaje que espera más de un día casi siempre se enfría. Pon respuestas automáticas para las preguntas que más te hacen."],
      ["¿Das seguimiento a quien preguntó y no compró?","Haz una lista de quien preguntó y no compró en los últimos 33 días, y escríbele hoy. Ahí suele estar la venta más rápida."]]},
    {id:"sistema", nombre:"Sistema", q:[
      ["¿Tienes tus prospectos en un solo lugar (CRM), y no en tu cabeza o en WhatsApp?","Pasa a todos tus prospectos a un solo lugar, con en qué etapa va cada uno. Lo que no se ve, no se sigue."],
      ["¿Algo de tu marketing funciona aunque tú no estés?","Automatiza una sola cosa esta semana: la bienvenida a quien te escribe por primera vez."],
      ["¿Sabes cuánto te cuesta conseguir un cliente?","Divide lo que gastaste en anuncios y herramientas el mes pasado entre los clientes nuevos. Ese número decide cuánto puedes invertir."]]}
  ],
  ventas: ["Menos de US$1,000 (~$20,000 MXN)","US$1,000 a 5,000 (~$20,000 a 100,000 MXN)","US$5,000 a 20,000 (~$100,000 a 400,000 MXN)","Más de US$20,000 (~$400,000 MXN)"],
  frenos: ["Tiempo","No sé qué hacer","No tengo equipo","No me alcanza","Otro"],
  prefs: ["Que lo hagan por mí (Studio)","Construirlo con guía (Startup)","Aprender yo solo (comunidad)"],
  inv: ["Sí","Sí, con plan","No por ahora"],
  califica: d => d.v>=1 && (d.i===0||d.i===1) && (d.p===0||d.p===1),
  nivel: pct => pct>=70?"alto":pct>=40?"medio":"bajo",
  cod: o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),
  dec: s => { try{ s=s.replace(/-/g,"+").replace(/_/g,"/"); return JSON.parse(decodeURIComponent(escape(atob(s)))); }catch(_){ return null; } }
};
