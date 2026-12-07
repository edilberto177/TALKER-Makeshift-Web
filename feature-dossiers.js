window.TALKER_DOSSIERS = [
  {
    "id": "world",
    "es": "Reacciones al mundo",
    "en": "NPC World Reactions",
    "sub": [
      "La Zona provoca conversaciones, no solo el jugador.",
      "The Zone triggers conversations, not just the player."
    ],
    "cards": [
      {
        "title": [
          "Anomalías y artefactos",
          "Anomalies & artefacts"
        ],
        "body": [
          "Los NPC pueden advertir sobre anomalías cercanas, reaccionar al daño anómalo y comentar el uso o equipamiento de artefactos. El rango de experiencia, la proximidad y los cooldowns regulan cuándo procede hablar.",
          "NPCs can warn about nearby anomalies, react to anomalous damage and comment on artefact use or equipment. Rank, proximity and cooldowns govern eligible speech."
        ]
      },
      {
        "title": [
          "La vida cotidiana",
          "Everyday life"
        ],
        "body": [
          "Las compras, emisiones, cambios de zona, recargas de armas, sueño y sucesos de misión ofrecen oportunidades de reacción. Las diez opciones se configuran en una única página del MCM.",
          "Purchases, emissions, area transitions, weapon reloads, sleeping and mission events can trigger reactions. All ten options share one MCM page."
        ]
      },
      {
        "title": [
          "Control del jugador",
          "Player control"
        ],
        "body": [
          "El interruptor maestro silencia las reacciones automáticas de estos diez eventos; no convierte los eventos desactivados en recuerdos. Cada evento mantiene su política y sus intervalos. No sustituye las mecánicas nativas.",
          "The master switch silences automatic reactions for the ten events; disabled events do not become memories. Each event keeps its policy and intervals. Native mechanics are not replaced."
        ]
      }
    ],
    "stats": [
      [
        "10",
        "eventos configurables",
        "configurable events"
      ]
    ],
    "flow": [],
    "mcm": "world"
  },
  {
    "id": "combat",
    "es": "Diálogo y percepción táctica",
    "en": "Combat Dialogue & Awareness",
    "sub": [
      "Los personajes pueden reaccionar a un combate sin que cada disparo genere una llamada de IA.",
      "Characters can react to combat without every shot triggering AI."
    ],
    "cards": [
      {
        "title": [
          "Percepción independiente",
          "Independent awareness"
        ],
        "body": [
          "El contexto táctico aporta observaciones verificadas del combate. El sistema separa la percepción del interruptor de diálogo automático: se puede silenciar el habla sin perder esa capacidad contextual.",
          "Tactical context supplies verified combat observations. The system separates awareness from automatic dialogue: speech can be disabled without losing contextual awareness."
        ]
      },
      {
        "title": [
          "Barks y callouts",
          "Barks & callouts"
        ],
        "body": [
          "Avisos breves, comentarios de combate, bajas, heridas, burlas y encasquillamientos se regulan mediante controles específicos y cooldowns. El canal automático aplica un radio de 20 m antes de reservar llamadas; no es un límite del diálogo solicitado por el jugador.",
          "Short warnings, combat comments, deaths, injuries, taunts and weapon jams use dedicated controls and cooldowns. The automatic channel applies a 20 m radius before requesting calls; it is not a limit on player-requested dialogue."
        ]
      },
      {
        "title": [
          "Voz con límites",
          "Bounded speech"
        ],
        "body": [
          "El sistema limita los barks a 120 caracteres y pide frases completas. La reproducción comprueba el estado y la distancia al iniciar nuevas líneas; una línea ya iniciada no se corta por cruzar el radio.",
          "The system instructs barks to stay within 120 characters and use complete sentences. Playback checks state and distance at new line starts; crossing the radius does not cut an already-started line."
        ]
      },
      {
        "title": [
          "Ayuda y alerta",
          "Assistance and alert"
        ],
        "body": [
          "Los NPC pueden ayudar al jugador frente a atacantes verificados, reevaluar peligros residuales y solicitar fuego contra un hostil visible. La IA nativa mantiene el control del combate; no se garantiza que dispare ni que elimine al enemigo.",
          "NPCs can assist against verified attackers, reevaluate residual danger and request fire at a visible hostile. Native AI retains combat control; firing or defeating the enemy is not guaranteed."
        ]
      }
    ],
    "stats": [
      [
        "20 m",
        "radio de barks",
        "bark radius"
      ],
      [
        "120",
        "caracteres por bark",
        "characters per bark"
      ]
    ],
    "flow": [],
    "mcm": "combat"
  },
  {
    "id": "conversation",
    "es": "Diálogo ambiental",
    "en": "Ambient NPC Dialogue",
    "sub": [
      "Escucha, habla y deja que los personajes inicien sus propios intercambios.",
      "Listen, speak and let characters start their own exchanges."
    ],
    "cards": [
      {
        "title": [
          "Conversación directa",
          "Direct dialogue"
        ],
        "body": [
          "Habla con el NPC mediante voz o texto. La respuesta se construye a partir del personaje, hechos nativos, relaciones, contexto reciente y recuerdos autorizados; no de palabras clave que disparen comandos.",
          "Talk to NPCs by voice or text. Responses use character identity, native facts, relationships, recent context and authorized memories rather than keyword-triggered commands."
        ]
      },
      {
        "title": [
          "Encuentros espontáneos",
          "Spontaneous encounters"
        ],
        "body": [
          "Saludos ambientales y conversaciones de inactividad pueden empezar sin una petición del jugador. Los umbrales de habla reciente y los cooldowns evitan repetir intervenciones de forma indiscriminada.",
          "Ambient greetings and idle conversations can start without a player request. Recent-speech thresholds and cooldowns limit indiscriminate repetition."
        ]
      },
      {
        "title": [
          "Iniciativa y presupuesto",
          "Initiative & budget"
        ],
        "body": [
          "Los NPC pueden iniciar confrontaciones bajo sus controles de interacción. El permiso general de planificación LLM se configura en General: desactivar el diálogo ambiental no impide que otros sistemas planifiquen.",
          "NPCs may initiate confrontations under interaction controls. The global LLM planning permission is configured in General: disabling ambient dialogue does not block other planners."
        ]
      },
      {
        "title": [
          "Preguntas en grupo",
          "Group questions"
        ],
        "body": [
          "Una pregunta dirigida a varias personas puede seleccionar interlocutores reales cercanos y ordenar sus turnos, en vez de permitir que uno responda por todos.",
          "A question addressed to several people can select real nearby respondents and schedule their turns instead of letting one speak for everyone."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": "conversation"
  },
  {
    "id": "alive",
    "es": "Autonomía de NPC / A-Life",
    "en": "NPC Autonomy / A-Life",
    "sub": [
      "Decisiones personales, oportunidades y actividad de las escuadras, ancladas al motor.",
      "Personal decisions, opportunities and squad activity anchored to the engine."
    ],
    "cards": [
      {
        "title": [
          "Living Zone",
          "Living Zone"
        ],
        "body": [
          "El motor ofrece oportunidades verificadas. Un planificador puede elegir una acción estructurada; el árbitro y los ejecutores Lua comprueban identidad, estado, permisos y disponibilidad antes de actuar. Una intención no mueve el mundo por sí sola.",
          "The engine supplies verified opportunities. A planner may select a structured action; the Lua arbiter and executors verify identity, state, permissions and availability before acting. Intent alone does not change the world."
        ]
      },
      {
        "title": [
          "Metas personales",
          "Personal goals"
        ],
        "body": [
          "Los personajes pueden querer ganar dinero, sobrevivir, buscar suministros, explorar, apoyar camaradas, mejorar equipo o servir a su facción. Actividades como patrullar, descansar, investigar y preparar equipo dependen de candidatos disponibles.",
          "Characters can seek money, survival, supplies, exploration, support for comrades, better equipment or faction goals. Patrol, rest, research and preparation depend on available candidates."
        ]
      },
      {
        "title": [
          "Ayuda y servicios",
          "Aid & services"
        ],
        "body": [
          "Hay módulos de ayuda médica, asistencia a compañeros, emergencias, ayuda material, escoltas, reuniones y cooperación en tareas. No todos los módulos se activan en todos los perfiles.",
          "Modules cover medical aid, companion assistance, emergencies, material aid, escorts, meetings and task cooperation. Not every module is enabled in every profile."
        ]
      },
      {
        "title": [
          "Economía y simulación",
          "Economy & simulation"
        ],
        "body": [
          "Metas de compra personales, comercio entre NPC, pedidos a comerciantes, rutas A-Life y eventos offline se apoyan en oportunidades verificadas. El árbitro conserva el trabajo nativo y evita que una propuesta se convierta en una acción no autorizada.",
          "Personal purchase goals, NPC trade, merchant orders, A-Life routes and offline events rely on verified opportunities. The arbiter preserves native work and blocks unauthorized execution."
        ]
      },
      {
        "title": [
          "Planificación controlada",
          "Controlled planning"
        ],
        "body": [
          "Las decisiones autónomas usan el modelo principal; el usuario regula el presupuesto y los interruptores del MCM. No se garantiza la frecuencia de actividad ni el resultado de una decisión.",
          "Autonomous decisions use the main LLM; the player controls budgets and MCM switches. Activity frequency and outcomes are not guaranteed."
        ]
      },
      {
        "title": [
          "Actividad y adaptadores",
          "Activities and adapters"
        ],
        "body": [
          "El sistema conserva actividades y experiencias de NPC fuera de línea, acuerdos privados y rutas nativas verificadas. ALifePlus puede aportar estados y rutas cuando su API compatible está disponible. Project Inverno puede aportar contexto meteorológico si se activa en MCM; no modifica el clima.",
          "The system retains offline NPC activities and experiences, private agreements and verified native routes. ALifePlus can supply states and routes when its compatible API is available. Project Inverno can supply weather context when enabled in MCM; it does not change the weather."
        ]
      }
    ],
    "stats": [],
    "flow": [
      [
        "Estado de X-Ray",
        "X-Ray state"
      ],
      [
        "Oportunidad",
        "Opportunity"
      ],
      [
        "Planificador",
        "Planner"
      ],
      [
        "Árbitro",
        "Arbiter"
      ],
      [
        "Acción verificada",
        "Verified action"
      ]
    ],
    "mcm": "autonomy"
  },
  {
    "id": "actions",
    "es": "Action Tool Callings",
    "en": "Action Tool Callings",
    "sub": [
      "98 identificadores internos de acción, disponibles según el contexto.",
      "98 internal action IDs, available according to context."
    ],
    "cards": [
      {
        "title": [
          "Hablar no es ejecutar",
          "Speech is not execution"
        ],
        "body": [
          "El LLM selecciona una herramienta con argumentos estructurados. TALKER comprueba qué puede hacer ese personaje en esa situación: identidad, inventario, permisos, objetivo, acuerdos y condiciones nativas. Solo entonces el ejecutor actúa.",
          "The LLM selects a tool with structured arguments. TALKER checks what the character can do in that situation: identity, inventory, permissions, target, agreements and native conditions. Only then can the executor act."
        ]
      },
      {
        "title": [
          "Capacidades conscientes del contexto",
          "Context-aware capabilities"
        ],
        "body": [
          "El catálogo contiene 98 identificadores únicos registrados, no 98 funciones simultáneamente accesibles. Tres son decisiones semánticas del Bridge; los alias y la respuesta sin acción no se cuentan aparte. Las guías a lugares y marcadores comparten una decisión en diálogo de un jugador.",
          "The catalogue contains 98 unique registered action IDs, not 98 simultaneously exposed functions. Three are Bridge-owned semantic decisions; aliases and speech without action are not counted separately. Geographic guides to places and PDA pins share one decision in single-player dialogue."
        ]
      },
      {
        "title": [
          "Acciones intrínsecas",
          "Intrinsic actions"
        ],
        "body": [
          "Guitarra, consumo de una bebida alcohólica propia y despiece de mutantes dependen de condiciones nativas. Los regalos requieren una entrega verificada; aceptar verbalmente no transfiere un objeto.",
          "Guitar, drinking owned alcohol and harvesting mutants depend on native conditions. Gifts require verified handoff; verbal acceptance does not transfer an item."
        ]
      },
      {
        "title": [
          "Acciones nuevas y actualizadas",
          "New and updated actions"
        ],
        "body": [
          "Acuerdos privados de actividad, permisos de canales de facción, reevaluación de alertas y fuego dirigido a un hostil verificado. No son órdenes incondicionales.",
          "Private activity agreements, faction-channel access, alert reevaluation and directed fire at a verified hostile. None is an unconditional command."
        ]
      }
    ],
    "stats": [
      [
        "98",
        "identificadores",
        "internal IDs"
      ],
      [
        "13",
        "familias",
        "families"
      ],
      [
        "3",
        "decisiones semánticas",
        "semantic decisions"
      ]
    ],
    "flow": [
      [
        "Intención",
        "Intent"
      ],
      [
        "Herramienta",
        "Tool"
      ],
      [
        "Validación",
        "Validation"
      ],
      [
        "X-Ray / Bridge",
        "X-Ray / Bridge"
      ]
    ],
    "mcm": "actions"
  },
  {
    "id": "trade",
    "es": "Comercio y economía",
    "en": "Trading & Economy",
    "sub": [
      "Negocia precios, favores y deudas dentro del comercio real.",
      "Negotiate prices, favours and debt inside real trade."
    ],
    "cards": [
      {
        "title": [
          "Negociación nativa",
          "Native negotiation"
        ],
        "body": [
          "Los NPC pueden proponer un precio de un objeto concreto, hacer una contraoferta o negociar el total de una selección de objetos. La sesión Trade utiliza instancias e inventarios reales; una propuesta no mueve los bienes.",
          "NPCs can propose a price for an exact item, counteroffer or negotiate a whole selection. Native Trade uses real item instances and inventories; a proposal does not move goods."
        ]
      },
      {
        "title": [
          "Préstamos y crédito",
          "Loans & credit"
        ],
        "body": [
          "Un préstamo de dinero o un objeto a crédito puede acordarse con vencimiento. Los pagos parciales, revisiones de fecha y condonaciones se vinculan a deudas verificadas. El saldo de una deuda nace solo tras la transferencia acreditada.",
          "Cash loans and item credit can have a due date. Partial repayments, revised deadlines and forgiveness are tied to verified debts. Debt only arises after a verified transfer."
        ]
      },
      {
        "title": [
          "Regalos y favores",
          "Gifts & favours"
        ],
        "body": [
          "El comercio admite objetos gratuitos, dinero adicional y aceptación explícita de favores. Fuera de Trade existe un compromiso de regalo con entrega posterior. Las condiciones se verifican antes de cerrar la operación.",
          "Trade supports free items, extra cash and explicit acceptance of favours. Outside Trade, gift commitments support later delivery. Terms are validated before settlement."
        ]
      },
      {
        "title": [
          "Economía contextual",
          "Contextual economy"
        ],
        "body": [
          "La referencia de precios nativa y la memoria de transacciones permiten negociar con información del juego. No se puede asumir que un objeto existe, que pertenece al interlocutor o que el precio se ha pagado.",
          "Native price references and transaction memory support game-grounded negotiation. Item existence, ownership and payment cannot be assumed."
        ]
      },
      {
        "title": [
          "Comercio separado de ATC",
          "Independent Trade"
        ],
        "body": [
          "El sistema conserva el comercio manual y la resolución de compromisos existentes al desactivar nuevas acciones de IA. El texto hablado de Trade tiene límite de 480 caracteres.",
          "The system keeps manual Trade and existing commitment settlement independent of the new AI-action switch. Spoken Trade text is limited to 480 characters."
        ]
      }
    ],
    "stats": [
      [
        "480",
        "caracteres de diálogo",
        "dialogue characters"
      ]
    ],
    "flow": [],
    "mcm": "actions"
  },
  {
    "id": "contracts",
    "es": "Contratos, guías y tareas",
    "en": "Contracts, Guides & Tasks",
    "sub": [
      "Un trato verbal se convierte en un compromiso verificable.",
      "A verbal agreement becomes a verifiable commitment."
    ],
    "cards": [
      {
        "title": [
          "Guías y escoltas",
          "Guides & escorts"
        ],
        "body": [
          "Puedes pedir a un NPC que te acompañe o te guíe a un objetivo o marcador conocido. También existen escoltas recíprocas. El NPC puede aceptar, rechazar, pausar, reanudar o terminar según el estado del servicio.",
          "Ask an NPC to accompany you or guide you to a known target or marker. Reciprocal escorts also exist. NPCs may accept, decline, pause, resume or end services according to their state."
        ]
      },
      {
        "title": [
          "Precio o favor",
          "Price or favour"
        ],
        "body": [
          "Las rutas de servicio sujetas a contrato requieren una propuesta y aceptación explícita, con dinero, objeto o favor gratuito. El acuerdo pendiente no autoriza la ejecución. El botón gratuito de Trade permite aceptar sin cobrar.",
          "Contract-bound services require a proposal and explicit acceptance, using money, items or a free favour. Pending agreements do not authorize execution. Trade offers an explicit no-charge acceptance."
        ]
      },
      {
        "title": [
          "Citas futuras",
          "Future appointments"
        ],
        "body": [
          "El NPC puede concertar un servicio para una hora del juego y planificar su desplazamiento. El inicio exige cita vigente, llegada o estado exigido y confirmación cuando corresponde.",
          "An NPC may schedule a service for a game-time appointment and plan travel. Starting requires a valid appointment, required arrival/state and confirmation where applicable."
        ]
      },
      {
        "title": [
          "Tareas reales",
          "Real tasks"
        ],
        "body": [
          "El mercado de tareas y las deliberaciones de grupo se apoyan en candidatos nativos. Los líderes pueden aceptar o abandonar tareas; revisiones de ausencia permiten advertir, dar margen o cerrar la pertenencia.",
          "Task markets and squad deliberation rely on native candidates. Leaders may accept or abandon tasks; absence reviews may warn, grant time or end membership."
        ]
      },
      {
        "title": [
          "Reservas y servicios por PDA",
          "PDA bookings and services"
        ],
        "body": [
          "Negocia por DM un encuentro, guía o escolta con el NPC real. Escuadras genéricas de hasta ocho miembros pueden desplazarse mediante rutas nativas verificadas; una reserva colectiva exige consentimiento y aprobación del comandante si procede. La ejecución y pago requieren un encuentro real. No hay teletransporte ni llegada garantizada.",
          "Negotiate a meeting, guide or escort by DM with the actual NPC. Eligible generic squads of up to eight members can travel via verified native routes; collective bookings require consent and commander approval where applicable. Execution and payment require a real rendezvous. No teleportation or guaranteed arrival."
        ]
      },
      {
        "title": [
          "Favores y recompensas",
          "Favours and rewards"
        ],
        "body": [
          "Un NPC puede ofrecer un favor gratuito y solicitar una recompensa tras una acción confirmada. Una recompensa voluntaria no crea una deuda automática; una promesa explícita incumplida puede motivar una reacción del personaje.",
          "An NPC can offer a free favour and request a reward after a confirmed action. A voluntary reward creates no automatic debt; an unfulfilled explicit promise may motivate a character reaction."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": "actions"
  },
  {
    "id": "companions",
    "es": "Compañeros y escuadras",
    "en": "Companion & Squad Interactions",
    "sub": [
      "Relaciones, reclutamiento, órdenes y expediciones.",
      "Relationships, recruitment, orders and expeditions."
    ],
    "cards": [
      {
        "title": [
          "Tu grupo o el suyo",
          "Your squad or theirs"
        ],
        "body": [
          "Recluta a un NPC para tu grupo o solicita entrar en su escuadra. El comandante real decide la admisión, incluso a prueba; no necesita votar con sus subordinados. Un miembro puede pedir permiso para servicios o invitaciones, no admitir al jugador por su cuenta.",
          "Recruit an NPC into your team or request admission into theirs. The actual commander decides admission, including trials, without a squad vote. A subordinate can request permission for services or invitations, not admit the player independently."
        ]
      },
      {
        "title": [
          "Órdenes por voz",
          "Voice orders"
        ],
        "body": [
          "Seguir, esperar, cubrirse, atacar, patrullar, agacharse, tumbarse o saquear son ejemplos de acciones individuales y colectivas. TALKER las enruta al controlador compatible. Las órdenes a subordinados comprueban autoridad y pertenencia.",
          "Follow, wait, take cover, attack, patrol, crouch, lie prone and loot are examples of individual and collective actions. TALKER routes them to the compatible controller and checks authority and membership."
        ]
      },
      {
        "title": [
          "Gestos y ayuda",
          "Gestures & aid"
        ],
        "body": [
          "Los controles de gestos, ayuda de compañeros y comportamiento contextual complementan las órdenes. Separarse amistosamente no equivale a traicionar; el motor y la relación personal se tratan como estados distintos.",
          "Gestures, companion assistance and contextual behaviour complement commands. Leaving amicably is not betrayal; engine membership and personal relationships are distinct."
        ]
      },
      {
        "title": [
          "Interacción de grupo",
          "Group interaction"
        ],
        "body": [
          "Las preguntas al grupo eligen interlocutores reales y programan respuestas sucesivas. Un NPC puede consultar a su escuadra sobre otros asuntos, pero la admisión la decide el líder.",
          "Group questions select real respondents and schedule sequential replies. An NPC may consult their own squad on other matters, but admission is the commander’s decision."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": "companions"
  },
  {
    "id": "campfire",
    "es": "Conversaciones de hoguera",
    "en": "Campfire Conversations",
    "sub": [
      "La hoguera es un espacio social, no una colección fija de frases.",
      "The campfire is a social space, not a fixed phrase list."
    ],
    "cards": [
      {
        "title": [
          "Historias y conversación",
          "Stories & conversation"
        ],
        "body": [
          "Los participantes pueden conversar y compartir historias que conocen. El sistema controla número de turnos, longitud, intervalo entre frases y cooldown, con selección de participantes y roles.",
          "Participants can converse and share stories they know. The system controls turn count, length, line gaps and cooldown, with participant and role selection."
        ]
      },
      {
        "title": [
          "Rumores de boca en boca",
          "Word of mouth"
        ],
        "body": [
          "Un NPC que conoce una historia puede contarla a otros. La transmisión requiere audiencia elegible y recibo de reproducción completada; distingue conocer el suceso de conocer a quién se atribuye. No convierte al oyente en testigo.",
          "An NPC who knows a story can tell others. Transfer requires an eligible audience and completed playback receipt; event knowledge is separate from knowing its attribution. Listeners do not become eyewitnesses."
        ]
      },
      {
        "title": [
          "Guitarra y ambiente",
          "Guitar & ambience"
        ],
        "body": [
          "Tocar la guitarra es una herramienta independiente sujeta a condiciones nativas. La sustitución de voces de hoguera y los tiempos de conversación tienen controles propios.",
          "Playing guitar is a separate tool subject to native conditions. Campfire voice replacement and conversation timing have dedicated controls."
        ]
      },
      {
        "title": [
          "Prioridad del jugador",
          "Player priority"
        ],
        "body": [
          "PTT tiene prioridad sobre turnos autónomos pendientes; la fogata respeta el intervalo tras una conversación directa y la longitud configurada. La reproducción ya audible no se corta indiscriminadamente.",
          "Push-to-talk takes priority over pending autonomous turns; campfires respect the cooldown after direct dialogue and configured length. Already audible playback is not indiscriminately cut off."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": "campfire"
  },
  {
    "id": "pda",
    "es": "Mensajería PDA y radio",
    "en": "PDA Messaging & Radio",
    "sub": [
      "Una red de contactos, información y comunicaciones dentro de la Zona.",
      "A network of contacts, intelligence and communications inside the Zone."
    ],
    "cards": [
      {
        "title": [
          "Contactos y mensajes",
          "Contacts & messages"
        ],
        "body": [
          "Contactos verificados, mensajes privados y respuestas permiten continuar conversaciones a distancia. La identidad y el permiso determinan quién puede recibir una nota. La entrega diferida no prueba lectura física.",
          "Verified contacts, private messages and replies allow conversations at a distance. Identity and permission determine who can receive a note. Delayed delivery does not prove physical reading."
        ]
      },
      {
        "title": [
          "Noticias e Intel",
          "News & Intel"
        ],
        "body": [
          "El PDA ofrece noticias, solicitudes, SOS, informes e información que los NPC pueden ofrecer gratis o por un precio. Una consulta privada no es una publicación pública. Los informes mantienen autor, cuerpo, permisos y procedencia.",
          "The PDA offers news, requests, SOS, reports and intelligence that NPCs can offer for free or at a price. A private inquiry is not a public post. Reports retain author, body, permissions and provenance."
        ]
      },
      {
        "title": [
          "Mapas y marcadores",
          "Maps & markers"
        ],
        "body": [
          "Enseña una entrada del PDA, pide que marquen un lugar conocido o comparte una ubicación. El NPC solo puede guiarte hacia un objetivo verificable y sujeto al acuerdo correspondiente.",
          "Show a PDA entry, ask an NPC to mark a known place or share a location. NPCs can guide only to verified targets under applicable agreements."
        ]
      },
      {
        "title": [
          "Canal de escuadra",
          "Squad channel"
        ],
        "body": [
          "La PDA incluye un historial compartido de escuadra, con respuestas NPC y miembros verificados. No se crean mensajes directos duplicados ni se comparten noticias de acceso restringido por esta vía. Local/anfitrión; canal del invitado pendiente.",
          "The PDA includes a shared squad history with NPC replies and verified members. No duplicate DMs or restricted news are forwarded through this route. Local/host; guest channel pending."
        ]
      },
      {
        "title": [
          "Radio y privacidad",
          "Radio & privacy"
        ],
        "body": [
          "Radio manual, privacidad, sonido de respuesta y comunicaciones espontáneas tienen controles independientes.",
          "Manual radio, privacy, reply sound and spontaneous communication have independent controls."
        ]
      },
      {
        "title": [
          "News, Intel y canales",
          "News, Intel and channels"
        ],
        "body": [
          "News ofrece filtros de noticias generales, facción autorizada, no leídas y búsqueda. Intel separa información, acuerdos, SOS y PDAs recuperados. Los contactos pueden responder en privado cuando procede y los líderes verificados pueden conceder acceso a su canal de facción.",
          "News offers all, authorized faction, unread and search filters. Intel separates information, agreements, SOS and recovered PDAs. Contacts may reply privately where appropriate; verified leaders can grant faction-channel access."
        ]
      },
      {
        "title": [
          "Actividad y compromisos privados",
          "Private activities and commitments"
        ],
        "body": [
          "La incorporación a expediciones anunciadas y la negociación de actividades se realizan por conversación privada, vinculada a un plan real y términos actuales. Una propuesta no equivale a aceptar; la ausencia o el incumplimiento se revisan con el sistema de compromisos.",
          "Joining announced expeditions and negotiating activities takes place through private conversation tied to a real plan and current terms. A proposal is not acceptance; absence or broken commitments are reviewed through the existing accountability system."
        ]
      },
      {
        "title": [
          "Network y notificaciones",
          "Network and notifications"
        ],
        "body": [
          "Las reacciones a mensajes públicos ponderan NPC en línea y proximidad geográfica; los mensajes directos mantienen su destinatario. Hay límites y permisos de publicación, y las negociaciones sensibles pueden pasar a privado. El salto de línea, notificaciones y movimiento real siguen sujetos a comprobación dentro del juego.",
          "Reactions to public posts weight online NPCs and geographical proximity; direct messages keep their recipient. Publication limits and permissions apply, and sensitive negotiations may move to private messages. Wrapping, notifications and physical movement still require in-game verification."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": "pda"
  },
  {
    "id": "memory",
    "es": "Memoria y consolidación Delta",
    "en": "Memory & Delta Consolidation",
    "sub": [
      "El NPC no necesita releer toda su vida para recordar lo que importa.",
      "An NPC need not reread its entire life to recall what matters."
    ],
    "cards": [
      {
        "title": [
          "Memoria de trabajo",
          "Working memory"
        ],
        "body": [
          "Hasta ocho eventos recientes y ocho turnos de diálogo directo acompañan el contexto. El sistema incorpora recuerdos históricos relevantes, diario de acciones, hechos, notas y conocimientos autorizados; no envía indiscriminadamente el EventStore entero.",
          "Up to eight recent events and eight direct dialogue turns accompany context. The system includes relevant historical memories, action journal, facts, notes and authorized knowledge; it does not send the entire EventStore indiscriminately."
        ]
      },
      {
        "title": [
          "900 eventos: umbral, no límite de SQLite",
          "900 events: threshold, not a SQLite limit"
        ],
        "body": [
          "El ajuste memory_size vale 900 por defecto (2–2000 en la lógica de consolidación). Al alcanzarlo se comprimen lotes cronológicos elegibles por NPC; el evento más reciente se conserva. Los originales siguen disponibles en el EventStore y su archivo externo. 900 no es un tope global del índice MiniLM.",
          "memory_size defaults to 900 (2–2000 in consolidation logic). At the threshold, eligible chronological batches per NPC are compressed; the most recent event is preserved. Originals remain available in EventStore and its external archive. 900 is not a global MiniLM index cap."
        ]
      },
      {
        "title": [
          "Jerarquía de resúmenes",
          "Summary hierarchy"
        ],
        "body": [
          "La primera compresión pasa a largo plazo; los ciclos posteriores promocionan el resumen intermedio y comprimen el siguiente lote. Límites de 900 y 6000 bytes UTF-8 respectivamente. Por defecto se usa el LLM principal; Studio permite seleccionar Gemini Flash-Lite o un modelo personalizado exclusivamente para consolidación.",
          "The first compression becomes long-term memory; later cycles promote the mid-term summary and compress the next batch. Limits are 900 and 6000 UTF-8 bytes respectively. The main LLM is used by default; Studio can select Gemini Flash-Lite or a custom model specifically for consolidation."
        ]
      },
      {
        "title": [
          "Seguridad narrativa",
          "Narrative safety"
        ],
        "body": [
          "La consolidación es asíncrona y verifica identidad exacta, cursor, revisión y época antes de aplicar cambios. Un fallo preserva la memoria anterior; las notas nuevas no se pierden por una petición en vuelo. No se convierte prosa del LLM en un pago o acción cumplida.",
          "Consolidation is asynchronous and verifies exact identity, cursor, revision and epoch before committing. Failure preserves earlier memory; new notes survive an in-flight request. LLM prose does not create payments or completed actions."
        ]
      },
      {
        "title": [
          "Resumen no es olvido",
          "A summary is not forgetting"
        ],
        "body": [
          "Los resúmenes proporcionan continuidad narrativa; MiniLM recupera detalles concretos de los originales cuando son pertinentes. Los dos mecanismos trabajan juntos y no borran el historial canónico.",
          "Summaries provide narrative continuity; MiniLM retrieves specific original details when relevant. Both mechanisms work together without deleting canonical history."
        ]
      }
    ],
    "stats": [
      [
        "900",
        "umbral por defecto",
        "default threshold"
      ],
      [
        "8 + 8",
        "eventos y turnos",
        "events and turns"
      ],
      [
        "900 / 6000",
        "bytes de resúmenes",
        "summary bytes"
      ]
    ],
    "flow": [
      [
        "Eventos originales",
        "Original events"
      ],
      [
        "Lote cronológico",
        "Chronological batch"
      ],
      [
        "Intermedio",
        "Mid-term"
      ],
      [
        "Largo plazo",
        "Long-term"
      ]
    ],
    "mcm": "memory"
  },
  {
    "id": "sqlite",
    "es": "SQLite / guardado externo",
    "en": "SQLite / External saves",
    "sub": [
      "Historial completo fuera del archivo .scop, sin cargar con él cada guardado.",
      "Full history outside the .scop file, reducing save-file growth."
    ],
    "cards": [
      {
        "title": [
          "Por qué existe",
          "Why it exists"
        ],
        "body": [
          "El historial original puede crecer con cada encuentro. Incrustarlo entero en el archivo .scop aumenta el tamaño del guardado y puede comprometer la carga. TALKER externaliza ese historial en original_events.sqlite3, conservando una referencia verificable en la partida cuando el guardado externo se confirma. El objetivo es evitar ese crecimiento, no prometer que ningún guardado pueda fallar.",
          "Original history can grow with every encounter. Embedding it all in the .scop file increases save size and may compromise loading. TALKER externalizes history into original_events.sqlite3, retaining a verified reference in the save after successful external storage. The goal is to prevent this growth, not guarantee that saves can never fail."
        ]
      },
      {
        "title": [
          "Al guardar: snapshot por lotes",
          "On save: batched snapshot"
        ],
        "body": [
          "La escritura de los eventos originales ocurre únicamente al guardar, no incrementalmente mientras juegas. Se envían lotes de hasta 128 filas o 1,5 MB de contenido enmarcado por petición; la etapa queda privada hasta validar offsets, conteo, bytes y SHA-256 completo.",
          "Original events are written only when saving, not incrementally during gameplay. Batches contain up to 128 rows or 1.5 MB of framed content per request; staging remains private until offsets, count, bytes and full SHA-256 are verified."
        ]
      },
      {
        "title": [
          "Publicación atómica y fallback",
          "Atomic publication & fallback"
        ],
        "body": [
          "Una transacción confirma el checkpoint, se verifica el commit y se compara de nuevo el grafo Lua. Solo tras éxito se omiten los originales del guardado nativo. Ante error se conserva el historial nativo íntegro; si hay restauración pendiente se conserva la referencia y la cola. No se sobrescribe silenciosamente una referencia válida con un historial vacío.",
          "A transaction commits the checkpoint, then verifies it and compares the Lua graph again. Originals are omitted from the native save only after success. Failure preserves intact native history; pending restores retain the reference and queue. A valid reference is not silently replaced by empty history."
        ]
      },
      {
        "title": [
          "Al cargar: recuperación exacta",
          "On load: exact restoration"
        ],
        "body": [
          "La referencia identifica el checkpoint; el Bridge lee el archivo externo, restaura páginas y comprueba identidad, generación, linaje, conteo y hash. Los eventos recibidos durante la restauración permanecen en cola y se integran después. Se mantiene una barrera de lectura si la restauración falla.",
          "The reference identifies the checkpoint; the Bridge reads the external file, restores pages and verifies identity, generation, lineage, count and hash. Events received during restoration remain queued and merge afterwards. Failed restoration maintains a read barrier."
        ]
      },
      {
        "title": [
          "Separar partidas e índice",
          "Separate saves and index"
        ],
        "body": [
          "El índice vectorial live_memory_r556.sqlite3 es una base derivada independiente, no la fuente de verdad del historial. Los checkpoints completos aún no están deduplicados entre sí. Para transferir partidas, conserva sus bases asociadas y realiza copias con juego y Bridge cerrados.",
          "The live_memory_r556.sqlite3 vector index is a separate derived database, not the history source of truth. Full checkpoints are not yet deduplicated against each other. When moving saves, retain their associated databases and back up with game and Bridge closed."
        ]
      },
      {
        "title": [
          "Evidencia real y límites",
          "Real evidence & limits"
        ],
        "body": [
          "En una prueba de restauración se recuperaron los 308 eventos con hash correcto y se incorporó uno en cola (309 en total). La escritura por lotes requiere todavía validación dentro del juego. Límites defensivos: 256 MB, 200 000 eventos y 60 s de preparación/transporte/verificación; no son promesas de escala ni de latencia.",
          "A restoration test recovered all 308 events with the correct hash and merged one queued event (309 total). Batched writes still require in-game validation. Defensive bounds: 256 MB, 200,000 events and 60 s for preparation/transport/verification; not scale or latency promises."
        ]
      }
    ],
    "stats": [
      [
        "308 / 308",
        "restaurados en una prueba",
        "restored in one test"
      ],
      [
        "128",
        "filas por lote máx.",
        "max rows per batch"
      ],
      [
        "SHA-256",
        "integridad",
        "integrity"
      ]
    ],
    "flow": [
      [
        "EventStore",
        "EventStore"
      ],
      [
        "Lotes privados",
        "Private batches"
      ],
      [
        "SQLite + hash",
        "SQLite + hash"
      ],
      [
        "Referencia .scop",
        " .scop reference"
      ]
    ],
    "mcm": ""
  },
  {
    "id": "minilm",
    "es": "MiniLM / recuperación semántica",
    "en": "MiniLM / Semantic Retrieval",
    "sub": [
      "Recuerdos concretos sin enviar miles de eventos al modelo.",
      "Specific memories without sending thousands of events to the model."
    ],
    "cards": [
      {
        "title": [
          "Embeddings locales",
          "Local embeddings"
        ],
        "body": [
          "El modelo paraphrase-multilingual-MiniLM-L12-v2 funciona localmente en CPU y representa el significado con vectores de 384 dimensiones. Usa una entrada de hasta 128 tokens, priorizando la intervención actual y contexto reciente si cabe. No necesita una llamada remota por cada vector.",
          "paraphrase-multilingual-MiniLM-L12-v2 runs locally on CPU and represents meaning using 384-dimensional vectors. Its input is capped at 128 tokens, prioritizing the current utterance and recent context as space permits. Each vector needs no remote API call."
        ]
      },
      {
        "title": [
          "Selección con coseno modificado",
          "Modified cosine ranking"
        ],
        "body": [
          "Se buscan recuerdos pertinentes para la pregunta actual. El ranking combina 95% de similitud coseno, 3% de solapamiento léxico y 2% de coincidencia de categoría, con un pequeño bonus para eventos aún no consolidados. La identidad, testigos, tiempo y permisos se filtran antes de elegir.",
          "Relevant memories are searched for the current question. Ranking combines 95% cosine similarity, 3% lexical overlap and 2% category overlap, with a small bonus for unconsolidated events. Identity, witnesses, time and permissions are filtered before selection."
        ]
      },
      {
        "title": [
          "10 indexados + 2 pendientes",
          "10 indexed + 2 pending"
        ],
        "body": [
          "Hasta diez recuerdos indexados compiten por relevancia y hasta dos aún pendientes entran por una selección independiente léxica y de categoría. No es obligatorio que existan doce candidatos. Los duplicados recientes y la pregunta actual se excluyen antes de seleccionar; el presupuesto puede reducir las plazas.",
          "Up to ten indexed memories compete on relevance, and up to two pending memories enter through independent lexical/category selection. Twelve candidates need not exist. The system excludes recent duplicates and the current question before selection; budgets can reduce the final count."
        ]
      },
      {
        "title": [
          "Presupuesto del prompt",
          "Prompt budget"
        ],
        "body": [
          "Los bloques históricos admiten hasta 2100 caracteres para indexados y 410 para pendientes, separados de los resúmenes y el diálogo reciente. Si falta el encoder o el índice, existen rutas léxicas conservadoras; una paráfrasis puede perderse hasta indexar.",
          "Historical blocks allow up to 2100 characters for indexed and 410 for pending memories, separately from summaries and recent dialogue. Conservative lexical fallbacks cover missing encoders or indexes; paraphrases can be missed before indexing."
        ]
      },
      {
        "title": [
          "Indexación de baja interferencia",
          "Low-interference indexing"
        ],
        "body": [
          "Se indexa en segundo plano, no durante el guardado. El sistema procesa un evento por lote, espera mínima de 500 ms tras trabajo, umbral estimado de 40 FPS y presupuesto blando de 50 ms. Se suspenden nuevos lotes durante combate, PTT, diálogo prioritario o heartbeat obsoleto; una inferencia ya iniciada no se puede cancelar de forma garantizada.",
          "Indexing runs in the background, not during saves. The system processes one event per batch, at least 500 ms after work, an estimated 40 FPS floor and a soft 50 ms budget. New batches pause during combat, PTT, foreground dialogue or stale heartbeat; an already-running inference cannot be reliably cancelled."
        ]
      },
      {
        "title": [
          "Independencia y reutilización",
          "Independence & reuse"
        ],
        "body": [
          "El índice derivado usa SQLite WAL, reutiliza embeddings por contenido y repone membresía al cambiar sesión o revisión. No se atribuye un porcentaje de precisión ni FPS garantizados.",
          "The derived index uses SQLite WAL, reuses content-addressed embeddings and rebuilds membership on session or revision changes. No guaranteed accuracy or FPS is claimed."
        ]
      }
    ],
    "stats": [
      [
        "384",
        "dimensiones",
        "dimensions"
      ],
      [
        "10 + 2",
        "recuerdos por consulta",
        "memories per query"
      ],
      [
        "95 / 3 / 2",
        "ranking híbrido",
        "hybrid ranking"
      ]
    ],
    "flow": [
      [
        "Pregunta actual",
        "Current question"
      ],
      [
        "Filtro de acceso",
        "Access filter"
      ],
      [
        "MiniLM + ranking",
        "MiniLM + ranking"
      ],
      [
        "Top 10 + 2",
        "Top 10 + 2"
      ],
      [
        "Prompt compacto",
        "Compact prompt"
      ]
    ],
    "mcm": ""
  },
  {
    "id": "social",
    "es": "Relaciones, reputación y rumores",
    "en": "Relationships, Reputation & Rumours",
    "sub": [
      "Lo que haces importa; lo que otros saben tiene una procedencia.",
      "What you do matters; what others know has provenance."
    ],
    "cards": [
      {
        "title": [
          "Confianza y experiencia personal",
          "Trust & personal experience"
        ],
        "body": [
          "TALKER distingue familiaridad, confianza, afinidad y lealtad de los hechos objetivos y del goodwill nativo. Una reacción subjetiva solo se aplica al intercambio significativo que la originó, tras guardar la respuesta válida.",
          "TALKER separates familiarity, trust, affinity and loyalty from objective facts and native goodwill. A subjective reaction applies only to its meaningful exchange, after the valid reply is saved."
        ]
      },
      {
        "title": [
          "Causas de goodwill",
          "Goodwill causes"
        ],
        "body": [
          "El contexto puede recuperar deltas reales y los motivos verificados por facción o testigo: tareas, bajas, rescates o regalos acreditados. No se inventan causas ni se comparte automáticamente un valor privado. La reputación nativa y la relación personal siguen siendo independientes.",
          "Context can retrieve real deltas and verified reasons by faction or witness: tasks, deaths, rescues or confirmed gifts. Causes are not invented and private values are not automatically shared. Native reputation and personal relationships remain separate."
        ]
      },
      {
        "title": [
          "Cómo viaja una historia",
          "How stories travel"
        ],
        "body": [
          "La noticia puede propagarse por exposición probabilística, conversaciones realmente reproducidas, contactos simulados verificados y lecturas PDA autorizadas. El receptor obtiene un recuerdo de segunda mano, no un registro de testigo. Se conserva fuente y atribución; conocer el suceso no implica conocer al responsable.",
          "News can propagate through probabilistic exposure, completed spoken conversations, verified simulated contacts and authorized PDA reads. The recipient receives second-hand memory, not eyewitness status. Source and attribution persist; knowing an event does not imply knowing who caused it."
        ]
      },
      {
        "title": [
          "Facciones y alcance",
          "Factions & reach"
        ],
        "body": [
          "La fama local, de facción y general se habilita por etapas temporales. Amistades cercanas pueden dar más relevancia a una noticia conocida de otra facción, pero no conceden conocimiento automático. La difusión no es universal ni instantánea.",
          "Local, faction and general fame become eligible in time stages. Close friends may give more relevance to known news from another faction, but do not grant automatic knowledge. Diffusion is neither universal nor instant."
        ]
      },
      {
        "title": [
          "Hechos importantes",
          "Important events"
        ],
        "body": [
          "El código pondera el Brain Scorcher (100), Miracle Machine y muerte de líder (90), reputación extrema (80), objetivos de historia (65), rescate de escuadra verificado (45) y misión importante (40). La atribución de eliminación de escuadra exige muertes de todos los miembros y más del 80% acreditado al jugador; no basta con que desaparezca.",
          "Code weights Brain Scorcher (100), Miracle Machine and leader death (90), extreme reputation (80), story goals (65), verified squad rescue (45) and important missions (40). Squad wipeout attribution requires deaths of all tracked members and over 80% credited to the player; disappearance is insufficient."
        ]
      },
      {
        "title": [
          "Rareza y frecuencia",
          "Rarity & frequency"
        ],
        "body": [
          "Un wipeout aislado tiene importancia 20; rachas de 3/5/10 de la misma facción y día suben a 35/45/60. Los sucesos rutinarios pueden agruparse para ahorrar contexto, sin eliminar originales ni combinar resultados incompatibles. Rescates nativos de rehenes conservan el recuerdo privado verificado.",
          "An isolated wipeout has importance 20; streaks of 3/5/10 in one faction and day increase it to 35/45/60. Routine events can be grouped to save context without deleting originals or merging incompatible outcomes. Native hostage rescues retain verified private memory."
        ]
      }
    ],
    "stats": [],
    "flow": [
      [
        "Testigo",
        "Witness"
      ],
      [
        "Hecho / atribución",
        "Event / attribution"
      ],
      [
        "Difusión autorizada",
        "Authorized spread"
      ],
      [
        "Recuerdo de segunda mano",
        "Second-hand memory"
      ]
    ],
    "mcm": ""
  },
  {
    "id": "knowledge",
    "es": "Game Knowledge y percepción",
    "en": "Game Knowledge & Grounding",
    "sub": [
      "Los personajes distinguen lo que saben del estado actual del mundo.",
      "Characters distinguish what they know from the current world state."
    ],
    "cards": [
      {
        "title": [
          "Conocimiento por perfil",
          "Profile knowledge"
        ],
        "body": [
          "Las bibliotecas de conocimiento y los perfiles personalizados aportan hechos de juego pertinentes. MiniLM ayuda a recuperar información relevante.",
          "Knowledge libraries and custom profiles provide relevant game facts. MiniLM helps retrieve relevant information."
        ]
      },
      {
        "title": [
          "Biblioteca efectiva MO2",
          "Effective MO2 library"
        ],
        "body": [
          "El índice de solo lectura considera textos efectivos de los mods, su procedencia y límites de tamaño. No ejecuta scripts ni extrae XDB. Esto permite aportar contexto del entorno instalado sin asumir que todos los mods existen.",
          "The read-only index considers effective mod texts, provenance and size bounds. It does not execute scripts or unpack XDB. Installed environment context need not assume every mod is present."
        ]
      },
      {
        "title": [
          "Geografía y orientación",
          "Geography & orientation"
        ],
        "body": [
          "El router espacial ayuda a distinguir una ubicación, una ruta o una pregunta regional. Los marcadores y destinos dependen de datos geográficos y objetivos conocidos; no inventa destinos ejecutables.",
          "The spatial router helps distinguish locations, routes and regional questions. Markers and destinations rely on geographical data and known targets; executable destinations are not invented."
        ]
      },
      {
        "title": [
          "Percepción diegética",
          "Diegetic grounding"
        ],
        "body": [
          "El contexto combina objetos, escena cercana, PDA nativo, heridas verificadas y estado del personaje según controles disponibles. El conocimiento estático nunca sustituye inventario, dinero, identidad, posición o contratos del motor.",
          "Context combines objects, nearby scene, native PDA, verified injuries and character state according to available controls. Static knowledge never replaces engine inventory, money, identity, position or contracts."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": ""
  },
  {
    "id": "voice",
    "es": "Voz, STT, TTS y HUD",
    "en": "Voice, STT, TTS & HUD",
    "sub": [
      "Del micrófono a la conversación, con texto y sonido contextual.",
      "From microphone to conversation, with contextual text and sound."
    ],
    "cards": [
      {
        "title": [
          "Reconocimiento y modelo",
          "Recognition & model"
        ],
        "body": [
          "Local Whisper es la opción recomendada y se prepara automáticamente; selecciona CUDA compatible o CPU INT8 como alternativa. Groq Whisper sigue disponible en la nube. El usuario elige idioma y servicio, no CPU/GPU manualmente.",
          "Local Whisper is recommended and prepared automatically; compatible CUDA is selected or CPU INT8 used as fallback. Groq Whisper remains available as a cloud alternative. The user selects language and service, not CPU/GPU manually."
        ]
      },
      {
        "title": [
          "Síntesis y reproducción",
          "Synthesis & playback"
        ],
        "body": [
          "Piper local, Google y Deepgram, además de texto sin voz, son las opciones disponibles. Las familias y regiones disponibles dependen del catálogo, el idioma y las credenciales. Google y Deepgram tienen opciones de streaming compatibles; no todas las voces y servicios lo soportan.",
          "Local Piper, Google, Deepgram and text-only are the available options. Available families and regions depend on catalogue, language and credentials. Google and Deepgram have supported streaming options; not every voice or service supports it."
        ]
      },
      {
        "title": [
          "Subtítulos inmersivos",
          "Immersive subtitles"
        ],
        "body": [
          "Los subtítulos pueden mostrarse en HUD, debajo del NPC, en PDA o desactivarse según a quién se dirige el diálogo. Los avisos de combate usan texto inmediato; el renderizado, oclusión y HUD nativo requieren comprobación dentro del juego.",
          "Subtitles can be shown in HUD, below the NPC, in PDA or disabled depending on who is addressed. Combat barks display immediate text; rendering, occlusion and native HUD still require in-game checks."
        ]
      },
      {
        "title": [
          "Diálogo natural y límites",
          "Natural dialogue & limits"
        ],
        "body": [
          "El sistema utiliza instrucciones explícitas para terminar frases dentro del límite real de texto hablado. El modelo puede incumplirlo y se conserva el recorte defensivo. El volumen, velocidad, distancias, modos de subtítulo y salida se controlan según la ruta.",
          "The system uses explicit instructions to finish sentences within the actual spoken-text limit. A model may violate it and defensive clipping remains. Volume, rate, distance, subtitle modes and output depend on the route."
        ]
      }
    ],
    "stats": [],
    "flow": [
      [
        "Micrófono / texto",
        "Mic / text"
      ],
      [
        "STT",
        "STT"
      ],
      [
        "Contexto + LLM",
        "Context + LLM"
      ],
      [
        "TTS / HUD",
        "TTS / HUD"
      ]
    ],
    "mcm": ""
  },
  {
    "id": "coop",
    "es": "Multijugador xrRazom",
    "en": "xrRazom Multiplayer",
    "sub": [
      "Habla con los NPC de una Zona compartida.",
      "Talk to NPCs in a shared Zone."
    ],
    "cards": [
      {
        "title": [
          "Anfitrión e invitado",
          "Host & guest"
        ],
        "body": [
          "El invitado conserva STT local; el anfitrión proporciona rutas LLM y TTS. La conexión in-game se detecta mediante la API xrRazom. Las herramientas no se abren a jugador contra jugador.",
          "Guests retain local STT; the host supplies LLM and TTS routes. In-game connection is detected through xrRazom APIs. Tools are not exposed player-to-player."
        ]
      },
      {
        "title": [
          "Escuadras compartidas",
          "Shared squads"
        ],
        "body": [
          "Las órdenes colectivas y las individuales compatibles pasan por el controlador de compañeros compartido. Follow/regroup individual y otras rutas sin setter válido no se anuncian como disponibles.",
          "Collective and supported individual orders go through the shared companion controller. Individual follow/regroup and routes without a valid setter are not advertised as available."
        ]
      },
      {
        "title": [
          "Expediciones y comercio",
          "Expeditions & trade"
        ],
        "body": [
          "Contratos vinculados a identidad Steam64 y tareas nativas; el invitado no se inserta como miembro A-Life en la escuadra NPC. Trade se abre en el cliente y usa recibos observados.",
          "Contracts bind to Steam64 identity and native tasks; guests are not inserted as A-Life members of NPC squads. Trade opens on the client and uses observed receipts."
        ]
      },
      {
        "title": [
          "Alcance actual",
          "Current scope"
        ],
        "body": [
          "La compatibilidad xrRazom existente se conserva, pero el desarrollo reciente se ha centrado en un jugador. Las nuevas rutas de actividad y servicios no se anuncian como compatibles con invitados; se requiere validación real entre anfitrión e invitado.",
          "Existing xrRazom compatibility is retained, but recent development has focused on single-player. New activity and service routes are not advertised as guest-compatible; real host/guest validation is required."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": ""
  },
  {
    "id": "studio",
    "es": "Launcher, Studio y rendimiento",
    "en": "Launcher, Studio & Performance",
    "sub": [
      "Configura, diagnostica y controla los proveedores sin alterar la partida a mano.",
      "Configure, diagnose and control providers without manually editing saves."
    ],
    "cards": [
      {
        "title": [
          "Launcher",
          "Launcher"
        ],
        "body": [
          "Launcher inicia el proxy (8000) y el Bridge (8001), muestra diagnósticos y métricas y ofrece comprobación de actualizaciones Beta/Stable. Valida rutas independientes; el juego y servicios deben estar detenidos para instalar una actualización.",
          "Launcher starts the proxy (8000) and Bridge (8001), shows diagnostics and metrics, and checks Beta/Stable updates. It validates separate installation paths; the game and services must be stopped before applying an update."
        ]
      },
      {
        "title": [
          "Studio",
          "Studio"
        ],
        "body": [
          "Studio recomienda DeepSeek V4.1 Flash para conversación; acepta un modelo personalizado. La consolidación reutiliza el principal por defecto o permite un modelo separado. El primer arranque del Bridge es obligatorio antes de abrir Studio; después puede abrirse sin Bridge activo.",
          "Studio recommends DeepSeek V4.1 Flash for conversation and supports a custom model. Consolidation uses the main model by default or an optional separate model. The first successful Bridge startup is required before Studio opens; offline Studio access is available afterwards."
        ]
      },
      {
        "title": [
          "Presupuestos y optimización",
          "Budgets & optimization"
        ],
        "body": [
          "Se compactan los prompts, se reutilizan instrucciones estables para facilitar caching y se filtran capacidades y recuerdos relevantes. Los presupuestos de llamadas son configurables. MiniLM se ejecuta localmente y el trabajo de indexación se reduce cuando el jugador está ocupado. No se promete un ahorro fijo de tokens ni de FPS.",
          "Prompts are compacted, stable instructions support prefix caching, and relevant capabilities and memories are filtered. Call budgets are configurable. MiniLM runs locally and indexing is reduced while the player is busy. No fixed token or FPS saving is promised."
        ]
      },
      {
        "title": [
          "Calidad de vida y diagnóstico",
          "Quality of life & diagnostics"
        ],
        "body": [
          "El MCM y los scripts incluyen opciones de HUD, cancelación de recarga, asistencia de escalada a compañeros, control de notificaciones, tecla de interacción y filtros de audio, según perfil. Los ZIP de diagnóstico permiten revisar errores sin publicar claves. Escape y algunos comportamientos nativos siguen pendientes de validación.",
          "MCM and scripts include HUD options, reload cancellation, companion climb assistance, notification controls, interaction keys and audio filters depending on profile. Diagnostic ZIPs help investigate errors without publishing keys. Escape and some native behaviours remain pending validation."
        ]
      },
      {
        "title": [
          "Instalación y reparación",
          "Installation and repair"
        ],
        "body": [
          "PREPARE_TALKER.cmd prepara dependencias, MiniLM y Whisper local recomendado. El actualizador verifica archivos y permite restauración; conserva datos personales y elimina archivos gestionados obsoletos reconocidos. Una sustitución de beta.3 con el mismo tag requiere reparación manual para usuarios que ya estén en beta.3.",
          "PREPARE_TALKER.cmd prepares dependencies, MiniLM and recommended Local Whisper. The updater verifies files and supports rollback; it preserves personal data and removes recognized obsolete managed files. A same-tag beta.3 replacement requires manual repair for users already on beta.3."
        ]
      }
    ],
    "stats": [],
    "flow": [],
    "mcm": ""
  }
];
