# Quiz interactif en React

Mini-projet du cours de React : un quiz à choix unique sur le thème de **React**.
Le joueur voit une question à la fois, peut revenir en arrière pour changer sa réponse, puis découvre son score à la fin.

> Projet en binôme, réalisé avec React et Vite.

---

## Fonctionnalités

Toutes les fonctionnalités obligatoires du sujet (F01 à F10) sont présentes dans cette version :

- **F01** : au lancement, le quiz affiche directement le numéro de la question, son énoncé et ses réponses.
- **F02** : le quiz comporte 4 questions, chacune avec 4 réponses dont une seule est correcte.
- **F03** : les questions viennent d'un fichier de données et s'affichent une par une.
- **F04** : une seule réponse peut être sélectionnée par question. Le choix est visible (fond bleu) et peut être modifié.
- **F05** : boutons « Précédent » et « Suivant ». « Précédent » est désactivé à la première question.
- **F06** : tant qu'aucune réponse n'est choisie, « Suivant » est désactivé.
- **F07** : la réponse reste sélectionnée quand on quitte une question puis qu'on y revient.
- **F08** : à la dernière question, le bouton devient « Terminer le quiz » et ouvre l'écran des résultats.
- **F09** : le score indique le nombre de bonnes réponses sur le nombre total de questions.
- **F10** : le bouton « Recommencer » efface toutes les réponses et ramène à la première question.

En plus : l'interface est lisible sur ordinateur et sur mobile.

---

## Prérequis et lancement

Il faut avoir installé **Node.js** (avec npm) et **Git**.

Dans un terminal :

```bash
git clone https://github.com/Yvon999/quiz-react.git
cd quiz-react
npm install
npm run dev
```

Ensuite, ouvrir dans le navigateur l'adresse affichée dans le terminal (en général `http://localhost:5173/`).

Pour arrêter le serveur : `Ctrl + C` dans le terminal.

---

## Organisation du projet

```
src/
  data/
    questions.js        → les questions (tableau d'objets)
  components/
    Question.jsx        → affiche le numéro, l'énoncé et les 4 réponses
    Navigation.jsx      → boutons « Précédent » et « Suivant / Terminer le quiz »
    Result.jsx          → écran du score et bouton « Recommencer »
  App.jsx               → composant principal : il garde l'état du quiz
  main.jsx              → point d'entrée de l'application (créé par Vite)
  index.css             → styles de l'application
```

### Découpage des composants

J'ai séparé l'application en quatre composants, chacun avec **un seul rôle** :

- `App` est le « chef d'orchestre » : il contient l'état (les réponses, la question en cours, la fin du quiz) et décide quoi afficher.
- `Question` affiche une question et ses réponses. Il ne décide de rien : il reçoit les données par les props et prévient `App` quand on clique.
- `Navigation` affiche les deux boutons. Il reçoit par les props ce qu'il doit faire au clic et quand se désactiver.
- `Result` affiche le score et le bouton « Recommencer ».

### Organisation des questions

Les questions sont dans `src/data/questions.js`, sous forme d'un **tableau d'objets**. Chaque objet contient :

- `id` : un numéro d'identification,
- `text` : l'énoncé de la question,
- `options` : un tableau de 4 réponses,
- `correctIndex` : la position (0 à 3) de la bonne réponse dans `options`.

Pour ajouter une question, il suffit d'ajouter un objet dans ce fichier : le reste de l'application s'adapte tout seul.

### Où sont conservées les réponses ?

Dans l'état (`useState`) du composant `App`, sous le nom `answers`. C'est un **tableau** où la case numéro `i` contient l'index de la réponse choisie pour la question `i`, ou `null` si le joueur n'a pas encore répondu.

Exemple : `[1, null, null, null]` veut dire que le joueur a choisi la deuxième réponse de la question 1 et n'a pas encore répondu aux autres.

### Comment est calculé le score ?

Le score n'est **pas stocké** dans un état : il est **calculé** à chaque rendu à partir de `answers`. On garde (avec `filter`) uniquement les réponses égales au `correctIndex` de leur question, puis on compte avec `.length`.

