# Gatherwyn — sito pubblico statico

Landing pubblicabile da sola sul repository GitHub Pages separato, non sul repository Unity privato.

- Nessuna dipendenza esterna, tracciamento, CDN, font remoto, credenziale, screenshot di test o elemento privato.
- Le illustrazioni WebP e il marchio SVG sono materiali originali del progetto; non rappresentano schermate del gioco né materiale ufficiale di D&D, Daggerheart o altri titoli. Le immagini della galleria sono indicate come concept.
- Il sito è pubblico. Launcher, build e repository di distribuzione restano privati, beta su invito.
- release.json è una configurazione pubblica del sito, distinta dal manifest di aggiornamento del launcher. Il link è accettato soltanto per l'eseguibile del launcher pubblicato nella repository beta privata, protetto da autenticazione GitHub; non concede permessi. Qualsiasi configurazione assente o non valida mantiene il download disattivato.
- Il questionario è un collegamento al modulo di candidatura approvato. Le risposte non sono elaborate né memorizzate dal sito; il modulo non è incorporato.

Avvio locale: servire questa directory con un server HTTP locale; l'accesso diretto file:// mantiene correttamente il download disattivato se il browser blocca fetch. La pagina non richiede un backend.
