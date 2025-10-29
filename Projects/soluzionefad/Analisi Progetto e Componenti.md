Progetto realizzato con Next.js v15 per FE + Strapi v5 per BE e CMS.

Il progetto FE è configurato con shadcn/ui, TailwindCSS e nonostante la presenza di Next.js tutta la parte relativa alla gestione dei dati viene delegata a Strapi. Next.js funzionerà soltanto come piattaforma per ottenere i dati da Strapi attraverso le Server Actions.

Nelle seguenti sezioni procederemo con l'analisi dei componenti e relative configurazioni per Strapi.

# Suddivisione componenti
Il sito presenta diversi componenti che possono essere riutilizzati all'interno del FrontEnd anche se occasionali varianti che modificano il comportamento di base a seconda del suo posizionamento o device.

Di seguito una lista dei principali componenti che il progetto richiede. Per brevità non verranno elencati tutti i componenti che verranno creati per il progetto, perché considerati fin troppo semplici o utilizzati sporadicamente. Ma verranno comunque documentati all'interno del progetto.

## Globali
### Header
![[CleanShot 2025-04-27 at 05.10.09.jpg]]
Come già raccolto dai designer il componente `<Header />` sarà un componente globale che verrà utilizzato as-is in tutte le pagine del sito web. Il componente sarà incaricato di mostrare i seguenti child:
- `<Logo />` contenente il logo principale
- `<MegaMenu />` un megamenu che dovrà essere sapientemente gestito all'interno di Strapi, la versione mobile è rappresentata in maniera totalmente diversa. 
- `<Cta />` componente che conterrà due call-to-action e che dovrà nascondere il pulsante *secondary* alle risoluzione mobile

### Footer 
![[Pasted image 20250427052119.png]]
Come già raccolto dai designer, il componente `<Footer />` sarà un componente globale che verrà utilizzato as-is in tutte le pagine del sito web e che si adatterà alle varie risoluzioni.
![[CleanShot 2025-04-27 at 06.23.02.jpg]]
Il componente sarà incaricato di mostrare i seguenti child:
- `<Newsletter />` **da chiarire la provenienza delle informazioni** 
- `<TrustPilotBox />` 99% i dati arriveranno dalle API di TrustPilot per mantenere le informazioni aggiornate, chiarire se necessari ulteriori studi
- `<Compliant />` 
- `<Payoff />`
- `<MenuGroupAccordion />` su schermi di grandi dimensioni si mostrerà su due colonne e trasformerà gli item contenuti in accordion dalla dimensione Tablet
- `<MenuGroup />` singoli gruppi di menu items da posizionare all'interno dell'accordion
- `<FooterBottom />` contenitore che modificherà la disposizione dei componenti dalla dimensione Tablet
- `<Copyright />` sezione per logo minimal e copyright text con links a T&C e Privacy Policy
- `<CTAs />` conterrà i vari pulsanti di call-to-action e li mostrerà a `full-width` nella dimensione Mobile

## Riutilizzabili e Strutturali
### UVP
![[CleanShot 2025-04-27 at 06.50.46.jpg]]
Si pronostica la creazione di un singolo componente in grado di visualizzare le Unique Value Proposition del progetto. Il componente è sempre composto da una immagine e del contenuto e potrà essere visualizzato in formato verticale oppure orizzontale.
Data la presenza di svariate disposizioni di contenuto, da valutare con il cliente se gestire questo componente tramite Dynamic Zones oppure se fornire massima flessibilità e offrire tutti i componenti interni sempre disponibili.
> Si suggerisce la prima opzione per la semplicità nell'organizzazione dei dati e facilità di utilizzo.
Il componente sarà incaricato di mostrare i seguenti child:
- `<Image />`
- `<Content />` container per il contenuto che utilizzerà il componente appropriato in base al `type`

### Hero
![[CleanShot 2025-04-28 at 05.49.42.jpg]]
Anche in questo caso si suggerisce l'approccio delle Dynamic Zones dove il *"parent* `<Hero />` viene incaricato di mostrare diversi blocchi all'interno di Strapi. Ogni blocco avrà campi personalizzati che ne permetteranno l'adattamento ai vari casi d'uso.

### Banner
![[CleanShot 2025-04-28 at 05.51.18.jpg]]
Semplice componente da utilizzare per i banner a fine pagina

### TrustSection
![[CleanShot 2025-04-28 at 06.09.46.jpg]]
Si presenta in due varianti con molti campi in comune, la differenza principale riguarda la sezione relativa all'app e la gestione dell'effetto grafico.

# Gestione Contenuto via Strapi
Strapi è la scelta effettuata come headless CMS di questo progetto, e di seguito si procederà con una breve descrizione della struttura del progetto.

Date le tempistiche, quanto segue è da ritenersi come una prima analisi che dovrà essere approfondita (e probabilmente modificata) per ridurre il numero di tentativi.

Si parte dal presupposto che qualsiasi forma di contenuto dovrà essere gestita tramite Strapi. La suddivisione dei componenti fatta sopra risulta parziale in questo contesto e non combacia perfettamente con la struttura del dato che dovrà essere compilato.

Ma come da analisi fatta sopra, si cercherà di favorire la creazione di blocchi riutilizzabili tra i vari componenti e di massimizzare l'uso di relazioni all'interno di pagine che ne potranno beneficiare. Tra i primi esempi che vengono in mente si trovano il `Banner` oppure i `Testimonials`.

