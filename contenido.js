// TEXTOS DE LA PRESENTACIÓN. Editen aquí y recarguen la página; no hace falta tocar nada más.
window.CONTENIDO = {
  // VLAN PROPUESTAS: cámbienlas por las que tengan en Packet Tracer.
  // "areas" usa los nombres de dependencia del modelo; "dispositivos" tiene prioridad sobre el área.
  vlans: [
    { id:10, nombre:"Administración", color:"#4da3ff", areas:["Gerencia","Recursos Humanos","Sala de reuniones","Capacitación","Cafetería","Zona de descanso"] },
    { id:20, nombre:"Logística", color:"#ffb020", areas:["Recepción","Seguridad","Bodega","Carga y descarga","Control de carga","Sala de espera"] },
    { id:30, nombre:"Servicio al cliente", color:"#ff6fb5", areas:["Servicio al cliente"] },
    { id:40, nombre:"Tecnología", color:"#b68cff", areas:["Soporte TI","Operaciones TI","Taller de mantenimiento","Data Center","MDF","Cuarto de UPS"] },
    { id:50, nombre:"Voz", color:"#4fe07a", dispositivos:["Teléfono"] },
    { id:60, nombre:"CCTV y accesos", color:"#ff5a4f", areas:["Videovigilancia","Control de acceso","Filtro de seguridad","CCTV"] },
    { id:70, nombre:"Wi-Fi", color:"#ffe94a", areas:["Red inalámbrica"] }
  ],
  secciones: [
    { id:"portada", kicker:"Proyecto de cableado estructurado", titulo:"SkyCargo Logistics",
      integrantes:[["Wuendi Lorena Triana Castro","56670"],["Diego Fernando Gomez Vera","56670"],["Miguel Eduardo León Contento","56670"],["Luz Nidian Lasso Chavarro","56628"],["Daniel Eduardo Rivera Noguera","56670"]] },
    { id:"pisos", kicker:"El reto", titulo:"Tres pisos, una sola red",
      cifras:[["130","puntos RJ45"],["29–40","personas"]],
      lista:["Piso 3 · Tecnología","Piso 2 · Administración","Piso 1 · Logística"] },
    { id:"topologia", kicker:"Topología", titulo:"Estrella jerárquica",
      texto:"Cada equipo tiene su propio cable hasta un punto central.",
      lista:["Si falla un cable, solo cae un equipo","MDF como centro, un IDF por piso inferior","Es la que pide TIA-568"] },
    { id:"vlans", kicker:"Segmentación", titulo:"Cada área, su red", leyendaVlan:true,
      texto:"Las VLAN separan el tráfico. Las reglas de acceso (ACL) limitan quién llega a dónde." },
    { id:"redundancia", kicker:"Redundancia", titulo:"Sin un solo camino",
      lista:["2 entradas de internet","Router principal y de respaldo","2 switches core","2 enlaces de fibra a cada IDF"] },
    { id:"cableado", kicker:"Cableado", titulo:"Longitudes dentro de norma", medidor:true,
      texto:"Este es el recorrido horizontal más largo.", nota:"Longitud estimada sobre el modelo 1:1." },
    { id:"categoria", kicker:"El cable", titulo:"¿Por qué Cat6A?",
      barras:[["Cat5e","1 Gb/s",10],["Cat6","10 Gb/s hasta ~55 m",55],["Cat6A","10 Gb/s hasta 100 m",100]],
      lista:["Margen para PoE y Wi-Fi","Evita recablear"],
      nota:"Packet Tracer no distingue entre Cat5 y Cat6: la categoría se define en el diseño físico." },
    { id:"normas", kicker:"Normativa", titulo:"Se ve en la maqueta",
      normas:[
        ["568","TIA-568","Estrella jerárquica, enlace permanente ≤ 90 m, cobre y fibra."],
        ["569","TIA-569","Cuartos alineados, bandejas y ductos."],
        ["606","TIA-606","Cada punto tiene un ID: cuarto, patch panel y puerto."],
        ["607","TIA-607","Barras de tierra y conductor vertical."],
        ["iso","ISO/IEC 11801","Referente internacional de cableado genérico: backbone y horizontal."]
      ],
      nota:"Cumplimiento en el diseño. La certificación exige medir la instalación real." },
    { id:"cierre", kicker:"Conclusión", titulo:"Ordenada, segmentada y redundante",
      cifras:[["130","puntos etiquetados"],["3","cuartos"],["35,6 m","tramo máximo"]], boton:"Explorar el modelo" },

    // ---- ANEXOS: no se exponen; sirven para responder preguntas ----
    { id:"p1", anexo:true, kicker:"Anexo · Piso 1", titulo:"Logística · 37 puntos", lista:["8 cámaras IP","5 controladores de acceso","2 Access Points","IDF-1"] },
    { id:"p2", anexo:true, kicker:"Anexo · Piso 2", titulo:"Administración · 45 puntos", lista:["8 puestos de servicio al cliente","4 cámaras IP","2 Access Points","IDF-2"] },
    { id:"p3", anexo:true, kicker:"Anexo · Piso 3", titulo:"Tecnología · 48 puntos", lista:["Data center","Sensores IoT","4 puertas restringidas","MDF"] },
    { id:"etiquetas", anexo:true, kicker:"Anexo · Etiquetado", titulo:"Los 130 puntos", texto:"Elige un punto para ver su recorrido.", tabla:true }
  ]
};
