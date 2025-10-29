Buongiorno ragazzo e per prima cosa grazie per dimostrare la tua volontà 😅

Venendo al punto, quello di cui ho bisogno io è una mano per implementare la connessione e il futuro utilizzo di un wallet crypto all'interno della piattaforma.

Giusto per farti il punto della situazione, io non toccavo questo aspetto dell'app da ottobre. Tra il cambio di lavoro e tutto il resto non sono proprio riuscito a completare il flusso e adesso ho una nuova feature che desidero implementare 😊

Per prima cosa ti presento la soluzione NFT Membership perché la modale che usiamo per la connessione al wallet è la loro, anche se a me non piace per niente e pensavo di implementare qualcosa di più elegante (o anche integrata come la [Sign-in with Ethereum](https://login.xyz/) che se integrata con la libreria di autenticazione odierna sarebbe un game-changer).

Per gestire delle membership con NFT, quindi accettare direttamente pagamenti in crypto, io mi sono affidato al servizio offerto da [Unlock Protocol](https://unlock-protocol.com/). È una soluzione molto utilizzata anche da altri big del settore e IMO è molto trusted.

L'esperienza utente odierna è la seguente:
- l'utente si presenta alla pagina di login
- esegue accesso con Discord
- va nella sua pagina profilo (`/profile`)
- trova un pulsante *Connect Wallet* che apre la modale
**Fine esperienza utente** perché a oggi abbiamo un problema che la modale *"non sente"* che nel browser c'è un wallet installato.

L'ultima volta che l'avevo toccato ero in grado di connettermi con il wallet, ed acquistare la NFT anche se c'erano alcuni problemi. Se non ricordo male in alcuni casi la modale di connessione si apriva due volte e/o aveva problemi ad acquistare la NFT...

Come dicevo però, al momento non ho molto tempo da dedicare a questo aspetto anche perché, per quanto fondamentale alla monetizzazione del tutto, al tempo stesso non è la feature che vorrei sviluppare 😂

Però dietro le quinte ci sono già alcune cose che funzionano, per esempio mi salvo nel database l'indirizzo del wallet dell'utente così non gli richiediamo di collegarlo ogni volta. Il check per la presenza o meno della NFT è già presente, e trovi anche già installato il pacchetto di Moralis per sfruttare le loro API.

## Flusso soddisfacente
L'utente esegue accesso con il proprio account login e successivamente collega il wallet nel suo `/profile`

Se il wallet non ha una membership attiva un pulsante gli permette di acquistarla, altrimenti vede la data di scadenza.

## Flusso ideale
La possibilità di **accedere con il wallet** è totalmente integrata e l'utente potrà decidere se accedere con Discord o wallet a seconda di come gli gira.

Se esegue accesso con wallet, e non ha una NFT valida, l'utente verrà reindirizzato automaticamente alla pagina del profilo per l'acquisto.

