`passwd` è il comando per creare una nuova psw per l'utente che è al momento loggato

## Creazione nuovo utente
È utile creare una seconda utenza con `adduser` perché eseguire tutti i comandi come `root` non è consigliabile.

Però vogliamo che questo utente abbia la possibilità di eseguire i comandi come se fosse `root` tramite `sudo`, per questo motivo è essenziale aggiungere l'utente appena creato al gruppo di utenti che puó eseguire questo comando con:
```sh
usermod -aG sudo <username>
```
> Sostituire `<username>` con il nome utente appena creato

con `groups <username>` è possibile vedere a quali gruppi fa parte il nome utente con `<username>`.
