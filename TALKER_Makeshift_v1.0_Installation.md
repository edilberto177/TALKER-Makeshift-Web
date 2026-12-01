# T.A.L.K.E.R. Makeshift — v1.0

## English — Installation guide

### Requirements

- A working S.T.A.L.K.E.R. GAMMA G74 installation, launched through Mod Organizer 2 (MO2).
- Windows x64 and [Python 3.12 x64](https://www.python.org/downloads/release/python-31210/) with the Windows `py` launcher enabled.
- [Mirrowel's LLM API Key Proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases), installed separately, and credentials for the AI providers you intend to use.
- Internet access for the initial dependency/model downloads and online AI services. Allow enough disk space for local models.

### First-time setup

1. Extract the main Makeshift download. It contains two ZIP files: `TALKER_Makeshift_v1.0_MO2.zip` (the game mod) and `TALKER_Makeshift_v1.0_Bridge.zip` (Launcher, Studio and the AI bridge).
2. In MO2, choose **Install a new mod from an archive** and select the MO2 ZIP. Name the mod `TALKERMAKESHIFT` and enable it. The installed mod folder must contain both `gamedata` and `bin` directly at its root. If MO2 rejects the archive layout, extract both folders manually into a new `TALKERMAKESHIFT` folder under MO2's mods directory, then enable it. Do not discard `bin` or set `gamedata` alone as the archive root. Do not run multiple TALKER forks at the same time.
3. Extract the Bridge ZIP into a separate writable folder outside the game and MO2, for example `D:\TALKER\Bridge`. Do not install the Bridge ZIP as a MO2 mod.
4. Install Python 3.12 x64 if needed. Inside the extracted Bridge folder, run `PREPARE_TALKER.cmd`. This creates the local Python environment and installs the dependencies. Wait until it reports successful setup.
5. Install Mirrowel's proxy using its own official instructions and add your API credentials there. For the standalone `proxy_app.exe` distribution, start the proxy through its own interface on `127.0.0.1:8001`. A supported source installation can be started by TALKER Launcher once its dependencies are installed. Keep the proxy private; never publish your keys.
6. Run `ABRIR_TALKER_LAUNCHER.cmd` from the Bridge folder. In the installation folder settings, select the actual MO2 Makeshift mod folder (containing `gamedata` and `bin`) and the Mirrowel installation folder (containing its `.env`). Save the paths and click **Start TALKER**. Follow any first-run local-model setup prompts.
7. Click **Open Studio** in Launcher. Follow the setup instructions in Studio. In the proxy/model settings, refresh the provider catalog, select the desired main LLM using its actual model ID, and configure the memory model and voice/STT provider as needed. Per-task model overrides are optional. If using Piper, install the desired voice pools with `INSTALL_PIPER_VOICE_POOLS.bat`. A listed provider is not necessarily authenticated: test generation to confirm that its credentials work. Online generation may consume quota or incur costs.
8. Launch GAMMA through MO2 as usual, open the TALKER MCM and enable the desired gameplay features. Check that the bridge is connected. Test a conversation, audio, and a save/reload on a separate test save before relying on an existing campaign.

### On subsequent launches

Start the proxy if your proxy distribution requires it, open TALKER Launcher, click **Start TALKER**, then launch GAMMA through MO2. Use Studio when you need to change AI providers or models; use the in-game MCM for gameplay, language, regional voices, and HUD preferences.

### Safety and troubleshooting

- Keep your API keys, `.env`, private credential store, saves and SQLite database private. Back them up before replacing an existing TALKER installation. Do not mix forks.
- Do not expose the bridge or proxy to untrusted networks or forward their ports to the Internet.
- If a provider is missing, verify its credentials in Mirrowel, restart the proxy if its version requires it, and refresh providers in Studio.
- If you encounter a problem, use the diagnostic tools in Studio/Bridge and inspect the resulting ZIP before sharing it.
- This distribution is intended for GAMMA G74. Multiplayer features with xrRazom require the corresponding setup; full guest compatibility has not been confirmed. A clean native Windows/MO2 installation and actual Cerebras requests remain to be verified.

---

## Español — Guía de instalación

### Requisitos

- S.T.A.L.K.E.R. GAMMA G74 funcionando mediante Mod Organizer 2 (MO2).
- Windows x64 y [Python 3.12 x64](https://www.python.org/downloads/release/python-31210/), con el lanzador `py` instalado.
- [Mirrowel's LLM API Key Proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases), instalado por separado, y las credenciales de los proveedores de IA que quieras utilizar.
- Internet para la descarga inicial de dependencias/modelos y para servicios de IA en la nube. Reserva espacio para los modelos locales.

### Primera instalación

1. Extrae el ZIP principal. Contiene `TALKER_Makeshift_v1.0_MO2.zip` (mod del juego) y `TALKER_Makeshift_v1.0_Bridge.zip` (Launcher, Studio y bridge de IA).
2. En MO2, selecciona **Instalar un mod desde un archivo**, elige el ZIP de MO2 y activa el mod con el nombre `TALKERMAKESHIFT`. La carpeta instalada debe contener **gamedata y bin directamente en su raíz**. Si MO2 rechaza la estructura, extrae manualmente ambos directorios en una carpeta nueva `TALKERMAKESHIFT` dentro de `mods` y actívala. No descartes `bin` ni uses únicamente `gamedata` como raíz. No actives otros forks de TALKER simultáneamente.
3. Extrae el ZIP del Bridge en una carpeta independiente con permisos de escritura, fuera del juego y de MO2 (por ejemplo, `D:\TALKER\Bridge`). No lo instales como mod de MO2.
4. Instala Python 3.12 x64 si no lo tienes y ejecuta `PREPARE_TALKER.cmd` dentro de la carpeta Bridge. Espera a que termine de instalar las dependencias y crear el entorno local.
5. Instala Mirrowel siguiendo sus instrucciones oficiales y añade tus credenciales. Si utilizas la edición independiente `proxy_app.exe`, inicia el proxy desde su propia interfaz en `127.0.0.1:8001`. Launcher puede iniciar una instalación compatible de código fuente una vez preparadas sus dependencias. No publiques tus claves.
6. Ejecuta `ABRIR_TALKER_LAUNCHER.cmd`. En las opciones de carpetas de instalación, selecciona la carpeta real del mod de MO2 (con `gamedata` y `bin`) y la carpeta de Mirrowel (con su `.env`). Guarda las rutas y pulsa **Start TALKER**. Sigue las instrucciones de configuración inicial de modelos locales si aparecen.
7. Pulsa **Open Studio** desde Launcher. Sigue las instrucciones de configuración de Studio: actualiza los proveedores, elige el LLM principal con su ID real, y configura el modelo de memoria y los proveedores de voz/STT si es necesario. Los ajustes individuales avanzados son opcionales. Si utilizas Piper, instala las voces mediante `INSTALL_PIPER_VOICE_POOLS.bat`. Comprueba que se generan respuestas reales: aparecer en el catálogo no garantiza que las credenciales funcionen. Las pruebas en la nube pueden consumir cuota o generar costes.
8. Inicia GAMMA desde MO2 como siempre. Abre el MCM de TALKER, verifica la conexión al bridge y activa las funcionalidades que quieras utilizar. Prueba conversación, audio, guardado y carga en una partida de prueba separada.

### Siguientes sesiones

Inicia el proxy si tu instalación lo requiere, abre TALKER Launcher, pulsa **Start TALKER** e inicia GAMMA desde MO2. Studio sirve para cambiar proveedores y modelos; el MCM, para configurar gameplay, idioma, acentos y HUD.

### Seguridad y resolución de problemas

- Mantén privadas tus claves, `.env`, credenciales, partidas y base SQLite. Haz copias de seguridad antes de reemplazar una instalación anterior. No mezcles forks.
- No expongas el bridge o el proxy a redes no confiables ni abras sus puertos a Internet.
- Si falta un proveedor, verifica sus credenciales en Mirrowel, reinicia el proxy si corresponde y actualiza el catálogo desde Studio.
- Si encuentras un error, usa las herramientas de diagnóstico de Studio/Bridge y revisa el ZIP antes de compartirlo.
- Distribución destinada a GAMMA G74. El multijugador con xrRazom requiere su configuración correspondiente; la compatibilidad completa con invitados no está confirmada. La instalación limpia nativa de Windows/MO2 y las peticiones reales a Cerebras siguen pendientes de comprobación.
