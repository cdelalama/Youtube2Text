# Media2Text curated project status

Observed: 2026-12-04 (first section); the sections below keep their own dates. This is the sole source admitted to the dedicated technical
Dossier. It contains no media content, personal titles, raw conversations or
credentials. Engineering documentation remains English; the operator reader is
curated in Spanish. It is a project status, not a complete operational archive.

## Tiempos obligatorios y gpt-transcribe: código revisado y publicado, sin instalar (2026-12-04)

Esta sección está escrita en español porque es la que lee el operador. Describe
código revisado por un agente independiente y publicado en el repositorio. No
está instalado en el NAS.

Qué hay instalado hoy: lo mismo que antes. El NAS sigue con Media2Text 0.43.6,
transcribiendo con Deepgram (modelo nova-3). Hoy no se ha instalado nada, no se
ha enviado ningún audio a ningún servicio y no se ha tocado ninguna clave,
cuenta, límite de gasto ni el interruptor del cambio automático. La sección
del 13 de noviembre, más abajo, sigue describiendo lo instalado.

Qué pidió Carlos el 4 de diciembre: actualizar primero LLM-DocKit; después
adaptar el adaptador al nuevo modelo de OpenAI, gpt-transcribe, saber cómo de
bueno es comparado con whisper-1, poder rotar, y que los agentes estudiasen la
mejor opción. Al saber que el modelo nuevo no devuelve tiempos dijo: "¿Cómo es
posible que no tenga tiempos? ¿Cómo es posible que vayan para atrás? Eso para
nosotros es fundamental. Necesitamos los tiempos." Eso es la decisión D-030:
toda transcripción entregada tiene que llevar tiempos.

Qué se ha comprobado en la documentación de OpenAI (leída el 4 de diciembre):
gpt-transcribe devuelve solo el texto y el idioma detectado, sin tiempos. El
modelo anterior, whisper-1, sí devuelve tiempos, pero OpenAI anuncia que lo
apaga el 26 de febrero de 2027, junto con sus otros modelos que daban tiempos.
Es decir: a partir de esa fecha OpenAI no ofrece, según su documentación de
hoy, ningún modelo de transcripción de ficheros con tiempos. Deepgram y
AssemblyAI devuelven tiempos y no están afectados.

Cómo de bueno es gpt-transcribe frente a whisper-1: no se ha medido. OpenAI lo
recomienda y lo cobra más barato (0,0045 frente a 0,006 dólares por minuto),
pero sus páginas no dan ninguna cifra de aciertos, y menos en español. No se
ha transcrito ninguna grabación real con ninguno de los dos. Lo que sí se sabe
es que, sin tiempos, su texto no se puede entregar aquí.

Recomendación, compartida por el agente que lo ha hecho y por el que lo ha
auditado: conservar Deepgram, que es el servicio en uso, y disponer de
AssemblyAI como alternativa; los dos dan tiempos. El cambio automático entre
cuentas sigue desactivado hasta que Carlos lo active. Mantener whisper-1
disponible como tercera opción mientras OpenAI lo sirva, y no enviar trabajo a
gpt-transcribe. La propuesta inicial del día, recomendar
gpt-transcribe por defecto, queda descartada por la decisión de Carlos.

Qué hace el código publicado (versión 0.44.0) cuando se instale:

- Un modelo sin tiempos no se puede elegir y no recibe trabajos, ni
  directamente ni por el cambio automático de clave o cuenta. Se rechaza antes
  de enviar nada a ningún servicio.
- Antes de entregar una transcripción se comprueba que cada frase hablada trae
  su inicio y su fin. Si a un resultado le faltan, no se entrega: el trabajo
  figura como fallido, la respuesta ya pagada queda guardada en una carpeta
  privada de la instalación para revisarla y no se reenvía a ninguna otra
  cuenta, para no pagar dos veces. El audio no se guarda aparte: sigue su
  limpieza normal de 7 días.
- La rotación de claves y cuentas no cambia de reglas; lo nuevo es que solo
  puede acabar en un servicio con tiempos.
- Ajustes mostrará qué modelos de OpenAI conoce la aplicación, cuál da tiempos,
  cuál no y por qué, y la fecha en que OpenAI retira whisper-1.
- La forma de pedir y de leer gpt-transcribe queda escrita y probada con datos
  locales, sin ningún camino que la use. Es una base preparada, no una
  migración.
- LLM-DocKit está actualizado a la versión 4.30.0 en este proyecto.

Cómo se ha comprobado: 299 pruebas automáticas pasan, todas con datos locales;
un agente independiente revisó el código y probó la pantalla de Ajustes en un
navegador, en una copia aislada con credenciales ficticias.

