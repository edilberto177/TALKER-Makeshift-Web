# T.A.L.K.E.R. Makeshift — Installation / Instalación

## English

### Before installing

You will need at least $5 to purchase API credits later in the setup process. This should cover approximately 30 hours of gameplay, depending on the LLM you choose and your usage. TALKER Makeshift itself is completely free.

You need 64-bit Windows and the game installed in MO2.

### 1. Download Makeshift

Visit the official GitHub Releases page, download the latest Makeshift ZIP from the Assets section, and extract it. It contains two ZIP files: one for MO2 and one for the Bridge, plus MO2 name metadata (`.zip.meta`). Keep the metadata beside the MO2 ZIP.

[Download on GitHub](https://github.com/edilberto177/TALKER-Makeshift/releases)

### 2. Install the mod in MO2

Install `TALKER_Makeshift_v1.0_MO2.zip` using MO2’s Install a new mod from an archive option. Keep `TALKER_Makeshift_v1.0_MO2.zip.meta` beside the archive; MO2 should suggest the name **T.A.L.K.E.R. Makeshift**. If the metadata is missing, enter that name manually. Enable Makeshift. **Disable all other versions and forks of TALKER. Makeshift must be the only active TALKER mod.**

### 3. Extract the Bridge

Extract `TALKER_Makeshift_v1.0_Bridge.zip` into its own folder outside the game and MO2, for example `D:\TALKER\Bridge`.

### 4. Check Python 3.12

Open Command Prompt (CMD) and run the command below. If it displays Python 3.12.x, continue. Otherwise, download the Windows installer (64-bit) below, install Python and enable the Python launcher. Reopen CMD and check again.

```cmd
py -3.12 --version
```

[Download Python 3.12 (64-bit)](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe)

### 5. Prepare TALKER

In the extracted Bridge folder, run `PREPARE_TALKER.cmd`. Wait until it reports Setup complete. The required MiniLM model and recommended Local Whisper are prepared automatically. TALKER selects a compatible GPU or falls back to CPU; no API key or manual hardware choice is required. Existing cloud STT selections are preserved. The first download can take several minutes; no administrator privileges or Hugging Face account are required for normal installation.

### 6. Install the LLM proxy

Download and extract or install Mirrowel’s LLM API Key Proxy. **Do not open, start or configure the proxy yourself.** TALKER Launcher starts and manages it automatically; enter your API key and configure your LLM only through TALKER Studio.

[Download Mirrowel’s proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases)

[Proxy download and extraction reference (skip manual configuration)](https://github.com/Mirrowel/LLM-API-Key-Proxy#readme)

### 7. Open Launcher

Run `ABRIR_TALKER_LAUNCHER.cmd` inside the Bridge folder. In Launcher settings, use Browse to choose the MO2 mod folder containing `gamedata` and `bin`, and the proxy folder containing `proxy_app.exe` or `src/proxy_app/main.py`. Save the paths.

### 8. Configure Studio

Click **Start TALKER**, then **Open Studio** when the Bridge is online. Follow Studio’s eight setup steps. Do not start or configure Mirrowel yourself.

Before testing, open **Models & LLM**. Choose your gateway (such as OpenRouter or Vercel), select your AI model (DeepSeek V4.1 Flash is recommended), save your API key in Studio and make sure you have credits. Set up NPC voices and your microphone (Local Whisper is recommended; it is prepared automatically). NPC memory uses the main model by default.

**Choose an endpoint (highly recommended):** expand Endpoints and Mirrowel route and open the official model link. Under Providers, click **Latency** to sort from lowest to highest. Among endpoints at or below **0.7 seconds (700 ms)**, choose the lowest **input-token price**. Return to Studio, select it and click **Save and Restart Mirrowel**. If none qualify, use automatic routing. Save your settings before running the AI and voice tests. Keep TALKER running while testing.

After the first successful startup, you can also open Studio with TALKER stopped. Close the game and stop TALKER before updating.

### 9. Launch the game

Launch the game through MO2. Open the TALKER MCM to choose the features you want to use.

### Every time you play

Open TALKER Launcher, click **Start TALKER**, and launch the game as usual.

### FAQ

**Can I use another TALKER version alongside Makeshift?**

No. Disable all other TALKER versions and forks in MO2. T.A.L.K.E.R. Makeshift must be the only active TALKER mod.

**What if MO2 rejects the mod archive?**

Extract both gamedata and bin into a new mod folder in MO2’s mods directory. Both folders must be directly inside that mod folder. Enable it in MO2.

**Where do I install the Bridge?**

Extract it into its own folder outside the game and MO2. It contains Launcher and Studio and is not an MO2 mod.

**Which folders should I select in Launcher?**

Select the installed Makeshift mod folder containing gamedata and bin, and the folder where you installed Mirrowel’s proxy.

**Where do I enter API keys?**

Follow the setup guide in TALKER Studio. It will show you how to configure your API key and choose your LLM.

**Is the mod free?**

Yes. Makeshift itself is free. Budget at least $5 for API credits, which should cover approximately 30 hours of gameplay depending on your LLM and usage.

**Do I need internet access?**

Yes, for initial dependency downloads and online AI services.

**Do I need to keep TALKER running while playing?**

Yes. Keep TALKER running while you play. Use Studio when you need to change your settings.

**What if Launcher or Studio does not start?**

Check that Python 3.12 x64 is installed, PREPARE_TALKER.cmd completed, and both installation paths are correct.

**What if NPCs do not respond?**

Check that Makeshift is enabled, the Bridge is running and your LLM is configured in Studio.

**What if my microphone or voices do not work?**

Check your microphone, push-to-talk key and voice settings in Studio and the MCM.

**Can I update without losing my memories?**

Back up your saves and associated external SQLite databases before updating.

**Is Makeshift compatible with every setup?**

Compatibility with every game setup or mod combination is not guaranteed. Makeshift is currently a public beta.

**How do I report a bug?**

Create a diagnostic ZIP using Studio or Bridge, review it for private information, and attach it to a GitHub issue with steps to reproduce the problem.

## Español

### Antes de instalar

Necesitarás al menos 5 dólares para comprar crédito API más adelante durante la instalación. Deberían cubrir unas 30 horas de juego, dependiendo del LLM que elijas y de tu uso. TALKER Makeshift es completamente gratuito.

Necesitas Windows de 64 bits y el juego instalado en MO2.

### 1. Descarga Makeshift

Entra en la página oficial de Releases de GitHub, descarga el ZIP de la versión más reciente de Makeshift desde la sección Assets y descomprímelo. Contiene dos archivos ZIP: uno para MO2 y otro para el Bridge, más los metadatos de nombre de MO2 (`.zip.meta`). Mantén los metadatos junto al ZIP de MO2.

[Descargar en GitHub](https://github.com/edilberto177/TALKER-Makeshift/releases)

### 2. Instala el mod en MO2

Instala `TALKER_Makeshift_v1.0_MO2.zip` con la opción de instalar un mod desde un archivo de MO2. Mantén `TALKER_Makeshift_v1.0_MO2.zip.meta` junto al ZIP; MO2 debería proponer el nombre **T.A.L.K.E.R. Makeshift**. Si faltan los metadatos, introduce ese nombre manualmente. Activa Makeshift. **Desactiva todas las demás versiones y forks de TALKER. Makeshift debe ser el único TALKER activo.**

### 3. Extrae el Bridge

Extrae `TALKER_Makeshift_v1.0_Bridge.zip` en una carpeta independiente, fuera del juego y de MO2, por ejemplo `D:\TALKER\Bridge`.

### 4. Comprueba Python 3.12

Abre el símbolo del sistema (CMD) y ejecuta el comando de abajo. Si aparece Python 3.12.x, continúa. Si no, descarga el instalador de Windows de 64 bits, instala Python y activa el lanzador de Python. Vuelve a abrir CMD y compruébalo.

```cmd
py -3.12 --version
```

[Descargar Python 3.12 (64 bits)](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe)

### 5. Prepara TALKER

En la carpeta extraída del Bridge, ejecuta `PREPARE_TALKER.cmd`. Espera hasta que aparezca Setup complete. Aquí se preparan automáticamente MiniLM y Whisper local (recomendado). TALKER selecciona una GPU compatible o recurre a CPU; no necesita clave API ni elección manual de hardware. Se conserva cualquier STT en la nube ya configurado. La primera descarga puede tardar varios minutos; normalmente no requiere permisos de administrador ni cuenta de Hugging Face.

### 6. Instala el proxy LLM

Descarga y extrae o instala LLM API Key Proxy de Mirrowel. **No lo abras, inicies ni configures manualmente.** TALKER Launcher lo inicia y gestiona automáticamente; introduce la clave API y configura el LLM únicamente desde TALKER Studio.

[Descargar el proxy de Mirrowel](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases)

[Referencia de descarga y extracción (omite la configuración manual)](https://github.com/Mirrowel/LLM-API-Key-Proxy#readme)

### 7. Abre Launcher

Ejecuta `ABRIR_TALKER_LAUNCHER.cmd` en la carpeta Bridge. En los ajustes de Launcher, usa Examinar para seleccionar la carpeta del mod de MO2 que contiene `gamedata` y `bin`, y la carpeta del proxy que contiene `proxy_app.exe` o `src/proxy_app/main.py`. Guarda las rutas.

### 8. Configura Studio

Pulsa primero **Start TALKER** en Launcher. Espera a que el Bridge esté conectado; después pulsa **Open Studio** y sigue su guía para comprar crédito API, configurar tu clave API y LLM principal. DeepSeek V4.1 Flash es el modelo conversacional recomendado. La consolidación de memoria reutiliza el principal por defecto; Gemini Flash-Lite o un modelo propio son opcionales. Selecciona Whisper local (recomendado) o Groq para el micrófono. Whisper se prepara y verifica automáticamente; reintenta si falla. Después del primer arranque correcto del Bridge, Studio también se puede abrir con TALKER detenido. Realiza las pruebas en directo con TALKER iniciado. Launcher inicia el proxy en el puerto 8000; el Bridge utiliza el 8001. Al actualizar desde betas anteriores, detén ambos servicios antes de actualizar. Launcher adapta los endpoints predeterminados antiguos sin modificar tu .env privado. Los modelos opcionales de voz pueden seguir preparándose cuando el Bridge ya está disponible.


**Elegir un endpoint (muy recomendado):** en Studio, abre Modelos y LLM, despliega Endpoints y ruta de Mirrowel y abre el enlace oficial del modelo. En la web del proveedor, en Providers, pulsa **Latency** para ordenar de menor a mayor. Entre los endpoints seleccionables de **0,7 segundos (700 ms)** o menos, elige el de menor **precio de tokens de entrada**. Vuelve a Studio, selecciona ese endpoint y pulsa Guardar y reiniciar Mirrowel; Studio lo gestiona automáticamente. Si ninguno cumple, deja la ruta automática o compara de nuevo más tarde.

### 9. Inicia el juego

Inicia el juego desde MO2. Abre el MCM de TALKER y selecciona las funciones que quieras utilizar.

### Cada vez que juegues

Abre TALKER Launcher, pulsa **Start TALKER** e inicia el juego como siempre.

### FAQ

**¿Puedo usar otra versión de TALKER junto a Makeshift?**

No. Desactiva todas las demás versiones y forks de TALKER en MO2. Makeshift debe ser el único TALKER activo.

**¿Qué hago si MO2 rechaza el ZIP?**

Extrae gamedata y bin en una carpeta nueva dentro del directorio mods de MO2. Ambos deben estar directamente en su raíz. Activa el mod en MO2.

**¿Dónde instalo el Bridge?**

Extráelo en una carpeta independiente fuera del juego y de MO2. Contiene Launcher y Studio y no es un mod de MO2.

**¿Qué carpetas selecciono en Launcher?**

La carpeta instalada del mod Makeshift, con gamedata y bin, y la carpeta donde instalaste el proxy de Mirrowel.

**¿Dónde introduzco las claves API?**

Sigue la guía de configuración de TALKER Studio. Te mostrará cómo configurar tu clave API y elegir el LLM.

**¿El mod es gratuito?**

Sí. Makeshift es gratuito. Reserva al menos 5 dólares para crédito API, que deberían cubrir unas 30 horas según el LLM y el uso.

**¿Necesito Internet?**

Sí, para las descargas iniciales y los servicios de IA en línea.

**¿Tengo que mantener TALKER abierto mientras juego?**

Sí. Mantén TALKER en funcionamiento mientras juegas. Usa Studio cuando necesites cambiar ajustes.

**¿Qué hago si Launcher o Studio no se inicia?**

Comprueba que Python 3.12 de 64 bits está instalado, PREPARE_TALKER.cmd ha terminado y las rutas son correctas.

**¿Qué hago si los NPC no responden?**

Comprueba que Makeshift está activo, el Bridge funciona y el LLM está configurado en Studio.

**¿Qué hago si el micrófono o las voces no funcionan?**

Comprueba el micrófono, la tecla para hablar y los ajustes de voz en Studio y el MCM.

**¿Puedo actualizar sin perder recuerdos?**

Haz una copia de seguridad de las partidas y las bases SQLite externas asociadas antes de actualizar.

**¿Makeshift es compatible con cualquier instalación?**

No se garantiza la compatibilidad con todas las combinaciones de mods. Makeshift está en beta pública.

**¿Cómo informo de un error?**

Genera un ZIP de diagnóstico desde Studio o Bridge, revisa que no incluya información privada y adjúntalo a una incidencia de GitHub con los pasos para reproducirlo.


## Updating / Actualización

**English:** Stop TALKER and close the game before checking Updates in Launcher. If an intact beta.2 installation cannot update because of modified files, extract the new Bridge ZIP into a separate temporary folder and run `REPAIR_TALKER.cmd` there. Select the original public release ZIP and the existing Bridge and MO2 mod folders. The repair preserves user data, backs up managed changes, and removes only known retired files whose hashes match. Unknown files or mismatched release markers may require a clean manual installation; keep a backup and do not delete user data.

**Español:** Detén TALKER y cierra el juego antes de buscar actualizaciones en Launcher. Si la actualización de beta.2 falla por archivos modificados, extrae el ZIP nuevo del Bridge en una carpeta temporal aparte y ejecuta `REPAIR_TALKER.cmd` desde allí. Selecciona el ZIP público original y las carpetas existentes del Bridge y del mod MO2. La reparación conserva los datos personales, respalda los cambios gestionados y solo retira archivos obsoletos conocidos cuyo hash coincide. Los archivos desconocidos o los marcadores de versiones incompatibles pueden requerir una instalación limpia manual; conserva una copia de seguridad.
