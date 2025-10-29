`wget` is incredibly helpful to download entire sites, it's able to change links too!!
```shell
wget -m -p -E -k https://site.path
```
You write `wget`, pass a bunch of options and insert the URL.

**DONE!**

Well not yet... If all you want to do is download a site you can leave now.

But if you also care about what stuff you're putting into your terminal keep reading. 

You can also do both at the same time! Open a terminal and type the command, then come back here while your files get downloaded.

Here's the option you just gave to `wget` to download an entire site and use offline:
- `-m` *(mirroring)*: Turns on recursion and time-stamping, sets infinite recursion depth, and keeps FTP directory listings.
- `-p` *(page requisites)*: Get all images, etc. needed to display HTML page.
- `-E` *(adjust extension)*: Save HTML/CSS files with .html/.css extensions.
- `-k` *(convert links)*: Make links in downloaded HTML point to local files.

#bash