---

## Choix techniques

- **React + Vite** : Vite est l'outil vu en cours pour créer un projet React rapidement.
- **`useState` dans `App`** : trois états : `currentIndex` (la question affichée), `answers` (les réponses du joueur) et `isFinished` (le quiz est-il terminé ?).
- **L'état est dans `App`** : plusieurs composants ont besoin des mêmes informations (la question affiche la réponse choisie, la navigation sait si on peut avancer, les résultats calculent le score). On place donc l'état dans le parent commun et on le transmet aux enfants par les **props**.
- **Mise à jour immuable de `answers`** : je ne modifie jamais directement le tableau. Je fais une copie avec `[...answers]`, je modifie la copie, puis je la donne à `setAnswers`. React détecte ainsi clairement que l'état a changé.
- **Valeurs calculées plutôt que stockées** : `isFirst`, `isLast`, `hasAnswered` et le score sont déduits de l'état à chaque rendu, ce qui évite des états à synchroniser.
- **Rendu conditionnel** : `isFinished` décide si on affiche le questionnaire ou les résultats, avec une condition ternaire (`condition ? A : B`).
- **`map()` et `key`** : les réponses sont affichées avec `map()` à partir du tableau `options`, et chaque élément de la liste a un attribut `key`.
- **Boutons désactivés avec `disabled`** : plutôt que de laisser cliquer pour ne rien faire, le bouton est grisé, ce qui est plus clair pour le joueur.
- **Un seul fichier CSS** : `index.css`, avec des classes simples. Le quiz est centré avec une largeur maximale de 600 px, et les boutons s'adaptent à la largeur de l'écran sur mobile.

---

## Difficultés et apprentissages

### 1. Le score affichait toujours 0

- **Problème** : après avoir terminé le quiz avec toutes les bonnes réponses, le score affichait 0 / 4. Même avec un test tout juste et un test tout faux, le résultat était identique. Le code de `App.jsx` me semblait correct et aucune erreur n'apparaissait.
- **Ce que j'ai essayé** : j'ai relu `App.jsx` plusieurs fois, refait les deux tests, puis vérifié le fichier de données. J'ai aussi vu qu'on pouvait afficher les valeurs avec `console.log` dans la console du navigateur (`F12`) pour comparer les réponses du joueur et les bonnes réponses.
- **Ce qui a fonctionné** : en relisant `questions.js`, j'ai trouvé une faute de frappe : j'avais écrit `corectIndex` (un seul « r ») alors que `App.jsx` lisait `correctIndex`. JavaScript ne donne pas d'erreur dans ce cas : il renvoie simplement `undefined`, donc aucune réponse n'était jamais égale à la bonne. J'ai corrigé les 4 occurrences avec « Rechercher et remplacer » (`Ctrl + H`) dans VS Code.
- **Ressources consultées** : l'assistant IA Claude (pour comprendre pourquoi le score restait à 0 et comment diagnostiquer), la console du navigateur.
- **Ce que j'en retiens** : une erreur de nom de propriété ne fait pas planter le programme, elle donne juste `undefined`. Quand un résultat est bizarre sans message d'erreur, il faut vérifier les données avec `console.log`. Je fais aussi plus attention à l'orthographe des noms.

### 2. J'avais collé mon code React dans `App.css`

- **Problème** : après avoir collé le code du composant `App`, j'ai vu des soulignements rouges et les couleurs du code étaient bizarres dans VS Code. Rien ne fonctionnait comme prévu.
- **Ce que j'ai essayé** : j'ai regardé le code, qui me paraissait identique à l'exemple, sans voir d'erreur de syntaxe.
- **Ce qui a fonctionné** : en regardant le nom de l'onglet et le chemin du fichier en haut de VS Code, j'ai compris que j'avais collé le code dans `App.css` au lieu de `App.jsx`. VS Code lisait donc du code React comme du CSS, d'où les erreurs. J'ai vidé `App.css` et recollé le code dans `App.jsx`.
- **Ressources consultées** : l'assistant IA Claude, qui m'a aidé à repérer le problème à partir d'une capture d'écran.
- **Ce que j'en retiens** : avant de chercher une erreur dans le code, je vérifie d'abord que je suis dans le bon fichier, avec la bonne extension. Les couleurs de l'éditeur sont un indice précieux : si le code n'est pas coloré comme prévu, le problème vient souvent du type de fichier.

