window.TALKER_SYSTEMS = {
  "groups": [
    {
      "id": "social",
      "es": "Conversación y vida social",
      "en": "Conversation and social",
      "intro_es": "Las reacciones subjetivas y preguntas a grupos dependen del contexto real. La incorporación a una escuadra la decide su comandante.",
      "intro_en": "Subjective reactions and group questions depend on verified context. Squad admission is a commander decision."
    },
    {
      "id": "gifts",
      "es": "Regalos y entregas",
      "en": "Gifts and handoffs",
      "intro_es": "Un regalo puede acordarse verbalmente y completarse mediante la interacción física; las promesas no cuentan como entregas.",
      "intro_en": "A gift can be agreed verbally and completed through physical interaction; promises are not deliveries."
    },
    {
      "id": "team",
      "es": "Grupo del jugador",
      "en": "Player team membership",
      "intro_es": "El NPC puede aceptar unirse, separarse o romper la relación. La pertenencia y la hostilidad son estados diferentes.",
      "intro_en": "An NPC may join, leave or break ties. Membership and hostility are separate states."
    },
    {
      "id": "expedition",
      "es": "Expediciones NPC",
      "en": "NPC expedition membership",
      "intro_es": "Puedes viajar con una escuadra ajena sin convertir a todos sus integrantes en tus compañeros. La invitación y aceptación son distintas.",
      "intro_en": "Travel with another squad without recruiting every member. Invitation and acceptance are distinct."
    },
    {
      "id": "orders",
      "es": "Órdenes de escuadra",
      "en": "Orders to whole squads or one subordinate",
      "intro_es": "Habla con el líder o con un integrante para solicitar órdenes colectivas o individuales compatibles con el controlador nativo.",
      "intro_en": "Address the leader or a member to request collective or individual orders supported by the native controller."
    },
    {
      "id": "movement",
      "es": "Tácticas individuales",
      "en": "Individual tactical behavior",
      "intro_es": "Las peticiones pasan a acciones de movimiento, postura, combate o saqueo solo si el NPC y el motor pueden realizarlas.",
      "intro_en": "Requests become movement, posture, combat or looting actions only when the NPC and engine can perform them."
    },
    {
      "id": "services",
      "es": "Escoltas y guías",
      "en": "Voluntary escorts and guides",
      "intro_es": "Un guía o escolta puede aceptar, negociar, rechazar o finalizar el servicio. Los acuerdos pendientes no son ejecución.",
      "intro_en": "A guide or escort may accept, negotiate, decline or end a service. Pending agreements are not execution."
    },
    {
      "id": "appointments",
      "es": "Citas y compensaciones",
      "en": "Service appointments and compensation",
      "intro_es": "Los servicios futuros se vinculan a fechas del juego, identidad, destino y compensación cuando corresponde.",
      "intro_en": "Future services are bound to game time, identity, destination and compensation where applicable."
    },
    {
      "id": "tasks",
      "es": "Tareas y responsabilidad",
      "en": "Squad tasks and accountability",
      "intro_es": "El líder y la escuadra negocian sobre tareas reales, con comprobación del candidato nativo y de la pertenencia.",
      "intro_en": "The leader and squad negotiate real tasks, with native candidate and membership checks."
    },
    {
      "id": "pda",
      "es": "PDA, mapas e información",
      "en": "PDA, maps and verified intelligence",
      "intro_es": "Los marcadores, mensajes e informes se apoyan en datos reales y permisos. Un NPC no puede revelar algo solo porque el jugador lo mencione.",
      "intro_en": "Markers, messages and reports rely on real data and permissions. Mentioning a fact does not grant an NPC knowledge of it."
    },
    {
      "id": "personal",
      "es": "Capacidades y objetivos personales",
      "en": "Personal capabilities and goals",
      "intro_es": "Guitarra, consumo de alcohol propio, despiece de mutantes y objetivos personales según el estado real del NPC.",
      "intro_en": "Guitar, owned alcoholic drinks, mutant harvesting and personal goals depend on the NPC’s actual state."
    },
    {
      "id": "conflict",
      "es": "Hostilidad y conflictos",
      "en": "Hostility, threats and robbery",
      "intro_es": "Las amenazas, atracos y hostilidad se representan como estados del juego separados. Las condiciones y consecuencias se verifican.",
      "intro_en": "Threats, robberies and hostility are distinct game states. Conditions and consequences are validated."
    },
    {
      "id": "trade",
      "es": "Comercio nativo",
      "en": "Native Trade decisions",
      "intro_es": "Las propuestas del LLM modifican condiciones de la sesión nativa, no inventan transferencias. El saldo e inventario acreditan el resultado.",
      "intro_en": "LLM proposals adjust native session terms, not fabricated transfers. Balance and inventory verify the outcome."
    }
  ],
  "actions": [
    {
      "id": "record_social_experience",
      "group": "social",
      "es": "Registrar una reacción subjetiva significativa del NPC a la intervención actual tras guardar su respuesta hablada; no inventa hechos.",
      "en": "Optional, exceptional subjective NPC reaction to the player's CURRENT, directly spoken and meaningful exchange. Consider your actual feeling every completed spoken turn; choose supported, respected, offended, grateful, impressed, disappointed or wary only when your response is personally meaningful; no tool is needed for a neutral turn. Use the exact felt_* enum; never invent facts or call it for greetings, mechanical Trade, or unaddressed chatter. This is NOT a report of objective help, rescue, betrayal or a promise. TALKER queues the reaction and commits it only after the exact spoken NPC reply is saved; no language matching.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "example": [
        "Gracias por confiar en mí.",
        "Thanks for trusting me."
      ],
      "detail_es": "Se aplica a un intercambio directo y personalmente significativo, no a un saludo rutinario. Registra una percepción subjetiva (gratitud, respeto, cautela, etc.) tras conservar la respuesta hablada; no inventa un rescate ni una promesa cumplida.",
      "summary_en": "Record meaningful subjective reaction, not objective facts."
    },
    {
      "id": "open_group_question",
      "group": "social",
      "es": "Abrir una pregunta al grupo o consultar a la propia escuadra.",
      "en": "Open the current semantic question to nearby real stalkers so several may answer sequentially. Decide the addressee from the WHOLE meaning of the CURRENT PLAYER LINE, never from keywords and never from the NPC's generated reply. When the current player intervention genuinely addresses multiple nearby people/the nearby group, use this action instead of respond_only: one NPC must not answer on behalf of everyone. Also use this action with consult_own_squad=true when YOU want to consult your own real squad about other matters, even if the player addressed only you. NEVER use it to decide player admission: the commander alone decides. Do not claim a vote occurred. Otherwise use respond_only for one-person dialogue. question_summary must preserve the intended meaning without adding facts. Set gift_item_name only when the PLAYER is offering that item as a gift; TALKER selects actual nearby respondents and schedules them without simultaneous speech.",
      "semantic": false,
      "aliases": [
        "open_player_question_to_group"
      ],
      "photo": "dialogue",
      "example": [
        "¿Alguno de vosotros sabe qué pasó aquí?",
        "Does anyone here know what happened?"
      ],
      "detail_es": "La intención de la frase actual determina si se dirige a varios NPC. El juego selecciona interlocutores reales y programa respuestas sucesivas. También permite consultar a la propia escuadra, pero la admisión del jugador la decide únicamente su comandante.",
      "summary_en": "Ask nearby NPCs/consult squad; never seek admission votes."
    },
    {
      "id": "send_private_pda_note",
      "group": "social",
      "es": "Enviar una nota personal de NPC a NPC con contacto PDA verificado; entrega diferida, sin implicar lectura física.",
      "en": "Optional NPC-authored PERSONAL private message to another real NPC with an earned, verified TALKER PDA address. Choose exactly one recipient_id advertised in NPC_VERIFIED_PDA_CONTACTS; do not invent names/IDs or send to the player. Write your own short text only if you genuinely decide to contact that person. Never fabricate verified world facts, never call for a routine greeting, and never use this tool to automatically forward witness gossip. TALKER checks the contact, living sender/recipient and clock before queuing a delayed private delivery. No native PDA animation or physical receipt is implied.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "El destinatario debe estar en los contactos PDA verificados del emisor. Se comprueba identidad y estado de ambos antes de encolar la entrega; no supone animación nativa ni lectura física.",
      "summary_en": "Send private note to exact verified NPC contact."
    },
    {
      "id": "request_private_information",
      "group": "social",
      "es": "Abrir una consulta privada sobre un stalker identificado en el directorio PDA; no publica una solicitud ni revela informes.",
      "en": "When the PLAYER genuinely asks this NPC privately for information about a specific real stalker, open a private inquiry using subject_name exactly as the target is publicly known in the PDA directory. This is NOT a public Requests post. No witness data is revealed and no payment is made by opening the inquiry. The NPC may refuse to participate; never use it for routine mention of a person's name. TALKER checks exact identity and a verified direct interaction (original contact history or an authenticated co-op guest dialogue) before creating the inquiry.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "La identidad solicitada debe coincidir con una entrada real del directorio y el contacto debe estar verificado. Abrir la consulta no publica una solicitud, ni revela información, ni efectúa un pago.",
      "summary_en": "Open private inquiry about exact real stalker."
    },
    {
      "id": "accept_player_gift",
      "group": "gifts",
      "es": "Aceptar un nuevo regalo de objeto fuera del comercio.",
      "en": "Record one concrete PLAYER->NPC item-gift commitment outside native Trade. Use it when THIS INDIVIDUAL NPC genuinely accepts a NEW unconditional gift the player offered directly to this NPC. A request for an item is speech until the player agrees to hand it over. Never use to drink, use, or acknowledge an already-owned or previously received item. Never reinterpret a direct one-NPC gift as open_group_question merely because the NPC's generated reply mentions other people. Copy item_name from the live conversation/context as precisely as possible and quantity actually intended. Decide from the offer, without knowing the player's inventory. TALKER checks privately; an unavailable item leaves only verbal acceptance. This tool records intent only: it never transfers the item or opens Trade. Interaction Dot Marks performs and verifies the later physical handoff.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "example": [
        "Toma este botiquín, es para ti.",
        "Here, this medkit is for you."
      ],
      "detail_es": "Acepta una oferta genuina sin conocer mágicamente el inventario del jugador. La comprobación de disponibilidad es privada; si falta el objeto, solo queda la aceptación verbal. Interaction Dot Marks verifica la entrega posterior.",
      "summary_en": "Accept a NEW player-to-NPC handoff, never consumption of NPC-owned items."
    },
    {
      "id": "accept_player_money_gift",
      "group": "gifts",
      "es": "Registrar el compromiso de recibir dinero fuera del comercio.",
      "en": "Record one concrete PLAYER->NPC ruble-gift commitment outside native Trade. Use only when this NPC genuinely accepts an exact ruble amount explicitly offered by the player as a gift. Never use to ask for a service fee. amount is the exact amount offered. TALKER validates the live player balance and recipient; the tool records intent only and Interaction Dot Marks performs and verifies the later physical handoff.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "Te regalo 500 rublos.",
        "I want to give you 500 roubles."
      ],
      "detail_es": "El saldo del jugador debe permitir la cantidad exacta aceptada. El compromiso no debita la cartera; requiere la entrega física posterior.",
      "summary_en": "Accept only cash explicitly offered as a gift; never a service fee."
    },
    {
      "id": "cancel_player_gift",
      "group": "gifts",
      "es": "Cancelar un compromiso de regalo aún pendiente.",
      "en": "Cancel one still-pending gift commitment with this NPC. Copy commitment_id exactly from SOCIAL_TRADE_COMMITMENTS context; do not invent an id.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "Se selecciona un compromiso existente y todavía pendiente. No revierte entregas finalizadas ni inventa un identificador de compromiso.",
      "summary_en": "Cancel exact pending gift commitment before delivery."
    },
    {
      "id": "give_item_to_player",
      "group": "gifts",
      "es": "Regalar al jugador un objeto que el NPC posee.",
      "en": "Give the player item(s) this NPC owns now, outside Trade. Copy item_name exactly from the current NPC inventory; never invent ownership. TALKER resolves/verifies exact live IDs and rejects ambiguous, quest or non-transferable items. This is a gift, not a sale.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "example": [
        "¿Te sobra una venda?",
        "Do you have a spare bandage?"
      ],
      "detail_es": "Comprueba que el NPC posee las instancias exactas y transferibles. Si el objeto es ambiguo, de misión o no se puede entregar, la acción se rechaza; no equivale a una venta.",
      "summary_en": "Give owned item outside Trade."
    },
    {
      "id": "give_money_to_player",
      "group": "gifts",
      "es": "Regalar dinero al jugador desde la cartera del NPC.",
      "en": "Give the player rubles from this NPC's wallet now, outside Trade. TALKER validates funds and verifies both wallet deltas. This is not a Trade price.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "detail_es": "La cantidad procede de la cartera real del NPC. Se verifican fondos y cambios de saldo de ambos participantes; no equivale a fijar un precio comercial.",
      "summary_en": "Give exact amount from own funds outside Trade."
    },
    {
      "id": "recruit_npc",
      "group": "team",
      "es": "Reclutar al NPC para el grupo del jugador.",
      "en": "Join the PLAYER'S companion squad. This moves the NPC toward the player; it does not put the player in the NPC's group.",
      "semantic": false,
      "aliases": [
        "npc_joins_player_team"
      ],
      "photo": "squad",
      "example": [
        "¿Quieres unirte a mi grupo?",
        "Want to join my squad?"
      ],
      "detail_es": "La petición incorpora al NPC al grupo del jugador, si la acepta y la integración nativa lo permite. No incorpora al jugador al grupo del NPC.",
      "summary_en": "Join player companion team."
    },
    {
      "id": "dismiss_npc",
      "group": "team",
      "es": "Separar a un compañero por orden explícita.",
      "en": "Legacy explicit player-command dismissal: remove this companion from the player's squad. For the NPC's own autonomous decision, mutual/practical separation, or a socially meaningful parting, prefer leave_player_squad; for a true hostile betrayal use betray_player_squad instead.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "example": [
        "Puedes dejar el grupo.",
        "You can leave the squad."
      ],
      "detail_es": "Es la separación solicitada explícitamente por el jugador. Para una decisión propia del NPC se distingue la salida voluntaria de la traición hostil.",
      "summary_en": "Dismiss current player companion."
    },
    {
      "id": "leave_player_squad",
      "group": "team",
      "es": "El NPC abandona el grupo sin hostilidad.",
      "en": "As a current player companion, voluntarily leave the player's companion squad WITHOUT becoming hostile. Use when this character genuinely decides that travelling separately is better, including an amicable mutual separation, a practical parting, or an angry break that still does not justify violence. Do not invent an automatic trust/reputation penalty: leaving the squad and the quality of the relationship are separate facts. TALKER waits for the spoken line, safely unwinds companion state, and verifies X-Ray no longer considers the NPC a companion.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "example": [
        "Será mejor que sigamos por separado.",
        "We should go our separate ways."
      ],
      "detail_es": "El NPC decide terminar la pertenencia sin hacerse hostil. Se comprueba que X-Ray ya no lo considera compañero; no se aplica automáticamente una penalización de reputación.",
      "summary_en": "Voluntarily leave player squad without hostility."
    },
    {
      "id": "betray_player_squad",
      "group": "team",
      "es": "El NPC abandona el grupo y pasa a ser hostil.",
      "en": "As a current player companion, deliberately break from the player's squad AND become genuinely hostile to the player. Use only when this character has truly crossed from disagreement, resentment, refusal, warning or departure into a present decision to treat the player as an enemy. TALKER waits for the spoken line, safely removes companion/squad ownership first, verifies the separation, and only then applies hostility. Never use merely for dramatic language, an argument, or a non-hostile decision to part ways.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "detail_es": "La ruptura requiere una decisión de hostilidad real, no un simple enfado o desacuerdo. Se separa al NPC de la escuadra y se comprueba el estado nativo.",
      "summary_en": "Leave player squad and become hostile."
    },
    {
      "id": "offer_player_npc_expedition",
      "group": "expedition",
      "es": "Ofrecer una invitación a una escuadra NPC.",
      "en": "Offer the player membership in this NPC commander's existing native group. This records a pending invitation only; it NEVER adds the player to the expedition in the same turn. Use it only when this NPC genuinely decides the social relationship, trust, obligations and current circumstances justify inviting the player now. Low or absent familiarity should carry substantial social uncertainty rather than implicit trust; meaningful confidence should feel earned through the relationship and verified circumstances. Low familiarity can justify caution but is not a mechanical threshold. TALKER does not hardcode a trust threshold, required test, minimum conversation count or admission procedure. A later player turn must explicitly accept the still-live invitation before join_npc_expedition can execute.",
      "semantic": false,
      "aliases": [
        "invite_player_to_npc_expedition",
        "invite_player_to_npc_squad"
      ],
      "photo": "squad",
      "example": [
        "¿Puedo acompañaros en vuestra expedición?",
        "Can I travel with your expedition?"
      ],
      "detail_es": "El comandante puede emitir una invitación. Un subordinado solicita la aprobación del comandante. La invitación no incorpora al jugador hasta que exista aceptación mutua; las reservas PDA conservan sus propios términos.",
      "summary_en": "Offer squad invitation; subordinate requests commander approval. Admission requires later acceptance."
    },
    {
      "id": "join_npc_expedition",
      "group": "expedition",
      "es": "Admitir al jugador en una escuadra NPC.",
      "en": "Admit the consenting player into your existing NPC-led squad now only after you personally decide to accept; assess trust, reputation, needs and risk. A request is not automatic approval. If you grant membership, select this action in the same response, including trials. Only the verified commander may use this action. Decide personally; never ask squadmates for approval or delegate admission. A subordinate directs the player to the actual commander. For ordinary direct speech no prior structured invitation is required. Set player_consents=true only for genuine mutual agreement; questions, counteroffers and uncertainty are not consent. Use respond_only while negotiating. Membership persists until departure, expulsion or squad loss. State agreed terms; never invent consent or votes. Legacy public PDA reservations retain their verified terms.",
      "semantic": false,
      "aliases": [
        "player_joins_npc_expedition",
        "player_joins_npc_squad"
      ],
      "photo": "squad",
      "example": [
        "Acepto, voy con vosotros.",
        "I accept; I am coming with you."
      ],
      "detail_es": "El comandante real decide personalmente si acepta al jugador, incluso a prueba, considerando confianza y circunstancias. En diálogo directo no necesita una invitación estructurada previa; sí consentimiento mutuo. No se somete a votación.",
      "summary_en": "Commander alone: if you personally accept, admit consenting player (trial included); player_consents=true."
    },
    {
      "id": "leave_npc_expedition",
      "group": "expedition",
      "es": "Finalizar la pertenencia a la expedición.",
      "en": "End the player's persistent TALKER membership in this NPC-led squad.",
      "semantic": false,
      "aliases": [
        "player_leaves_npc_squad"
      ],
      "photo": "squad",
      "example": [
        "Me separo de vuestra expedición.",
        "I am leaving your expedition."
      ],
      "detail_es": "Se cierra la pertenencia a la expedición identificada; no equivale a reclutar o despedir a los miembros de esa escuadra.",
      "summary_en": "End player membership in NPC squad."
    },
    {
      "id": "command_actor_squad",
      "group": "orders",
      "es": "Dar una orden táctica a los compañeros vivos del jugador.",
      "en": "Issue one structured tactical order to ALL living actor-controlled companions. Only available while the player objectively holds squad command authority. Choose member_action from the published enum; TALKER revalidates the authoritative axr_companions roster before fan-out.",
      "semantic": false,
      "aliases": [
        "command_all_player_companions"
      ],
      "photo": "squad",
      "example": [
        "Que todo el grupo se ponga a cubierto.",
        "Everyone take cover."
      ],
      "detail_es": "La orden se dirige al grupo del jugador. Los integrantes elegibles se determinan mediante el controlador real, no una lista inventada por el LLM.",
      "summary_en": "Order eligible player companions under verified authority."
    },
    {
      "id": "order_squad_member",
      "group": "orders",
      "es": "Dar una orden táctica a un subordinado concreto. En escuadras compartidas xrRazom, solo setters individuales disponibles; follow/regroup individual bloqueados.",
      "en": "As the verified native commander of your own X-Ray squad, issue one bounded tactical order to ONE exact online subordinate. Copy member_id from verified native-squad context. For native xrRazom companions, individual commands use its single-NPC native setters (attack, crouch, stand, wait, hold_position, take_cover, loot_corpses, stop_looting), only when exposed at runtime. Individual follow/regroup remain blocked if xrRazom would reassign a whole squad. For non-companion native A-Life squads, TALKER uses its original generic per-NPC route. Every command is revalidated before execution.",
      "semantic": false,
      "aliases": [
        "order_one_npc_squad_member"
      ],
      "photo": "squad",
      "example": [
        "Dile a ese compañero que espere aquí.",
        "Tell that squad member to wait here."
      ],
      "detail_es": "La orden identifica a un subordinado concreto y exige una ruta individual disponible. En escuadras compartidas xrRazom no se ofrece follow/regroup individual.",
      "summary_en": "Order one verified native squad subordinate."
    },
    {
      "id": "command_npc_squad",
      "group": "orders",
      "es": "Ordenar a los subordinados elegibles de la escuadra nativa.",
      "en": "As the verified native commander of your own X-Ray squad, issue one bounded tactical order to ALL currently eligible online subordinates in that exact native squad. TALKER revalidates every member at execution; this never recruits them into the actor squad or replaces their A-Life scheme.",
      "semantic": false,
      "aliases": [
        "command_all_npc_squad_members"
      ],
      "photo": "squad",
      "example": [
        "Ordena a tus hombres que mantengan posición.",
        "Tell your men to hold position."
      ],
      "detail_es": "La autoridad del NPC y su escuadra real se comprueban antes de trasladar una orden a los miembros elegibles.",
      "summary_en": "Order all eligible native squad subordinates."
    },
    {
      "id": "follow",
      "group": "movement",
      "es": "Seguir al jugador tras aceptar la petición.",
      "en": "Follow/accompany the player now ONLY after this character has genuinely decided to do that favor. For an independent stalker, a bare unexplained request from someone with no authority normally deserves a question/terms first; do not call this tool on that questioning turn unless existing trust, urgency or context already makes immediate agreement believable. The game adapter turns acceptance into a temporary escort contract.",
      "semantic": false,
      "aliases": [
        "follow_player"
      ],
      "photo": "combat",
      "example": [
        "Sígueme.",
        "Follow me."
      ],
      "detail_es": "Pide que el NPC siga al jugador. La ruta depende de que el interlocutor sea elegible para ese comportamiento nativo.",
      "summary_en": "Follow player under valid authority and service terms."
    },
    {
      "id": "regroup",
      "group": "movement",
      "es": "Reagruparse con el jugador.",
      "en": "Regroup/follow the player now.",
      "semantic": false,
      "aliases": [
        "regroup_with_player"
      ],
      "photo": "combat",
      "example": [
        "Reagrúpate conmigo.",
        "Regroup with me."
      ],
      "detail_es": "Solicita volver a reunirse con el jugador mediante el controlador compatible. No genera teletransporte por sí sola.",
      "summary_en": "Regroup with player using companion controller."
    },
    {
      "id": "resume",
      "group": "movement",
      "es": "Reanudar el seguimiento.",
      "en": "Resume following the player.",
      "semantic": false,
      "aliases": [
        "resume_following_player"
      ],
      "photo": "combat",
      "example": [
        "Sigue andando conmigo.",
        "Keep following me."
      ],
      "detail_es": "Reanuda el comportamiento de seguimiento existente. No crea una expedición o contrato nuevo.",
      "summary_en": "Resume following player."
    },
    {
      "id": "wait",
      "group": "movement",
      "es": "Esperar en la posición actual.",
      "en": "Wait at the current position.",
      "semantic": false,
      "aliases": [
        "wait_here"
      ],
      "photo": "combat",
      "example": [
        "Espérame aquí.",
        "Wait here."
      ],
      "detail_es": "Pide esperar mediante la lógica de compañeros, conservando el contexto de la orden previa cuando la ruta lo permite.",
      "summary_en": "Wait here without leaving companion team."
    },
    {
      "id": "hold_position",
      "group": "movement",
      "es": "Mantener la posición.",
      "en": "Hold the current position.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Mantén esta posición.",
        "Hold this position."
      ],
      "detail_es": "Solicita mantener la posición a través de la orden táctica correspondiente; el motor conserva la autoridad sobre la IA.",
      "summary_en": "Hold current position until further orders."
    },
    {
      "id": "take_cover",
      "group": "movement",
      "es": "Buscar cobertura mediante el controlador de compañeros.",
      "en": "Move/take cover using the companion controller.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Busca cobertura.",
        "Take cover."
      ],
      "detail_es": "Activa el comportamiento nativo de cobertura cuando existe un controlador compatible; no inventa una posición segura.",
      "summary_en": "Take cover using available companion controller."
    },
    {
      "id": "patrol",
      "group": "movement",
      "es": "Patrullar mediante el controlador de compañeros.",
      "en": "Patrol using the companion controller.",
      "semantic": false,
      "aliases": [
        "start_patrol"
      ],
      "photo": "combat",
      "example": [
        "Patrulla los alrededores.",
        "Patrol the area."
      ],
      "detail_es": "Pide un modo de patrulla compatible con el estado del personaje; el motor resuelve el movimiento real.",
      "summary_en": "Patrol using companion controller."
    },
    {
      "id": "attack",
      "group": "movement",
      "es": "Atacar al objetivo hostil válido del juego.",
      "en": "Attack the current valid game-side hostile target.",
      "semantic": false,
      "aliases": [
        "attack_current_enemy"
      ],
      "photo": "combat",
      "example": [
        "Ataca al enemigo que tienes delante.",
        "Attack the enemy in front of you."
      ],
      "detail_es": "Se utiliza contra un objetivo hostil que el juego identifica y permite atacar. Una frase por sí sola no acredita una baja.",
      "summary_en": "Attack verified hostile target."
    },
    {
      "id": "crouch",
      "group": "movement",
      "es": "Agacharse.",
      "en": "Crouch now.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Agáchate.",
        "Crouch."
      ],
      "detail_es": "Solicita el modo agachado a través de la interfaz de compañero disponible.",
      "summary_en": "Crouch using available native controller."
    },
    {
      "id": "prone",
      "group": "movement",
      "es": "Tumbarse.",
      "en": "Go prone now.",
      "semantic": false,
      "aliases": [
        "lie_prone"
      ],
      "photo": "combat",
      "example": [
        "Túmbate.",
        "Lie prone."
      ],
      "detail_es": "Solicita la postura tumbada si el controlador del juego permite ejecutarla.",
      "summary_en": "Lie prone using available native controller."
    },
    {
      "id": "stand",
      "group": "movement",
      "es": "Levantarse.",
      "en": "Stand up now.",
      "semantic": false,
      "aliases": [
        "stand_up"
      ],
      "photo": "combat",
      "example": [
        "Ponte de pie.",
        "Stand up."
      ],
      "detail_es": "Solicita volver a la postura de pie; el estado nativo determina su ejecución.",
      "summary_en": "Stand upright."
    },
    {
      "id": "loot_corpses",
      "group": "movement",
      "es": "Comenzar a saquear cadáveres.",
      "en": "Start looting corpses.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Revisa los cadáveres.",
        "Search the bodies."
      ],
      "detail_es": "Activa el comportamiento de saqueo compatible; los objetos disponibles proceden del mundo real del juego.",
      "summary_en": "Loot available corpses using companion controller."
    },
    {
      "id": "stop_looting",
      "group": "movement",
      "es": "Detener el saqueo.",
      "en": "Stop looting corpses.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Deja de saquear.",
        "Stop looting."
      ],
      "detail_es": "Finaliza el modo de saqueo, sin devolver automáticamente los objetos ya obtenidos.",
      "summary_en": "Stop corpse looting; retain companion control."
    },
    {
      "id": "move_direction",
      "group": "movement",
      "es": "Desplazarse en una dirección relativa al jugador.",
      "en": "Move in a player-relative direction by a bounded distance.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "example": [
        "Muévete a mi izquierda.",
        "Move to my left."
      ],
      "detail_es": "El desplazamiento usa una dirección relativa al jugador y el controlador nativo. No es un marcador de teletransporte.",
      "summary_en": "Move specified distance in player-relative direction."
    },
    {
      "id": "return_items",
      "group": "movement",
      "es": "Devolver los objetos gestionados o asignados del jugador.",
      "en": "Return the player's managed/assigned items.",
      "semantic": false,
      "aliases": [
        "return_player_items"
      ],
      "photo": "combat",
      "example": [
        "Devuélveme lo que te presté.",
        "Return what I lent you."
      ],
      "detail_es": "Solo puede devolver bienes del jugador que el NPC tenga realmente gestionados o asignados según la ruta correspondiente.",
      "summary_en": "Return items managed for player."
    },
    {
      "id": "escort_player",
      "group": "services",
      "es": "Acompañar temporalmente al jugador o aceptar que este escolte al NPC a un asentamiento verificado; ambos deben llegar.",
      "en": "Voluntarily accompany the player without joining their squad. OPTIONALLY set location only if THIS NPC genuinely agrees that the PLAYER will escort the NPC to that particular verified settlement. TALKER requires actual movement and BOTH reaching the native destination before confirming arrival. Never infer arrival from proximity alone or from a promise. Without location this remains ordinary temporary accompaniment. This is not automatic obedience; negotiate terms when needed.",
      "semantic": false,
      "aliases": [
        "accompany_player_temporarily"
      ],
      "photo": "squad",
      "example": [
        "¿Me acompañas un rato?",
        "Will you escort me for a while?"
      ],
      "detail_es": "Se acuerda una escolta temporal o recíproca. Las condiciones del servicio, destino y llegada se verifican; no convierte al NPC permanentemente en compañero.",
      "summary_en": "Accompany player temporarily under agreed terms; no membership."
    },
    {
      "id": "pause_escort",
      "group": "services",
      "es": "Pausar la escolta voluntaria vigente.",
      "en": "Pause the current voluntary escort at this position without ending the agreement. Use this when the player asks you to wait/stay here temporarily and you agree; the escort duration is frozen while paused.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "detail_es": "Requiere una escolta vigente y la mantiene como contrato pausado, no como nuevo servicio.",
      "summary_en": "Pause escort without ending agreement."
    },
    {
      "id": "resume_escort",
      "group": "services",
      "es": "Reanudar esa misma escolta.",
      "en": "Resume the same paused voluntary escort and continue accompanying the player. This does not create a new escort or reset its duration.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "detail_es": "Recupera el servicio previamente pausado y sus condiciones verificadas.",
      "summary_en": "Resume same paused escort; no new agreement."
    },
    {
      "id": "end_escort",
      "group": "services",
      "es": "Finalizar la escolta y recuperar la rutina anterior.",
      "en": "Stop the current voluntary temporary escort and return to your own previous life/job. Use this only if you, the independent NPC, genuinely decide you no longer want to keep accompanying the player; it is not a timeout command and the game must restore your previous X-Ray logic.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "detail_es": "Cierra la escolta identificada y devuelve al NPC a su rutina cuando corresponde. No inventa una llegada ni un cobro.",
      "summary_en": "End escort; return to prior routine."
    },
    {
      "id": "lead_player",
      "group": "services",
      "es": "Guiar al jugador a un lugar conocido.",
      "en": "In regular single-player dialogue, lead_player_to_location selects either an exact known place or a verified PDA pin. A free favour or exact agreed contract is required. Commander approval is required when the subordinate lacks authority. Take temporary physical lead toward a specific real destination already justified by the current situation or agreement. Supply location; never invent or randomly choose a route. A whole region/map (especially the region you are already standing in) is NOT a destination: ask which specific camp, landmark or place within it first. Choose service_price=free explicitly for a favour, or match the exact verified paid compensation contract. For a paid immediate guide use a lead_player compensation contract, NOT schedule_service unless a real future appointment was explicitly agreed. Never claim the NPC has started walking until the execution is confirmed.",
      "semantic": false,
      "aliases": [
        "lead_player_to_location"
      ],
      "photo": "squad",
      "example": [
        "¿Puedes llevarme a un asentamiento que conozcas?",
        "Can you take me to a settlement you know?"
      ],
      "detail_es": "La herramienta de diálogo lead_player_to_location unifica lugares conocidos y marcadores PDA verificados. El guía acepta el favor gratuito o contrato remunerado exacto; los desplazamientos que exceden la autoridad de un subordinado requieren aprobación de su comandante.",
      "summary_en": "Guide to known place/verified offered PDA pin; never a person."
    },
    {
      "id": "guide_to_target",
      "group": "services",
      "es": "Guiar al jugador hasta un NPC verificado.",
      "en": "The dialogue alias lead_player_to_npc follows a verified person, not a geographical destination. Guide the player physically toward one verified X-Ray target_id supplied in context. Call only after the character has actually agreed; an unexplained request from someone with no authority normally merits a question or negotiation first. Choose service_price=free explicitly for a favour, or match the exact verified paid compensation contract.",
      "semantic": false,
      "aliases": [
        "lead_player_to_npc"
      ],
      "photo": "squad",
      "detail_es": "La decisión de diálogo lead_player_to_npc sigue a una persona concreta, incluido el comandante de la escuadra. No equivale a guiar a un lugar. Se comprueba el objetivo, el acuerdo y, cuando proceda, la autorización.",
      "summary_en": "Lead player to verified NPC (including commander), tracking position; never a place."
    },
    {
      "id": "guide_to_pda_pin",
      "group": "services",
      "es": "Ejecutar la guía a un marcador PDA verificado.",
      "en": "Internal executor and compatibility ID. In normal single-player dialogue choose lead_player_to_location with the verified pin_id instead of a separate geographical tool. Guide the player to the currently referenced/selected PDA pin supplied by X-Ray. Call only when the verified spatial context says a pin is available and after the NPC has voluntarily agreed. Choose service_price=free explicitly for a favour, or match the exact verified paid compensation contract.",
      "semantic": false,
      "aliases": [
        "lead_player_to_pda_pin"
      ],
      "photo": "squad",
      "example": [
        "Llévame hasta el marcador que te acabo de enseñar.",
        "Guide me to the marker I just showed you."
      ],
      "detail_es": "Es un identificador interno de ejecución y compatibilidad: en diálogo normal de un jugador se selecciona lead_player_to_location con un pin_id verificado, no una tercera herramienta geográfica separada.",
      "summary_en": "Physically lead player to a verified PDA map marker under agreed terms."
    },
    {
      "id": "pause_guide",
      "group": "services",
      "es": "Pausar una ruta de guía activa.",
      "en": "Pause an already-active guide route at the current position. Use this when the player asks the active guide to stop/wait for a moment and you agree. This pauses the existing route; it does not cancel the guide agreement.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "example": [
        "Para un momento.",
        "Stop for a moment."
      ],
      "detail_es": "Pausa la ruta activa y conserva el acuerdo identificado; no cancela ni cobra un nuevo servicio.",
      "summary_en": "Pause guide without cancelling destination or agreement."
    },
    {
      "id": "resume_guide",
      "group": "services",
      "es": "Continuar esa misma ruta.",
      "en": "Resume the same already-active guide route after a deliberate pause. Use this when the player asks to continue and you agree; do not create a new destination.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "example": [
        "Continuemos el viaje.",
        "Let us continue the journey."
      ],
      "detail_es": "Continúa la ruta de guía que estaba pausada, sin inventar una nueva ubicación.",
      "summary_en": "Resume same paused guide and existing agreement."
    },
    {
      "id": "end_guide",
      "group": "services",
      "es": "Cerrar el contrato de guía.",
      "en": "Close an active guide contract and return to the NPC's previous routine. At arrival, call this when the player says they need nothing else, says goodbye/thanks, or explicitly dismisses the guide.",
      "semantic": false,
      "aliases": [],
      "photo": "squad",
      "detail_es": "Finaliza el contrato de guía existente según sus condiciones. La finalización no equivale por sí sola a una llegada acreditada.",
      "summary_en": "End guide agreement; resume prior routine."
    },
    {
      "id": "schedule_service",
      "group": "appointments",
      "es": "Registrar una cita futura en el tiempo del juego.",
      "en": "Commit a future service appointment using X-Ray world time. Use only after this NPC genuinely agrees to the exact service, destination and time. day_offset=0 means the current in-game day, 1 means tomorrow, etc.; hour/minute are 24-hour in-game clock values. The tool records the appointment only and MUST NOT start the service early. An ordinary immediate guide is lead_player, NOT schedule_service. For paid appointments, request_compensation MUST carry these exact structured appointment arguments before asking for money.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "example": [
        "¿Puedes llevarme mañana por 2000 rublos?",
        "Can you guide me tomorrow for 2000 roubles?"
      ],
      "detail_es": "Concierta un servicio futuro, con hora del juego y condiciones explícitas. No basta con prometer llegar y no ejecuta de inmediato el servicio.",
      "summary_en": "Book exact future appointment; do not start early."
    },
    {
      "id": "plan_scheduled_arrival",
      "group": "appointments",
      "es": "Planificar la salida hacia una cita ya registrada.",
      "en": "Privately plan when this exact NPC should depart for one already-persisted future appointment. Use only in a TALKER scheduled-service planning turn. Copy schedule_id exactly and choose depart_minutes_before_due inside the objective bounds X-Ray published. Use the NPC's actual personality/experience for sensible margin, but never invent future incidents or a new appointment.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "Planifica la salida para una cita ya registrada; la decisión es parte de la planificación del servicio, no prueba de llegada.",
      "summary_en": "Plan departure for verified appointment within time bounds."
    },
    {
      "id": "start_scheduled_service",
      "group": "appointments",
      "es": "Iniciar un servicio concertado cuando vence y el jugador confirma.",
      "en": "Start the exact already-persisted scheduled service only after X-Ray says its appointment is due and the player has just confirmed they are ready. Do not reconstruct the destination or invent a different service; TALKER executes the stored contract.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "El contrato debe estar vigente, haberse alcanzado su momento y contar con la confirmación requerida. No abre un servicio no acordado.",
      "summary_en": "Start exact appointment only when due and player ready."
    },
    {
      "id": "cancel_scheduled_service",
      "group": "appointments",
      "es": "Cancelar una cita pendiente.",
      "en": "Cancel this NPC's still-pending scheduled service appointment only when the NPC/player genuinely cancels or replaces it. This does not fabricate a refund or erase an unrelated compensation transfer.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "Cancela una cita identificada todavía pendiente; las condiciones de resolución dependen del contrato existente.",
      "summary_en": "Cancel pending appointment; no payment or refund implied."
    },
    {
      "id": "request_compensation",
      "group": "appointments",
      "es": "Proponer condiciones de pago de un servicio físico; no implica que se haya aceptado o pagado.",
      "en": "Record a real payment condition for a physical service, including a new counteroffer proposed by THIS NPC before agreement. Choose amount/item from personality, relationship and verified past dealings; never assume a standard fee or manufacture a previous breach. If refusing service outright, just explain briefly and do NOT request payment or movement. If proposing terms, state the EXACT demanded amount/item in speech and supply the SAME values in this tool. TALKER/X-Ray alone records the condition and verifies payment; the tool does not mean the NPC has been paid or started moving. Do not re-charge a verified paid agreement or demand a new fee for an already-active guide.",
      "semantic": false,
      "aliases": [
        "request_service_compensation"
      ],
      "photo": "dialogue",
      "example": [
        "¿Cuánto cobrarías por llevarme allí?",
        "How much would you charge to guide me there?"
      ],
      "detail_es": "Propone términos exactos de dinero, objeto o favor según la acción condicionada. La propuesta no acredita aceptación ni pago.",
      "summary_en": "Propose service terms; no payment or execution implied."
    },
    {
      "id": "cancel_compensation",
      "group": "appointments",
      "es": "Retirar una compensación pendiente.",
      "en": "Withdraw the NPC's currently pending compensation demand. Use this only when the NPC genuinely decides to waive or replace that old demand; it never means the player paid it. If you now accept the physical action, call that action too.",
      "semantic": false,
      "aliases": [],
      "photo": "dialogue",
      "detail_es": "Retira una compensación aún pendiente, sin efectuar automáticamente una transferencia.",
      "summary_en": "Withdraw payment demand; no payment implied."
    },
    {
      "id": "decline_service",
      "group": "appointments",
      "es": "Rechazar explícitamente una guía o escolta; no cobrar ni iniciar el servicio. Un contrato pagado exige resolución o devolución.",
      "en": "Record THIS NPC's refusal with conditioned_action=lead_player/guide_to_target/guide_to_pda_pin/escort_player and reason=personal/trust/risk/unavailable/financial/other. Call only when genuinely refusing, not just asking for more money or negotiating; those use request_compensation. The NPC must explain the refusal naturally in speech. This is a personal decision, NOT evidence that the player lied, cheated or abandoned anyone. Mention such past conduct only if verified in current memory. TALKER will not start movement, charge money or invent a contract; an already paid or partially paid service cannot be refused without actual refund/resolution.",
      "semantic": false,
      "aliases": [
        "decline_service_request"
      ],
      "photo": "dialogue",
      "detail_es": "El NPC puede negarse a guiar o escoltar sin iniciar el servicio. Si ya hay un contrato pagado, exige resolverlo o devolver lo correspondiente.",
      "summary_en": "Refuse requested service, not negotiate."
    },
    {
      "id": "accept_group_task",
      "group": "tasks",
      "es": "Aceptar una tarea viable para la escuadra.",
      "en": "Commit your NPC-led squad to exactly one X-Ray-published TASK_CANDIDATE. Copy candidate_id exactly from GROUP_TASK_CANDIDATES or TASKBOARD_RECOMMENDATIONS; never invent or reconstruct it. During an autonomous background planner turn, also copy decision_generation and decision_revision exactly from the current structured context. TALKER revalidates exact planner ownership, membership, current commander, expiry, world facts, risk, reservation and native A-Life route before execution. For a PAID NPC task only, optionally accept specific member requests from GROUP_TASK_MEMBER_ECONOMY_PROPOSALS by copying accepted_member_offers as an array of exact offer IDs. Without this array no member receives a newly promised share. The agreed portions come out of the NPC leader's verified share, never a player's share or minted cash.",
      "semantic": false,
      "aliases": [
        "accept_task_for_squad"
      ],
      "photo": "pda",
      "detail_es": "El comandante verifica el candidato nativo y la autoridad. En la escuadra del jugador no necesita una votación; los planes autónomos mantienen comprobaciones de generación y revisión.",
      "summary_en": "Commander: initiate viable tasks via exact candidate_id; player squad needs no vote."
    },
    {
      "id": "abandon_group_task",
      "group": "tasks",
      "es": "Abandonar la tarea activa de esa escuadra.",
      "en": "Abandon the squad's currently active TALKER task only if you, the current X-Ray squad commander, genuinely decide to stop it. This changes group task state; it is not a player-PDA quest action.",
      "semantic": false,
      "aliases": [
        "abandon_squad_task"
      ],
      "photo": "pda",
      "detail_es": "Opera sobre la tarea vigente de una escuadra autorizada, no sobre una misión inventada por el modelo.",
      "summary_en": "Commander abandons current squad task."
    },
    {
      "id": "resolve_group_accountability",
      "group": "tasks",
      "es": "Resolver una revisión vigente de ausencia de una expedición: conceder margen, advertir, dar ultimátum, expulsar o aceptar la salida formal.",
      "en": "Review verified player absence from expedition.",
      "semantic": false,
      "aliases": [
        "resolve_player_expedition_absence",
        "resolve_player_squad_absence"
      ],
      "photo": "pda",
      "detail_es": "Aplica una decisión de responsabilidad a una revisión de ausencia existente: margen, advertencia, ultimátum, expulsión o salida formal según el estado.",
      "summary_en": "Review verified player absence from expedition."
    },
    {
      "id": "mark_faction_base",
      "group": "pda",
      "es": "Marcar una base de facción verificada.",
      "en": "Add a verified faction-base direction/location marker to the player's PDA.",
      "semantic": false,
      "aliases": [
        "mark_faction_location_on_pda"
      ],
      "photo": "pda",
      "example": [
        "¿Dónde está vuestra base? Márcala en mi PDA.",
        "Where is your base? Mark it on my PDA."
      ],
      "detail_es": "La facción y la ubicación deben estar acreditadas en el contexto del NPC. Solo se marca una base que el sistema conoce realmente.",
      "summary_en": "Mark verified faction base on player PDA."
    },
    {
      "id": "mark_known_location",
      "group": "pda",
      "es": "Marcar una ubicación conocida y verificada.",
      "en": "Mark one exact smart terrain that this NPC legitimately knows. Copy location_id from <KNOWN_SMART_TERRAINS_XRAY>; never invent coordinates, ids, or knowledge. TALKER/X-Ray validates the live smart-terrain catalog and the NPC's deterministic geographic knowledge before creating the PDA pin.",
      "semantic": false,
      "aliases": [
        "mark_known_location_on_pda"
      ],
      "photo": "pda",
      "example": [
        "Marca ese lugar en el mapa.",
        "Mark that location on the map."
      ],
      "detail_es": "La ubicación debe estar entre los datos geográficos verificables. El marcador no revela una coordenada inventada por el LLM.",
      "summary_en": "Mark exact known location on player PDA."
    },
    {
      "id": "remember_shown_pda_entry",
      "group": "pda",
      "es": "Guardar la entrada exacta que muestra el jugador.",
      "en": "Permanently save/copy the exact PDA entry the player is physically showing this NPC in the current turn. Use only when the player actually asks this character to keep/remember/copy it and the character agrees. The tool copies the verified UI card; never invent coordinates or infer a different entry.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "example": [
        "Mira esta entrada de mi PDA.",
        "Look at this entry on my PDA."
      ],
      "detail_es": "El jugador enseña una entrada real y el NPC puede conservar su contenido autorizado. No puede recordar una entrada distinta por simple mención.",
      "summary_en": "Remember exact PDA entry currently shown."
    },
    {
      "id": "check_pda_messages",
      "group": "pda",
      "es": "Consultar los mensajes de su PDA.",
      "en": "Check this NPC's PDA when the player asks and the NPC agrees. Defer during combat or alert; walking, patrolling and resting are eligible. The game schedules the native gesture and reads real pending messages if present. Never claim a read completed before confirmation.",
      "semantic": false,
      "aliases": [
        "check_own_pda_messages"
      ],
      "photo": "pda",
      "example": [
        "¿Puedes revisar tus mensajes?",
        "Can you check your messages?"
      ],
      "detail_es": "Puede consultar su PDA cuando no está en combate ni alerta. La lectura y las animaciones dependen del contexto y de las restricciones de la ruta.",
      "summary_en": "Check PDA; defer during alert or combat."
    },
    {
      "id": "reference_purchased_intel",
      "group": "pda",
      "es": "Consultar un informe comprado previamente al mismo testigo, sin modificarlo.",
      "en": "When the player asks THIS NPC a follow-up about an exact PDA information report they previously sold, reference its offer_id from VERIFIED PLAYER PURCHASES FROM THIS EXACT NPC. This is a read-only reference: never repurchase, invent further details, change source confidence, or claim the report is world truth. TALKER validates the actor's purchase and this witness's identity. The NPC may state uncertainty or decline to speculate.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "detail_es": "Recupera un informe previamente comprado al mismo testigo. Es una consulta de referencia, no una nueva compra ni una edición del informe.",
      "summary_en": "Reference exact previously sold report; no new charge."
    },
    {
      "id": "travel_to_shared_location",
      "group": "pda",
      "es": "Viajar individualmente a una ubicación compartida por PDA.",
      "en": "Travel alone to one exact location previously shared with THIS NPC through the PDA and wait there. Copy card_id from the verified PDA-shared context. Sending a location is not an order: call this only when the NPC genuinely agrees/has reason or authority to comply. TALKER validates the stored coordinates and mechanical route.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "detail_es": "El personaje viaja hacia una ubicación previamente compartida y verificable; el motor resuelve la navegación.",
      "summary_en": "Travel alone to exact shared PDA location; wait."
    },
    {
      "id": "travel_group_to_shared_location",
      "group": "pda",
      "es": "Trasladar una escuadra autorizada a una ubicación compartida.",
      "en": "Move the current mechanically verified group/squad to one exact PDA location known by this speaker and wait there. Use only when the addressed companion/commander genuinely accepts a group movement request and has objective command authority. Copy card_id exactly from the verified PDA-shared context; TALKER resolves and validates the actual group roster.",
      "semantic": false,
      "aliases": [
        "lead_squad_to_shared_pda_location"
      ],
      "photo": "pda",
      "detail_es": "Se requiere una escuadra con autoridad y destino compartido válido. La orden no constituye prueba de que todos hayan llegado.",
      "summary_en": "Lead verified group to exact shared PDA location; wait."
    },
    {
      "id": "publish_network_memory",
      "group": "pda",
      "es": "Publicar en la red PDA un recuerdo privado verificable del propio testigo, sujeto a candidato y autorización.",
      "en": "Publish one exact verified private memory to its authorized PDA audience during a TALKER network-sharing deliberation. Copy publication_id and memory_id exactly from the current structured context. TALKER revalidates that this exact witness owns the memory and that the publication candidate is due. Choose voice_style as YOUR NPC's preferred writing register. Write post_text as a short first-person PDA post using ONLY the supplied verified facts; never invent names, locations, claims or private information; call no tool if this NPC would keep the information private.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "detail_es": "Solo publica un recuerdo que el propio testigo puede ofrecer y que está autorizado. El informe conserva su procedencia y no convierte un rumor en verdad absoluta.",
      "summary_en": "Publish verified owned memory to authorized audience using exact IDs."
    },
    {
      "id": "offer_network_information",
      "group": "pda",
      "es": "Ofrecer un informe propio verificado en respuesta a una solicitud de información pública o privada, gratis o hasta 5000 rublos.",
      "en": "Respond to one exact public or private PDA information request using one exact report_id from this NPC's verified private witness memory. Use only during a TALKER network-information deliberation for the recipient already selected by TALKER. Choose price_rubles=0 to share freely or a modest price up to 5000 if this NPC genuinely wants compensation. Do not invent, move, embellish or falsify the underlying report; TALKER revalidates ownership of the exact report before exposing anything to the player.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "example": [
        "¿Qué sabes de ese stalker?",
        "What do you know about that stalker?"
      ],
      "detail_es": "Una respuesta a solicitud pública o privada debe referirse a un informe propio autorizado. Puede ofrecerse gratis o hasta 5000 rublos; ofrecer no es cobrar ni entregar.",
      "summary_en": "Offer exact verified witness report, free or priced."
    },
    {
      "id": "warn_target_of_inquiry",
      "group": "pda",
      "es": "Intentar avisar al sujeto de una consulta verificada mediante un contacto autorizado; no garantiza entrega.",
      "en": "During an exact network-info deliberation, this NPC may decide to attempt warning the specific stalker that the verified inquiry concerns. Copy request_id exactly from the current structured context. TALKER validates the witness, target and private/public audience; the intent remains pending until a real authorized contact chain becomes usable. Being in the same faction or having a friendship never guarantees delivery, and a warning attempt neither makes the target instantly hostile nor publishes private content.",
      "semantic": false,
      "aliases": [],
      "photo": "pda",
      "detail_es": "El aviso requiere una consulta y un contacto PDA autorizado. Se intenta entregar de forma diferida, sin garantizar recepción ni lectura.",
      "summary_en": "Warn exact inquiry target through authorized contact chain."
    },
    {
      "id": "play_guitar",
      "group": "personal",
      "es": "Tocar la guitarra en condiciones nativas compatibles.",
      "en": "Accept a guitar request only if this NPC genuinely chooses to perform. IMPORTANT: native camp guitar is a game capability, NOT an inventory item; never search the NPC inventory for a guitar and never refuse because no guitar item is listed. TALKER/X-Ray will validate the real camp/safety conditions. The game starts the native guitar performance after the spoken reply, so phrase the reply prospectively and do not claim it is already playing.",
      "semantic": false,
      "aliases": [],
      "photo": "camp",
      "example": [
        "¿Puedes tocar algo con la guitarra?",
        "Can you play something on the guitar?"
      ],
      "detail_es": "Requiere que el estado y la animación nativos sean compatibles. El instrumento y la situación deben permitir la acción; una frase no sustituye la animación.",
      "summary_en": "Play guitar while resting at compatible spot."
    },
    {
      "id": "drink_vodka",
      "group": "personal",
      "es": "Beber una bebida alcohólica propia.",
      "en": "Historical ID: drink any compatible owned alcoholic consumable, including beer and modded drinks verified by native item properties. One confirmed use; no new gift is needed. Physically consume one use of an alcoholic drink this NPC actually owns. Use only when this character genuinely decides to drink now; a player suggestion is not automatic obedience. Supply action=drink_vodka and the normal speech/delivery fields only; no item ID, target, quantity or service_price. Do not invent an item id or claim intoxication from prose. TALKER/X-Ray chooses and revalidates one exact owned alcoholic drink, runs the NPC's compatible native vodka-drinking state (including the active Anthology animpoint family when applicable), consumes exactly one native use only after the drink animation is stably verified, and records alcohol load only after X-Ray confirms the one-use decrement (or final-use disappearance). If there is no owned alcoholic drink, combat starts, the state cannot run, or consumption cannot be confirmed, the action fails closed.",
      "semantic": false,
      "aliases": [],
      "photo": "camp",
      "example": [
        "¿Te apetece beber el vodka que tienes?",
        "Want to drink the vodka you have?"
      ],
      "detail_es": "El identificador histórico admite cualquier bebida alcohólica compatible que el NPC posea, no solo vodka. Consume un uso confirmado por el juego; no exige recibir otra botella ni confunde consumo con regalo. La animación depende del estado y del objeto.",
      "summary_en": "Drink owned alcohol now; never accept_player_gift to drink."
    },
    {
      "id": "harvest_mutant_corpse",
      "group": "personal",
      "es": "Despiezar un cadáver de mutante visible y verificado.",
      "en": "Field-dress one exact visible mutant corpse published in CORPSE_SCENE_XRAY. Copy target_id exactly; never infer an ID from a species/name. This is an NPC capability, not proof of a physical knife item: TALKER/X-Ray revalidate the corpse, liveness, perception, native field-dressing capability and current safety before execution. Use share_mode=half only when this NPC has actually agreed to split the newly harvested parts with the player; an odd item stays with the harvester.",
      "semantic": false,
      "aliases": [],
      "photo": "mutant",
      "example": [
        "¿Puedes despiezar ese mutante?",
        "Can you harvest that mutant?"
      ],
      "detail_es": "El cadáver debe ser visible, verificable y elegible para el despiece. La acción usa la ruta de ejecución del juego, no crea botín por narración.",
      "summary_en": "Harvest verified mutant corpse; share only as agreed."
    },
    {
      "id": "set_personal_purchase_goal",
      "group": "personal",
      "es": "Registrar la intención de ahorrar o buscar un objeto del catálogo nativo, sin comprarlo todavía.",
      "en": "Persist THIS NPC's own aspiration to save for or seek a specific native inventory item. Supply its exact engine section (not a free-form name) and mode=save or seek. TALKER checks that the section exists and has real item catalog fields, then stores an intention ONLY. The catalog base cost is not a seller quote; do not claim the seller has stock or that a purchase happened. Use when the NPC genuinely chooses a material goal, not on every conversational turn.",
      "semantic": false,
      "aliases": [],
      "photo": "camp",
      "example": [
        "¿Qué equipo estás intentando conseguir?",
        "What gear are you trying to get?"
      ],
      "detail_es": "Registra una meta de ahorro o búsqueda para una entrada del catálogo nativo. No crea el objeto ni lo compra de inmediato.",
      "summary_en": "Set personal saving or seeking goal for exact item."
    },
    {
      "id": "clear_personal_purchase_goal",
      "group": "personal",
      "es": "Retirar el objetivo personal de ahorro o búsqueda de un objeto, sin transferirlo.",
      "en": "Withdraw this NPC's own existing shopping/saving aspiration. This does not sell, destroy or transfer an actual item.",
      "semantic": false,
      "aliases": [],
      "photo": "camp",
      "detail_es": "Cancela el objetivo de adquisición identificado; no afecta inventarios por sí mismo.",
      "summary_en": "Cancel purchase goal without transferring items."
    },
    {
      "id": "sell_personal_goal_item",
      "group": "personal",
      "es": "Aceptar una oportunidad de venta a un NPC cercano que busca un objeto, previa comprobación de inventario, dinero y precio.",
      "en": "Only as the NPC SELLER: optionally accept one nearby buyer's previously recorded SEEK goal from the verified local sale opportunities list. Copy exact buyer_id. TALKER checks real seller inventory, buyer's native money, proximity and catalog price before transferring actual cash and item. This is not a virtual trader shop. Failed/uncertain transactions are fenced and cannot be automatically repeated.",
      "semantic": false,
      "aliases": [],
      "photo": "camp",
      "detail_es": "Aprovecha una oportunidad de venta a un NPC cercano que busca ese objeto. Inventario, precio y dinero deben coincidir antes de efectuar la operación.",
      "summary_en": "Sell owned item to verified nearby buyer seeking it."
    },
    {
      "id": "initiate_hostility",
      "group": "conflict",
      "es": "Volverse hostil hacia una persona verificada.",
      "en": "Deliberately make this independent NPC become genuinely hostile to one exact currently verified person. Call only when the character has actually crossed the line from anger, refusal, warning or threat into a real decision to treat that target as an enemy now. The target does not need to attack first: a credible immediate threat, severe provocation or repeated escalation can be enough when this character would genuinely choose violence. Copy target_id exactly from CURRENT_HOSTILITY_TARGETS. If helping the player against a VERIFIED RECENT ATTACKER OF PLAYER, own line of sight is not required; TALKER revalidates the attack evidence. Never substitute a nearby bystander. Otherwise normal nearby/perceivable checks apply. Never call merely to sound intimidating, for hypothetical violence, or because one hostile word appeared; this is the LLM character's semantic decision from the full conflict context.",
      "semantic": false,
      "aliases": [
        "become_hostile_to_target"
      ],
      "photo": "combat",
      "detail_es": "Puede reaccionar a una amenaza real o ayudar al jugador contra un atacante reciente acreditado, aunque no lo vea personalmente. No selecciona transeúntes ni garantiza que la IA nativa dispare.",
      "summary_en": "Become hostile toward verified target."
    },
    {
      "id": "threaten_player",
      "group": "conflict",
      "es": "Iniciar una amenaza no monetaria sin activar combate letal.",
      "en": "Begin a real non-lethal squad threat against the player now. The squad uses its verified threat/aim state while TALKER keeps lethal combat planners suppressed. Use when this character genuinely escalates beyond words but is still warning/intimidating rather than trying to kill or rob. A threat is NON-MONETARY: do not demand rubles, payment, a payoff or compensation only in prose while using threaten_player. If this character decides to demand money, use rob_player in that same turn instead and give an exact amount. No keyword can trigger this; it is your semantic decision.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "detail_es": "Inicia el estado de amenaza no monetaria sin activar combate letal automáticamente. El estado se controla por separado del diálogo.",
      "summary_en": "Threaten without demanding money or starting lethal combat."
    },
    {
      "id": "rob_player",
      "group": "conflict",
      "es": "Iniciar un atraco y exigir una cantidad exacta de rublos.",
      "en": "Begin a real non-lethal squad robbery and demand an exact amount of rubles from the player. TALKER validates the live conflict/wallet and keeps the squad in the native threat/aim state without lethal combat. Use only when this character genuinely chooses to mug/extort the player now. amount is the exact demand, not an invented transfer that already happened. The spoken reply that introduces the robbery must state that same concrete ruble amount; never say only 'pay me' or otherwise demand money without a number.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "detail_es": "Registra una demanda de rublos concreta en el estado de atraco del juego. No realiza por sí sola el cobro.",
      "summary_en": "Demand exact rubles through real robbery."
    },
    {
      "id": "strike_player_once",
      "group": "conflict",
      "es": "Ejecutar un único golpe nativo al jugador.",
      "en": "Deliver exactly one native close-range melee reprimand to the player; a verified independent NPC may initiate a brief nonlethal threat for the strike if none is active. Use only when this character genuinely decides that one physical strike is warranted now. TALKER revalidates the live conflict, weapon animation support and executor, may let this NPC approach to melee range, then hands off to the native xrs_facer one-hit action. The native hit is not guaranteed non-lethal and may kill the player; do not call this if the character intends a harmless fake. Set conflict_after='continue' if the threat/robbery should remain active after the confirmed hit, or conflict_after='end' if this strike is the final reprimand and the squad should release the player immediately after the hit. TALKER executes that semantic choice only after confirming the native impact.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "detail_es": "Puede iniciar una amenaza breve para ejecutar una reprimenda física si el controlador y la animación son compatibles. El golpe se confirma por el impacto real y puede causar daño letal. No requiere necesariamente Mugging Squads.",
      "summary_en": "Strike once using native melee; choose whether the threat continues."
    },
    {
      "id": "collect_mugging_payment",
      "group": "conflict",
      "es": "Resolver el pago exacto de un atraco vigente.",
      "en": "Resolve the already-active exact TALKER mugging demand after the player actually agrees to pay. TALKER revalidates the active demand and live wallet. If the player can cover it, TALKER transfers the exact demand and releases the robbery; if not, TALKER applies the robbery's verified insufficient-funds consequence from objective wallet/conflict state. Never infer or invent a different amount here.",
      "semantic": false,
      "aliases": [
        "collect_active_robbery_demand"
      ],
      "photo": "combat",
      "detail_es": "Requiere una demanda activa y una cantidad exacta acreditada; resuelve el pago, no genera una segunda demanda.",
      "summary_en": "Resolve existing robbery demand when player agrees to pay."
    },
    {
      "id": "force_collect_debt",
      "group": "conflict",
      "es": "Ejecutar una confiscación nativa de un activo bajo una asignación de cobrador verificada; no equivale a pagar al acreedor.",
      "en": "Only for THIS NPC's current VERIFIED collector_assignment: after a genuine refusal/escalation, confiscate exactly ONE asset with native X-Ray APIs. Copy collector_assignment.contract_id; use asset_kind=cash and amount for rubles, or asset_kind=item without an item ID (the game privately picks an eligible owned item). Requires a visible actor within 2.5 meters, outside protected zones. Does not take quest/PDA objects. Can take more cash than the debt outstanding; the excess is separately logged as robbery. Theft is NOT creditor repayment. Mugging Squads is optional.",
      "semantic": false,
      "aliases": [
        "seize_asset_for_debt_collection"
      ],
      "photo": "combat",
      "detail_es": "La confiscación exige asignación de cobrador y activo verificable. No se contabiliza como pago al acreedor sin el recibo correspondiente.",
      "summary_en": "Confiscate eligible asset under verified debt collection assignment."
    },
    {
      "id": "end_nonlethal_conflict",
      "group": "conflict",
      "es": "Finalizar la amenaza o atraco sin cobrar ni iniciar combate letal.",
      "en": "Release the active TALKER threat/robbery without taking payment or starting lethal combat. Use when this character genuinely decides to let the player go, back down, or accept a non-monetary resolution.",
      "semantic": false,
      "aliases": [],
      "photo": "combat",
      "detail_es": "Cierra un estado vigente de amenaza o atraco sin efectuar cobro o escalar automáticamente a combate.",
      "summary_en": "End threat or robbery without payment or lethal combat."
    },
    {
      "id": "open_native_trade",
      "group": "trade",
      "es": "Ofrecer abrir Trade nativo de xrRazom en el cliente del invitado; no transfiere bienes.",
      "en": "Offer to open the REAL native Trade interface on this remote co-op player's own client. Use only if this NPC agrees to trade and the native trading capability is offered. The player must still select and confirm all item and cash transfers using xrRazom's Trade UI. This tool does NOT transfer property, commit a price or count as a completed sale.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "¿Podemos comerciar?",
        "Can we trade?"
      ],
      "detail_es": "En la ruta de invitado xrRazom, solicita abrir la sesión de comercio nativa en su cliente. Abrirla no cambia dinero ni posesiones.",
      "summary_en": "Open remote player native Trade interface."
    },
    {
      "id": "cancel_trade_cash_offer",
      "group": "trade",
      "es": "Retirar la autorización de efectivo adicional.",
      "en": "Withdraw the NPC's currently authorized extra-ruble native Trade offer.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "detail_es": "Retira dinero adicional autorizado para la sesión actual, no reembolsa transferencias ya ejecutadas.",
      "summary_en": "Withdraw authorized extra cash for current Trade selection."
    },
    {
      "id": "cancel_trade_item_price",
      "group": "trade",
      "es": "Cancelar ese precio negociado.",
      "en": "Withdraw the NPC's still-pending negotiated price for one exact item instance.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "Restaura la condición de precio de la instancia negociada dentro de la sesión nativa.",
      "summary_en": "Remove exact item price override in Trade."
    },
    {
      "id": "cancel_trade_selection_price",
      "group": "trade",
      "es": "Cancelar los precios negociados de esa selección.",
      "en": "Cancel the negotiated override for every exact item_id in the specified staged selection.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "detail_es": "Cancela los precios acordados de una selección de instancias y vuelve a las condiciones nativas correspondientes.",
      "summary_en": "Remove total price override for current selection."
    },
    {
      "id": "forgive_trade_debt",
      "group": "trade",
      "es": "Perdonar el saldo completo de una deuda verificada como acreedor, con revisión exacta.",
      "en": "As the true creditor, deliberately FORGIVE the full outstanding balance of one verified debt. Copy debt_id and expected_revision from VERIFIED_CREDITOR_DEBTS. Forgiveness is an exceptional irreversible NPC decision, justified by the character's interests or verified relationship. Never confuse overdue status, rescheduling or a promise to pay with forgiveness.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "¿Podemos dar la deuda por saldada?",
        "Can we call the debt settled?"
      ],
      "detail_es": "El acreedor verificado puede condonar el saldo íntegro de una deuda activa con revisión exacta. No es un pago de dinero.",
      "summary_en": "Creditor forgives entire outstanding verified debt."
    },
    {
      "id": "gift_npc_trade_item",
      "group": "trade",
      "es": "Ofrecer un objeto propio del NPC a precio cero en Trade; la entrega solo se confirma al finalizar la operación.",
      "en": "As THIS NPC, voluntarily offer ONE exact NPC-owned tradable item to the player for 0 rubles in the open native Trade UI. Copy item_id only from NPC_STOCK/NATIVE_TRADE_FACTS; TALKER forces direction=npc_sells_to_player and price=0. Use rarely when this NPC independently judges a genuine gift justified by verified experiences, needs, character or generosity. Know the native reference price and the loss to your own inventory; fame/claims are not proof of favors. This only sets the exact checkout price; the player must stage and confirm in the real Trade UI. Do not say the player already received the item before X-Ray confirms transfer.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "El NPC ofrece una instancia propia a precio cero. La entrega solo queda acreditada al finalizar Trade y verificar los cambios reales.",
      "summary_en": "Offer exact owned item free in native Trade."
    },
    {
      "id": "gift_trade_item",
      "group": "trade",
      "es": "Aceptar un objeto del jugador gratis en el comercio nativo.",
      "en": "Accept the PLAYER giving you one exact player-owned item for free in the currently open native Trade UI. Copy item_id exactly from PLAYER_STOCK/NATIVE_TRADE_FACTS. TALKER forces direction=player_sells_to_npc and price=0; never use this for NPC-owned stock.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "El NPC acepta el objeto del jugador a precio cero dentro de la sesión Trade. La oferta no transfiere el objeto hasta cerrar la operación.",
      "summary_en": "Accept exact player item free in native Trade."
    },
    {
      "id": "offer_trade_cash_loan",
      "group": "trade",
      "es": "Proponer un préstamo de dinero; la deuda solo nace tras la transferencia de saldo comprobada en Trade.",
      "en": "As THIS NPC, voluntarily offer an exact loan of rubles to the player. Choose amount and due_days (0 means without fixed maturity) based on true available NPC funds, trust and character. This does not disburse money or create debt yet. The player must explicitly press native Sell in an entirely cash-only checkout without either party staging items or another payment. TALKER verifies real wallet transfer BEFORE opening a debt. Never declare a completed loan at proposal time.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "¿Puedes prestarme 1000 rublos?",
        "Can you lend me 1000 roubles?"
      ],
      "detail_es": "Propone importe y condiciones de un préstamo. La deuda se crea después de comprobar el movimiento real de dinero.",
      "summary_en": "Propose exact funded cash loan and repayment terms."
    },
    {
      "id": "offer_trade_debt_repayment",
      "group": "trade",
      "es": "Proponer el pago parcial o total de una deuda existente; solo se registra tras verificar la transferencia.",
      "en": "As this exact creditor NPC, accept a precise PARTIAL or FULL cash repayment of an existing verified debt. Copy debt_id verbatim from VERIFIED_CREDITOR_DEBTS and set amount in rubles <= outstanding. This is merely a proposal, NOT a payment or debt reduction. The player must enter the EXACT amount in their cash contribution field and press native Buy with both item baskets EMPTY. TALKER records repayment only after X-Ray verifies the actual wallet transfer. Never confuse this amount with a service fee, gift, item purchase or mugging payment.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "Quiero devolverte parte de lo que te debo.",
        "I want to repay part of what I owe you."
      ],
      "detail_es": "Identifica una deuda existente y propone un abono exacto. El saldo pendiente cambia tras verificar la transferencia.",
      "summary_en": "Propose exact verified debt repayment; transfer not confirmed."
    },
    {
      "id": "offer_trade_item_credit",
      "group": "trade",
      "es": "Ofrecer un objeto a crédito con importe y vencimiento; la deuda nace tras la entrega física verificada.",
      "en": "As THIS NPC, offer ONE exact NPC_STOCK object to the player on deferred payment. Copy its exact item_id from native Trade; choose an explicit principal in rubles and a due_days term (0 = no scheduled maturity). This is NOT a gift, and it is NOT already delivered. Your choice of credit terms depends on actual trust, needs, past verified repayment and personality. A player must explicitly confirm the single-item 0-ruble checkout in Barter; only a verified physical item transfer opens a debt in TALKER's persistent ledger. Never claim delivery or debt exists merely because you called this action.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "example": [
        "¿Puedo llevármelo y pagártelo mañana?",
        "Can I take it and pay you tomorrow?"
      ],
      "detail_es": "Acuerda el importe y vencimiento de un objeto entregado a crédito. La deuda solo nace si la entrega física es acreditada.",
      "summary_en": "Offer verified owned item on credit; specify repayment terms."
    },
    {
      "id": "propose_trade_item_price",
      "group": "trade",
      "es": "Proponer o revisar el precio de una instancia concreta.",
      "en": "Make or revise THIS NPC's own concrete counteroffer for one exact item in native Trade. The structured price becomes the active X-Ray checkout price immediately, exactly as the NPC says it; player acceptance is not required to activate the NPC's own offer.",
      "semantic": true,
      "aliases": [],
      "photo": "inventory",
      "example": [
        "¿Me lo dejas por 1500 rublos?",
        "Would you take 1500 roubles for it?"
      ],
      "detail_es": "El LLM propone o revisa el precio de una instancia real. Es una decisión semántica que TALKER traduce a una modificación validada de Trade.",
      "summary_en": "Counteroffer exact item price in Trade."
    },
    {
      "id": "propose_trade_selection_price",
      "group": "trade",
      "es": "Proponer el precio total de una selección exacta.",
      "en": "Make or revise THIS NPC's concrete TOTAL counteroffer for an exact staged selection. Copy every item_id from the relevant <STAGED_SELECTION> side; price is the TOTAL for the whole exact group. TALKER distributes that total deterministically over those exact ids and applies it immediately.",
      "semantic": true,
      "aliases": [],
      "photo": "trader",
      "example": [
        "¿Cuánto por todo el lote?",
        "How much for the entire lot?"
      ],
      "detail_es": "Negocia el total de una selección exacta, en vez de inventar precios de objetos no seleccionados. Es una decisión semántica previa a la modificación real.",
      "summary_en": "Counteroffer total price for verified Trade selection."
    },
    {
      "id": "revise_trade_debt_due",
      "group": "trade",
      "es": "Cambiar el plazo de una deuda activa como acreedor verificado, sin mover dinero.",
      "en": "As this exact verified creditor, voluntarily set a new due_days term (0 means no fixed maturity) for one active debt. Copy debt_id and expected_revision from VERIFIED_CREDITOR_DEBTS. This modifies only the due date after an exact persisted revision check; no rubles move.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "example": [
        "¿Puedes darme más tiempo para pagar?",
        "Can you give me more time to repay?"
      ],
      "detail_es": "Cambia el plazo de una deuda activa con identidad y revisión exactas del acreedor. No mueve dinero.",
      "summary_en": "Creditor changes exact debt due date; no cash transfer."
    },
    {
      "id": "set_trade_cash_offer",
      "group": "trade",
      "es": "Autorizar dinero adicional del NPC para la selección de venta actual.",
      "en": "Authorize extra NPC rubles for the exact player-selling item selection currently staged in native Trade. Use only after both sides explicitly agree to that extra cash; changing the staged items invalidates it.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "detail_es": "Autoriza efectivo extra del NPC para la selección de venta que está activa, sujeto a saldo y estado de sesión.",
      "summary_en": "Authorize agreed extra cash for current player-selling Trade selection."
    },
    {
      "id": "set_trade_item_price",
      "group": "trade",
      "es": "Fijar el precio acordado de un objeto concreto.",
      "en": "Commit an exact negotiated price for one exact item instance in the currently open native Trade UI, normally when THIS NPC accepts the player's exact proposal. The item_id and ownership direction must come from authoritative native trade state.",
      "semantic": false,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "Aplica el precio acordado a la instancia exacta de Trade cuando se valida. No acredita todavía el pago.",
      "summary_en": "Accept exact negotiated item price and ownership direction."
    },
    {
      "id": "set_trade_selection_price",
      "group": "trade",
      "es": "Fijar el precio total acordado de la selección.",
      "en": "Accept/fix the player's exact TOTAL proposal for an exact staged selection. Copy every item_id from the relevant staged side; agreed_price is the TOTAL for the group.",
      "semantic": false,
      "aliases": [],
      "photo": "trader",
      "detail_es": "Aplica los precios de toda la selección como transacción nativa coherente; no supone que la compraventa ya se haya completado.",
      "summary_en": "Accept exact total price for verified Trade selection."
    },
    {
      "id": "withdraw_trade_item_offer",
      "group": "trade",
      "es": "Retirar la contraoferta del NPC sobre un objeto.",
      "en": "Withdraw THIS NPC's active counteroffer for one exact native-Trade item and restore its native session price.",
      "semantic": true,
      "aliases": [],
      "photo": "inventory",
      "detail_es": "Retira una contraoferta semántica sobre una instancia concreta y recupera su condición de precio nativa.",
      "summary_en": "Withdraw exact item counteroffer; restore native price."
    },
    {
      "id": "invite_player_to_faction_channel",
      "group": "pda",
      "photo": "pda",
      "es": "Conceder acceso a un canal de facción.",
      "detail_es": "Solo un líder de facción cuya autoridad ha sido verificada puede aprobar la incorporación al canal; el acceso se valida antes de concederse. No convierte al jugador en miembro de la facción.",
      "aliases": [],
      "semantic": false,
      "summary_en": "Grant faction channel access only with verified authority.",
      "en": "Accept or voluntarily grant channel access; only native verified faction leaders can authorize it."
    },
    {
      "id": "lower_alert",
      "group": "conflict",
      "photo": "combat",
      "es": "Reevaluar una alerta residual o terminar una amenaza.",
      "detail_es": "Puede liberar una amenaza no letal verificada o reevaluar un peligro residual concreto. No borra amenazas reales ni fuerza la calma durante combate; requiere un contexto elegible.",
      "aliases": [],
      "semantic": false,
      "summary_en": "Reevaluate an exact residual danger or release a verified nonlethal threat.",
      "en": "Voluntarily reevaluate the exact verified residual danger, or release a verified non-monetary standoff. No action parameters. Do not ignore active threats or claim calm is already confirmed."
    },
    {
      "id": "private_activity_reply",
      "group": "pda",
      "photo": "pda",
      "es": "Responder a un acuerdo privado verificado.",
      "detail_es": "Interpreta el DM actual para aceptar, rechazar, modificar o cancelar un acuerdo de actividad compatible: expediciones, reuniones, ayuda material, escoltas o cooperación en tareas. El acuerdo y la decisión deben estar verificados; una pregunta o una propuesta no son aceptación ni demuestran llegada o pago.",
      "aliases": [],
      "semantic": false,
      "summary_en": "Commit verified private activity decision; proposals are not consent.",
      "en": "Interpret the current private player message semantically; use only the verified activity and applicable decision. No action for interest, questions, ambiguity or conditions. Never claim payment, delivery or arrival."
    },
    {
      "id": "shoot_at_target",
      "group": "conflict",
      "photo": "combat",
      "es": "Solicitar fuego contra un objetivo hostil visible y verificado.",
      "detail_es": "El NPC solicita fuego nativo contra el objetivo hostil actual identificado por el juego. No crea enemigos arbitrarios ni garantiza que se produzca un disparo o daño.",
      "aliases": [],
      "semantic": false,
      "summary_en": "Request native fire at the exact visible current hostile target.",
      "en": "Request native fire at the exact visible, currently selected hostile target. Copy the supplied verified target_id (0 is the player). No substitution, damage guarantee or new hostility. Use only if you decide to fire now."
    }
  ],
  "photos": {
    "dialogue": [
      "https://media.moddb.com/images/members/5/4538/4537323/profile/mod_nimble.png",
      "https://www.moddb.com/mods/stalker-anomaly/addons/drunks-black-market-deal-gamma",
      "Diálogo con Nimble",
      "Nimble dialogue"
    ],
    "trader": [
      "https://media.moddb.com/images/downloads/1/238/237703/9a9cb1a5b84a473e81bc5a6bd145db8e.jpg",
      "https://www.moddb.com/mods/stalker-anomaly/addons/sidorovich-voice-trade",
      "Sidorovich en su puesto comercial",
      "Sidorovich at his trading post"
    ],
    "squad": [
      "https://media.moddb.com/images/downloads/1/234/233746/AnomalyDX9_2020-01-07_22-53-23-4.jpg",
      "https://www.moddb.com/mods/stalker-anomaly/addons/151dltx-bigger-squadsmore-companions",
      "Stalkers reunidos en una zona industrial",
      "Stalkers gathered in an industrial area"
    ],
    "camp": [
      "https://media.moddb.com/images/downloads/1/193/192367/med_1471629229_00013.jpg",
      "https://www.moddb.com/mods/stalker-anomaly/addons/s-t-a-l-k-e-r-ja-soldat-1",
      "Stalkers y guitarra junto a una hoguera",
      "Stalkers and guitar around a campfire"
    ],
    "combat": [
      "https://media.moddb.com/images/members/5/4766/4765270/profile/1.2.png",
      "https://www.moddb.com/mods/stalker-anomaly/addons/respawn-mutant-collection-part-c-10",
      "Encuentro de combate con mutantes",
      "Combat encounter with mutants"
    ],
    "mutant": [
      "https://media.moddb.com/images/downloads/1/269/268331/ac_preview.jpg",
      "https://www.moddb.com/mods/stalker-anomaly/addons/anomalous-creation",
      "Mutante abatido y detector",
      "Fallen mutant and detector"
    ],
    "pda": [
      "assets/action-pda-reference.png",
      "",
      "PDA: referencia visual",
      "PDA: visual reference"
    ],
    "inventory": [
      "https://media.moddb.com/images/members/5/4664/4663073/profile/ss_sota_05-14-23_00-48-09_l01_e.png",
      "https://www.moddb.com/mods/stalker-anomaly/addons/ui-rework-gamma-style-by-sota",
      "Interfaz de inventario",
      "Inventory interface"
    ]
  }
};