Qué no se ha hecho: no se ha llamado a OpenAI ni a ningún otro servicio, no se
ha medido calidad con grabaciones, no se ha instalado nada, y no existe ningún
sistema que ponga tiempos a un texto que no los trae. Ponérselos con una
herramienta aparte (alineación) es solo una línea de estudio: sería un segundo
modelo, habría que elegirlo y validar sus tiempos, y nada de eso está decidido
ni construido.

Siguiente paso, y de quién: el agente prepara y propone la instalación en el
NAS, que es un paso aparte y necesita el visto bueno de Carlos. Carlos no
tiene que hacer nada hasta entonces. Sabrá que está instalado cuando en
Ajustes vea la lista de modelos de OpenAI con gpt-transcribe marcado como no
disponible.

Decisiones que quedarán para Carlos, sin prisa: si quiere que se mida la
calidad con grabaciones suyas y con qué importe; si merece la pena estudiar la
alineación de tiempos, teniendo ya dos servicios que los dan; y qué hacer con
las cuentas de OpenAI antes del 26 de febrero de 2027.

Lo anterior sigue igual y con su propia prioridad: el interruptor del cambio
automático que puede activar cuando quiera, la entrega formal de las cuentas,
las pruebas M1 a M3 y la grabación larga.

## Current automatic-failover increment (2026-11-13)

(Section of 2026-11-13, kept as written. It describes what is installed.)


Media2Text 0.43.6 is installed on the NAS since November 13, from source
82b5216. It replaces 0.43.5, installed the evening before with the same
feature; the previous release can be restored.

What Carlos can use now: everything he had, plus, in Settings > Cuentas de
transcripcion, the switch for the automatic change of key and account. The
switch is off, so new transcriptions go to the same account as before and
nothing moves by itself. He can turn it on when he wants: the correction that
the independent review asked for before that is installed.

How he turns it on: he opens Settings > Cuentas de transcripcion and selects a
saved account. Right now none is selected: new work uses the existing (legacy)
configuration, which takes no part in automatic changes, so the switch would
change nothing until he selects one. Then he adds his accounts to the list in
the order he wants and turns the switch on. His step is done when he sees the
switch stay on and the list in his order.