### 3. Comprendre pourquoi on copie le tableau `answers` avant de le modifier

- **Problème** : j'aurais voulu écrire directement `answers[currentIndex] = optionIndex`, ce qui me paraissait plus simple. Je ne comprenais pas pourquoi il fallait faire une copie avec `[...answers]`.
- **Ce que j'ai essayé** : relire l'explication du cours et chercher la logique derrière la règle.
- **Ce qui a fonctionné** : j'ai compris que React décide de redessiner un composant en **comparant l'ancien et le nouvel état**. Si on modifie le tableau d'origine, l'ancien et le nouveau sont le même objet et React peut croire que rien n'a changé. En créant une copie, React voit une nouvelle valeur et met l'écran à jour.
- **Ressources consultées** : l'assistant IA Claude, la documentation officielle de React (react.dev), la section sur la mise à jour des tableaux dans l'état.
- **Ce que j'en retiens** : on ne modifie jamais directement un état en React. On crée une copie modifiée, puis on la passe à la fonction `setXxx`.

### 4. Utiliser `!== null` plutôt qu'un simple test sur la réponse

- **Problème** : je devais bloquer le bouton « Suivant » tant qu'il n'y a pas de réponse. Je pensais écrire simplement `answers[currentIndex]` comme condition.
- **Ce que j'ai appris** : en JavaScript, `0` est considéré comme « faux ». Si le joueur choisit la **première** réponse (index `0`), la condition aurait cru qu'il n'avait rien répondu.
- **Ce qui a fonctionné** : tester explicitement `answers[currentIndex] !== null`, qui vérifie seulement qu'il y a bien une réponse, même si c'est `0`.
- **Ce que j'en retiens** : faire attention aux valeurs « falsy » (`0`, `""`, `null`, `undefined`) dans les conditions.

### 5. Difficultés avec les outils (terminal, Git, Vite)

- **Problème** : au début, plusieurs choses étaient nouvelles pour moi : les questions posées par Vite à la création du projet, le message « Terminer le programme de commandes (O/N) ? » quand j'arrêtais le serveur avec `Ctrl + C`, et le fait qu'il fallait ouvrir le dossier `quiz-react` lui-même dans VS Code.
- **Ce qui a fonctionné** : j'ai suivi chaque étape pas à pas. J'ai compris que le message de `Ctrl + C` est normal sous Windows (il faut répondre `O`), et que le terminal doit être dans le bon dossier pour que les commandes fonctionnent. Faire un `git commit` et un `git push` après chaque étape m'a permis de garder une sauvegarde.
- **Ressources consultées** : l'assistant IA Claude, qui m'a donné les commandes dans l'ordre.
- **Ce que j'en retiens** : toujours vérifier dans quel dossier se trouve le terminal avant de taper une commande, et sauvegarder régulièrement avec Git.

---

## Ressources utilisées

- **Assistant IA (Claude)** : guidage pas à pas pour construire le projet, explication des notions (props, state, rendu, immutabilité, `key`), aide pour trouver mes erreurs (faute de frappe `corectIndex`, code collé dans le mauvais fichier). Comme le sujet l'autorise pendant le projet, j'ai testé chaque étape et je me suis fait expliquer le code pour pouvoir le justifier.
- **Documentation officielle de React (react.dev)** : pour comprendre l'état, les props et la mise à jour des tableaux.
- **Documentation de Vite** : pour la création et le lancement du projet.
- **Console du navigateur (`F12`)** : pour afficher des valeurs avec `console.log` et diagnostiquer le bug du score.
- **Cours de React** : pour les notions de base vues en classe.

---

## Auteur

[Yvon SOTODJI]
[Massaer GAYE]