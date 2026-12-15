# Polices auto-hébergées

Les fichiers WOFF2 de ce dossier proviennent de
[Google Fonts](https://fonts.google.com) et de
[Bunny Fonts](https://fonts.bunny.net) et sont distribués sous licence
SIL Open Font License 1.1 :

- **Anybody** — variable, graisse 800, axes `wdth` 75–125 (identité publique)

Seul `anybody-800-latin.woff2` est chargé au runtime. Les autres fichiers sont
conservés comme référence historique, mais ne sont plus inclus dans le build :
l'interface utilise désormais les polices système et les libellés techniques
une pile monospace système.

Seul le format WOFF2 est conservé : il est pris en charge par tous les
navigateurs modernes et évite d'embarquer des variantes WOFF redondantes.