What the switch does once it is on (decision D-029, his words of November 12:
"si una cuenta se queda sin saldo, debería intentar con la misma cuenta
conseguir un token nuevo y si no, cambiar de cuenta. Y decídmelo, sobre todo
porque puede cambiar la calidad"): when a provider definitively refuses a
request before accepting the audio, in a shape that provider documents (for
example a rejected key or no credit), Media2Text tries the next key of the same
account and then the next account in his order, which may be another service.
It tells him every time with a notice that is kept until he dismisses it and is
shown on every screen, with a plain sentence when the service changed. Any
other failure fails the job as before. Usage caps are unchanged.

What changed with 0.43.6: the band at the top of every screen spells out the
newest pending notice and says how many more there are, whatever their number;
all of them are listed in Settings, each with its dismiss button. If the
console cannot read the state of the accounts twice in a row, the band says
"Estado sin comprobar" and that what it shows may be out of date; it keeps
retrying and the message goes away when a read works. Before, with a very large
number of pending notices the band could stop updating without saying so.

What already applied with the switch off, since 0.43.5: provider errors are
worded with fixed parts and never show what the provider wrote; a refused key
is marked on the accounts screen until he clears the mark, and is still used;
the console re-reads accounts every 20 seconds; the public status says degraded
while the selected account cannot take work.

How it was checked: a model from a different family (Codex) reviewed the
feature in five passes and accepted its deployment with the switch off, and
reviewed the correction in two more passes, the second with the verdict that it
can be deployed and that the correction no longer stands between him and the
switch. The test suite passes (280 of 280). The deployment's own verification
passed (version, refusal without a key, usage enforcement, scheduler off,
operator login). Afterwards the stored switch was read as off, with no
automatic change recorded and one stored account in place, and the running
service answered the band's read in its new form. The agent did not exercise
the screen in a browser.

What remains and who acts:

- Carlos: select a saved account and turn the switch on when he wants, as
  described above.
- Executing agent, without urgency: three small points the review left written
  down (the "Estado sin comprobar" message can appear one attempt, 20 seconds,
  late in one ordering of failures; a provider activation whose answer is lost
  can be shown as failed although it was saved; a failed read of the account
  state leaves the public status as ok).
- Not built: an immediate message to his phone when a change happens. It needs
  separate work and his choice to receive it.

A first real automatic change can only be seen when a real key is refused. No
paid test was made and none is implied. Since the evening of November 12 the
service also accepts a key that can only read transcripts, which Cortex uses to
import new recordings; no event is sent to Cortex yet. The account-management
section below describes 0.42.2 and stays as the record of that delivery.

## Account-management increment (2026-10-24)

Media2Text 0.42.2 is installed from reviewed source 8c3f0a5. Settings supports
named provider accounts, write-only masked keys, explicit selection, rotation
and local revocation. The actual mobile/desktop flow, five-minute reauthentication
and logout pass. A coherent private copy restores with the matching master across
reopen and rejects a different master in an isolated container without network.
This is same-NAS recovery. The installation-test account remains disabled,
unselected and unprobed; legacy selections and all spending limits are unchanged.

Exact independent Opus review covers source and actual operator clarity.
The usable existing login is preserved. Formal password activity metadata remains
unresolved, and reviewed Dossier publication/readback is still in progress.
Home shared reader HTTP503 and Sentinel standard shared backup refusal retain their separate scope.
The executor owns feasible documentary closure; Carlos can use Settings now.

The long-recording economic block, existing shorter result, adaptive audio/report
proposal and M1-M3 acceptance remain separate. No provider spend, automatic routing
or imported credentials were part of qualification. Previous history is retained.

## Previously delivered product and retained acceptance

Media2Text converts YouTube/video and direct audio into structured and readable
transcripts. The existing Plaud connection can process new recordings under its
current limits. M0 is accepted: Carlos confirmed reading, phrase search and
offline use on computer and Android on October 1. The October 7 integration brought its then-published source from 0.41.2 to
0.41.3. Production 0.42.2 now has actual account/login/recovery proof; formal delivery remains separate.

A post-M0 recording has already been transcribed and delivered as the separate
M1 note package, reusing its result with zero incremental transcription cost.
The existing private reading guide tells Carlos where to obtain that package
and how to open it in Obsidian on both devices. A prepared file is not personal
acceptance and does not update itself when new notes arrive.

The service is available, with retained processing failures and downstream
delivery work still requiring follow-up. Those limitations are not repaired by
adding documentation. The account release includes qualified dependency corrections. Other runtime
security and upstream-tool changes retain their separately reviewed scope.

## Roadmap and next action

- M0, read existing notes on computer and Android: done by operator confirmation.
- M1, read a new recording: in progress. Carlos opens the prepared M1 package in
  Obsidian on the computer and Android, recognizes the recording, finds a phrase
  and reopens it without a connection on both. That confirmation completes M1.
  If a step fails, he names the device and step; the agent owns technical repair.
- M2, reliable daily use: pending. The agent must address failure recovery,
  pause/economic-limit feedback, several natural daily cycles and delivery of
  newly created notes to both devices. A single successful note cannot close it.
- M3, Cortex use: pending with its separate consumer/runtime prerequisites.
- Retained foundations and bilateral connection waves: still owned work with
  their original contracts and gates. Their separate listing starts no execution
  and creates no new dependency between independent lines.
- Dedicated Dossier: delivered under the October 7 authorization. Integration
  guidance, admission and reviewed native/shared content are available. The
  Portal card opens the dedicated reader; all five Spanish sections pass on
  desktop/mobile viewports and a coherent copy restores in isolated same-NAS
  custody. The other eight readers and every historical record are preserved.

## Decisions

- D-018: Media2Text is the visible brand; youtube2text remains the stable technical
  project identity. No repository, runtime or configuration rename is implied.
- D-024: bilateral connection provisioning remains accepted work with separate
  implementation/deployment gates; it is not a prerequisite to reading M1.
- D-026: make existing transcripts useful before paying for more processing.
  M1 reuses an existing result; new paid tests and replay retain their approvals.
- D-027: adopt the shared integration instructions and a dedicated, narrowly
  curated Media2Text Dossier. Plaud history and product acceptance stay separate.

## Changes and remaining limits

The October 7 task follows Carlos's request to resolve the documentation gap
reported by Portal. It adds project-owned continuity rather than treating the
Plaud Dossier as Media2Text's own. It preserves earlier history and priorities.

The delivery adds instructions, a declaration, a narrow allowlist and published
owner admission. Shared publication, current/exact-history readback, Spanish
desktop/mobile inspection and isolated restoration are verified. The existing
Portal image/configuration and all other service/contract bytes are preserved.
Same-NAS restoration does not establish physically independent recovery. Native
Windows/fleet acceptance and personal phone acceptance are not inferred.

M1 device confirmation remains an independent operator acceptance step.
The account runtime 0.42.2 is delivered; reviewed documentary closure remains.
No replay, new provider call, budget increase, scheduler change or Cortex
activation is part of this closeout.

## Account closeout clarification - 2026-10-24

Until an explicit account selection, legacy environment credentials remain active.
Existing access is preserved, with no new routes, automatic scheduling or paid audio.
D-028 records Carlos's accepted Go for encrypted accounts with explicit selection.
The current password works; only its formal event identity remains unresolved.
Carlos was optionally asked for the exact Doppler activity date/time to complete
that record; this is not required to use the application and never requests a secret.
