# T.A.L.K.E.R. Makeshift — Installation / Instalación

## English

### Before installing

You will need at least $5 to purchase API credits later in the setup process. This should cover approximately 30 hours of gameplay, depending on the LLM you choose and your usage. TALKER Makeshift itself is completely free.

You need 64-bit Windows and the game installed in MO2.

### 1. Download Makeshift

Download the main ZIP and extract it. It contains two ZIP files: one for MO2 and one for the Bridge.

[Download Makeshift](https://github.com/edilberto177/TALKER-Makeshift/releases/download/v1.0.0-beta.1/TALKER_Makeshift_v1.0.zip)

### 2. Install the mod in MO2

Install `TALKER_Makeshift_v1.0_MO2.zip` using MO2’s Install a new mod from an archive option. Enable Makeshift. **Disable all other versions and forks of TALKER. Makeshift must be the only active TALKER mod.**

### 3. Extract the Bridge

Extract `TALKER_Makeshift_v1.0_Bridge.zip` into its own folder outside the game and MO2, for example `D:\TALKER\Bridge`.

### 4. Check Python 3.12

Open Command Prompt (CMD) and run the command below. If it displays Python 3.12.x, continue. Otherwise, download the Windows installer (64-bit) below, install Python and enable the Python launcher. Reopen CMD and check again.

```cmd
py -3.12 --version
```

[Download Python 3.12 (64-bit)](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe)

### 5. Prepare TALKER

In the extracted Bridge folder, run `PREPARE_TALKER.cmd`. Wait until it reports Setup complete.

### 6. Install the LLM proxy

Download and install Mirrowel’s LLM API Key Proxy. You do not need to open or configure it yet. TALKER Studio will guide you through the rest of the setup later.

[Download Mirrowel’s proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases)

[Proxy installation instructions](https://github.com/Mirrowel/LLM-API-Key-Proxy#readme)

### 7. Open Launcher

Run `ABRIR_TALKER_LAUNCHER.cmd` inside the Bridge folder. Select the installed Makeshift mod folder and the proxy installation folder in Launcher settings. Save the paths and click **Start TALKER**.

### 8. Configure Studio

Click **Open Studio** in Launcher and follow its setup guide to purchase API credits, configure your API key and LLM, and set up voice and microphone settings.

### 9. Launch the game

Launch the game through MO2. Open the TALKER MCM to choose the features you want to use.

### Every time you play

Start the proxy if required by your installation, open Launcher, click **Start TALKER**, then launch the game through MO2.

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

Yes. Keep the Bridge and proxy running during the game. Use Studio when you need to change your settings.

**What if Launcher or Studio does not start?**

Check that Python 3.12 x64 is installed, PREPARE_TALKER.cmd completed, and both installation paths are correct. Start the proxy if necessary.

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

Descarga el ZIP principal y descomprímelo. Contiene dos archivos ZIP: uno para MO2 y otro para el Bridge.

[Descargar Makeshift](https://github.com/edilberto177/TALKER-Makeshift/releases/download/v1.0.0-beta.1/TALKER_Makeshift_v1.0.zip)

### 2. Instala el mod en MO2

Instala `TALKER_Makeshift_v1.0_MO2.zip` con la opción de instalar un mod desde un archivo de MO2. Activa Makeshift. **Desactiva todas las demás versiones y forks de TALKER. Makeshift debe ser el único TALKER activo.**

### 3. Extrae el Bridge

Extrae `TALKER_Makeshift_v1.0_Bridge.zip` en una carpeta independiente, fuera del juego y de MO2, por ejemplo `D:\TALKER\Bridge`.

### 4. Comprueba Python 3.12

Abre el símbolo del sistema (CMD) y ejecuta el comando de abajo. Si aparece Python 3.12.x, continúa. Si no, descarga el instalador de Windows de 64 bits, instala Python y activa el lanzador de Python. Vuelve a abrir CMD y compruébalo.

```cmd
py -3.12 --version
```

[Descargar Python 3.12 (64 bits)](https://www.python.org/ftp/python/3.12.10/python-3.12.10-amd64.exe)

### 5. Prepara TALKER

En la carpeta extraída del Bridge, ejecuta `PREPARE_TALKER.cmd`. Espera hasta que aparezca Setup complete.

### 6. Instala el proxy LLM

Descarga e instala LLM API Key Proxy de Mirrowel. No hace falta abrirlo ni configurarlo todavía. TALKER Studio te guiará más adelante durante el resto de la configuración.

[Descargar el proxy de Mirrowel](https://github.com/Mirrowel/LLM-API-Key-Proxy/releases)

[Instrucciones del proxy](https://github.com/Mirrowel/LLM-API-Key-Proxy#readme)

### 7. Abre Launcher

Ejecuta `ABRIR_TALKER_LAUNCHER.cmd` en la carpeta Bridge. Selecciona la carpeta del mod Makeshift instalado y la carpeta de instalación del proxy en los ajustes de Launcher. Guarda las rutas y pulsa **Start TALKER**.

### 8. Configura Studio

Pulsa **Open Studio** en Launcher y sigue su guía para comprar crédito API, configurar tu clave API y LLM, y ajustar la voz y el micrófono.

### 9. Inicia el juego

Inicia el juego desde MO2. Abre el MCM de TALKER y selecciona las funciones que quieras utilizar.

### Cada vez que juegues

Inicia el proxy si tu instalación lo requiere, abre Launcher, pulsa **Start TALKER** y después inicia el juego desde MO2.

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

Sí. Mantén el Bridge y el proxy funcionando. Usa Studio cuando necesites cambiar ajustes.

**¿Qué hago si Launcher o Studio no se inicia?**

Comprueba que Python 3.12 de 64 bits está instalado, PREPARE_TALKER.cmd ha terminado y las rutas son correctas. Inicia el proxy si es necesario.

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
