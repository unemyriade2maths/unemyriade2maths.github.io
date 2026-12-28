// Fin de chapitre : QCM et simulation du DS.
const BILANS = {
  'arithmetique': {
    qcm: [
      { q: 'Le reste de la division euclidienne de 85 par 7 est :', o: ['1', '5', '12'], r: 0, e: '85 = 7 × 12 + 1 avec 1 < 7.', cc: 'Le reste est 1.' },
      { q: 'Lequel de ces nombres est un multiple de 9 ?', o: ['1 234', '2 343', '4 518'], r: 2, e: '4 + 5 + 1 + 8 = 18, et 18 est un multiple de 9.', cc: '4 518 est un multiple de 9.' },
      { q: '2 est le seul nombre premier pair.', o: ['Vrai', 'Faux'], r: 0, e: 'Tous les autres nombres pairs sont divisibles par 2 : ils ont au moins trois diviseurs.', cc: 'C’est vrai.' },
      { q: 'Lequel de ces nombres est premier ?', o: ['51', '57', '59'], r: 2, e: '<p>51 = 3 × 17</p><p>57 = 3 × 19</p><p>59 n’est divisible ni par 2, ni par 3, ni par 5, ni par 7, et 11 × 11 = 121 > 59.</p>', cc: '59 est premier.' },
      { q: 'La décomposition de 60 en produit de facteurs premiers est :', o: ['2 × 30', '2² × 3 × 5', '4 × 15'], r: 1, e: '<p>Divisions successives :</p>' + divsucc(60) + '<p>Dans 2 × 30 et 4 × 15, les nombres 30, 4 et 15 ne sont pas premiers.</p>', cc: '60 = 2² × 3 × 5.' },
      { q: 'La fraction irréductible égale à ' + frac(84, 126) + ' est :', o: [frac(12, 18), frac(4, 6), frac(2, 3)], r: 2, e: '<p>84 = 2² × 3 × 7</p><p>126 = 2 × 3² × 7</p><p>On simplifie par 2 × 3 × 7 = 42.</p>', cc: '84/126 = 2/3.' },
      { q: 'Combien 18 a-t-il de diviseurs ?', o: ['3', '6', '9'], r: 1, e: '<p>18 = 1 × 18</p><p>18 = 2 × 9</p><p>18 = 3 × 6</p>', cc: '18 a 6 diviseurs.' },
      { q: 'Le PGCD de 24 et 36 est :', o: ['6', '12', '72'], r: 1, e: '<p>24 = 2³ × 3</p><p>36 = 2² × 3²</p><p>PGCD = 2² × 3 = 12</p>', cc: 'Le PGCD de 24 et 36 est 12.' },
      { q: 'Le PPCM de 6 et 8 est :', o: ['2', '24', '48'], r: 1, e: '<p>Multiples de 8 : 8 ; 16 ; 24</p><p>24 = 6 × 4 : c’est le premier multiple commun.</p>', cc: 'Le PPCM de 6 et 8 est 24.' },
      { q: 'Avec 30 bonbons et 45 sucettes, on fait le plus grand nombre de sachets identiques. Combien de sachets ?', o: ['5', '15', '90'], r: 1, e: '<p>30 = 2 × 3 × 5</p><p>45 = 3² × 5</p><p>PGCD = 3 × 5 = 15</p>', cc: 'On peut faire 15 sachets.' }],
    ds: {
      duree: 45, titre: 'DS · Arithmétique (3e)',
      consigne: 'Sans calculatrice pour l’exercice 1. <strong>Justifie chaque calcul.</strong> Chaque question est notée sur 2 points : 1 point pour le calcul, ½ point pour la réponse, ½ point pour la phrase réponse.',
      exos: [
        { titre: 'Exercice 1', enonce: '<p><span class="q">a.</span> 2 340 est-il divisible par 9 ? Justifie.</p><p><span class="q">b.</span> Décompose 504 en produit de facteurs premiers.</p><p><span class="q">c.</span> Rends la fraction ' + frac(126, 180) + ' irréductible.</p><p><span class="q">d.</span> 221 est-il un nombre premier ? Justifie.</p>',
          corr: [
            { q: 'a', calc: '<p>2 + 3 + 4 + 0 = 9</p>', rep: '<p>La somme des chiffres, 9, est un multiple de 9.</p>', phrase: '2 340 est divisible par 9.' },
            { q: 'b', calc: '<p>Divisions successives :</p>' + divsucc(504), rep: '<p>504 = 2 × 2 × 2 × 3 × 3 × 7</p>', phrase: 'La décomposition de 504 est 2³ × 3² × 7.' },
            { q: 'c', calc: '<p>Divisions successives de 126 :</p>' + divsucc(126) + '<p>126 = 2 × 3² × 7</p><p>Divisions successives de 180 :</p>' + divsucc(180) + '<p>180 = 2² × 3² × 5</p>',
              rep: '<p>' + frac(126, 180) + ' = ' + frac('2 × 3² × 7', '2 × 2 × 3² × 5') + '</p><p>' + frac(126, 180) + ' = ' + frac(7, '2 × 5') + ' = ' + frac(7, 10) + '</p>', phrase: 'La fraction irréductible est 7/10.' },
            { q: 'd', calc: '<p>221 ÷ 13 = 17</p>', rep: '<p>221 = 13 × 17 : 221 a d’autres diviseurs que 1 et 221.</p>', phrase: '221 n’est pas un nombre premier.' }] },
        { titre: 'Exercice 2', enonce: '<p>Un fleuriste a 252 roses et 196 tulipes. Il veut faire des bouquets <strong>identiques</strong> en utilisant <strong>toutes</strong> ses fleurs.</p><p><span class="q">a.</span> Peut-il faire 14 bouquets ? Justifie.</p><p><span class="q">b.</span> Quel est le nombre maximal de bouquets ?</p><p><span class="q">c.</span> Quelle est alors la composition de chaque bouquet ?</p>',
          corr: [
            { q: 'a', calc: '<p>252 ÷ 14 = 18</p><p>196 ÷ 14 = 14</p>', rep: '<p>14 divise 252 et 196.</p>', phrase: 'Oui, il peut faire 14 bouquets.' },
            { q: 'b', calc: '<p>Divisions successives de 252 :</p>' + divsucc(252) + '<p>252 = 2² × 3² × 7</p><p>Divisions successives de 196 :</p>' + divsucc(196) + '<p>196 = 2² × 7²</p>',
              rep: '<p>PGCD(252 ; 196) = 2² × 7 = 28</p>', phrase: 'Il peut faire au maximum 28 bouquets.' },
            { q: 'c', calc: '<p>252 ÷ 28 = 9</p><p>196 ÷ 28 = 7</p>', rep: '<p>9 roses et 7 tulipes</p>', phrase: 'Chaque bouquet contient 9 roses et 7 tulipes.' }] },
        { titre: 'Exercice 3', enonce: '<p>Deux navettes partent de la gare en même temps, à 7 h. La première revient à la gare toutes les 18 minutes, la seconde toutes les 24 minutes.</p><p><span class="q">a.</span> Écris les multiples de 18 et de 24 inférieurs à 100.</p><p><span class="q">b.</span> À quelle heure les deux navettes repartiront-elles ensemble pour la première fois ?</p>',
          corr: [
            { q: 'a', calc: '<p>Multiples de 18 : 18 ; 36 ; 54 ; 72 ; 90</p><p>Multiples de 24 : 24 ; 48 ; 72 ; 96</p>', rep: '<p>72 est dans les deux listes.</p>', phrase: 'Le plus petit multiple commun de 18 et 24 est 72.' },
            { q: 'b', calc: '<p>Divisions successives de 18 :</p>' + divsucc(18) + '<p>18 = 2 × 3²</p><p>Divisions successives de 24 :</p>' + divsucc(24) + '<p>24 = 2³ × 3</p><p>PPCM(18 ; 24) = 2³ × 3² = 72</p>',
              rep: '<p>72 min = 1 h 12 min</p><p>7 h + 1 h 12 min = 8 h 12 min</p>', phrase: 'Les navettes repartiront ensemble à 8 h 12.' }] },
        { titre: 'Exercice 4', enonce: '<p>Vrai ou faux ? Justifie.</p><p><span class="q">a.</span> La somme de deux nombres premiers est toujours paire.</p><p><span class="q">b.</span> Le produit de deux multiples de 3 est un multiple de 9.</p>',
          corr: [
            { q: 'a', calc: '<p>2 et 3 sont premiers.</p><p>2 + 3 = 5</p>', rep: '<p>5 est impair : c’est un contre-exemple.</p>', phrase: 'C’est faux.' },
            { q: 'b', calc: '<p>Deux multiples de 3 s’écrivent 3 × a et 3 × b.</p><p>3 × a × 3 × b = 9 × a × b</p>', rep: '<p>Le produit est un multiple de 9.</p>', phrase: 'C’est vrai.' }] }],
    },
  },
  '3e-9': {
    // QCM de fin de chapitre – équations (pas de DS sur le site)
    qcm: [
      { q: "3 est-il solution de 2𝑥 + 1 = 7 ?", o: ["Oui", "Non"], r: 0, e: "<p>2 × 3 + 1 = 7.</p>", cc: "La bonne réponse est : Oui." },
      { q: "La solution de 𝑥 + 5 = 12 est :", o: ["17", "7", "− 7"], r: 1, e: "<p>𝑥 = 12 − 5 = 7.</p>", cc: "La bonne réponse est : 7." },
      { q: "La solution de 4𝑥 = 20 est :", o: ["16", "5", "80"], r: 1, e: "<p>𝑥 = 20 ÷ 4 = 5.</p>", cc: "La bonne réponse est : 5." },
      { q: "La solution de 3𝑥 − 2 = 10 est :", o: ["4", "8 ÷ 3", "12"], r: 0, e: "<p>3𝑥 = 12 donc 𝑥 = 4.</p>", cc: "La bonne réponse est : 4." },
      { q: "La solution de 5𝑥 + 3 = 2𝑥 + 9 est :", o: ["2", "4", "12 ÷ 7"], r: 0, e: "<p>5𝑥 − 2𝑥 = 9 − 3 ; 3𝑥 = 6 ; 𝑥 = 2.</p>", cc: "La bonne réponse est : 2." },
      { q: "La solution de − 2𝑥 = 8 est :", o: ["4", "− 4", "10"], r: 1, e: "<p>𝑥 = 8 ÷ (− 2) = − 4.</p>", cc: "La bonne réponse est : − 4." },
      { q: "La solution de 2(𝑥 − 1) = 6 est :", o: ["3,5", "4", "2"], r: 1, e: "<p>2𝑥 − 2 = 6 ; 2𝑥 = 8 ; 𝑥 = 4.</p>", cc: "La bonne réponse est : 4." },
      { q: "Les solutions de (𝑥 − 3)(𝑥 + 5) = 0 sont :", o: ["3 et − 5", "− 3 et 5", "3 seulement"], r: 0, e: "<p>𝑥 − 3 = 0 ou 𝑥 + 5 = 0.</p>", cc: "La bonne réponse est : 3 et − 5." },
      { q: "Les solutions de 𝑥² = 49 sont :", o: ["7", "7 et − 7", "24,5"], r: 1, e: "<p>7² = 49 et (− 7)² = 49.</p>", cc: "La bonne réponse est : 7 et − 7." },
      { q: "L’équation 𝑥² = − 4 a :", o: ["aucune solution", "2 et − 2", "− 2"], r: 0, e: "<p>Un carré n’est jamais négatif.</p>", cc: "La bonne réponse est : aucune solution." }],
  },
  '6e-7': {
    // QCM de fin de chapitre – addition et soustraction (pas de DS sur le site)
    qcm: [
      { q: "La somme de 4,5 et 3,2 est :", o: ["7,7", "1,3", "14,4"], r: 0, e: "<p>4,5 + 3,2 = 7,7.</p>", cc: "La bonne réponse est : 7,7." },
      { q: "La différence de 10 et 3,6 est :", o: ["6,4", "7,4", "13,6"], r: 0, e: "<p>10 − 3,6 = 6,4.</p>", cc: "La bonne réponse est : 6,4." },
      { q: "2,7 + 5,3 + 4 = ?", o: ["12", "11,10", "7,4"], r: 0, e: "<p>2,7 + 5,3 = 8 ; 8 + 4 = 12.</p>", cc: "La bonne réponse est : 12." },
      { q: "0,8 + 0,5 = ?", o: ["1,3", "0,13", "1,03"], r: 0, e: "<p>8 dixièmes + 5 dixièmes = 13 dixièmes = 1,3.</p>", cc: "La bonne réponse est : 1,3." },
      { q: "20 − (8 − 3) = ?", o: ["15", "9", "25"], r: 0, e: "<p>D’abord la parenthèse : 8 − 3 = 5 ; 20 − 5 = 15.</p>", cc: "La bonne réponse est : 15." },
      { q: "12,5 + 3,75 = ?", o: ["16,25", "15,80", "16,30"], r: 0, e: "<p>12,50 + 3,75 = 16,25.</p>", cc: "La bonne réponse est : 16,25." },
      { q: "15 − 6,4 = ?", o: ["8,6", "9,6", "9,4"], r: 0, e: "<p>15,0 − 6,4 = 8,6.</p>", cc: "La bonne réponse est : 8,6." },
      { q: "Pour poser 7 − 2,35, j’écris 7 sous la forme :", o: ["7,00", "0,07", "700"], r: 0, e: "<p>On complète avec des zéros : 7 = 7,00.</p>", cc: "La bonne réponse est : 7,00." },
    ]
  },
  '6e-7b': {
    // QCM de fin de chapitre – périmètres (pas de DS sur le site)
    qcm: [
      { q: "Le périmètre d’un carré de côté 4,5 cm est :", o: ["18 cm", "9 cm", "20,25 cm"], r: 0, e: "<p>4 × 4,5 = 18.</p>", cc: "La bonne réponse est : 18 cm." },
      { q: "Le périmètre d’un rectangle de 6 cm sur 2,5 cm est :", o: ["17 cm", "8,5 cm", "15 cm"], r: 0, e: "<p>P = 2 × (6 + 2,5)</p><p>P = 2 × 8,5</p><p>P = 17</p>", cc: "La bonne réponse est : 17 cm." },
      { q: "Un carré a un périmètre de 20 cm. Son côté mesure :", o: ["5 cm", "10 cm", "80 cm"], r: 0, e: "<p>20 ÷ 4 = 5.</p>", cc: "La bonne réponse est : 5 cm." },
      { q: "Un rectangle a un périmètre de 17,2 cm et une longueur de 5,4 cm. Sa largeur est :", o: ["11,8 cm", "3,2 cm", "8,6 cm"], r: 1, e: "<p>17,2 ÷ 2 = 8,6 ; 8,6 − 5,4 = 3,2.</p>", cc: "La bonne réponse est : 3,2 cm." },
      { q: "Le périmètre d’un triangle de côtés 3 cm, 4 cm et 5 cm est :", o: ["12 cm", "60 cm", "7 cm"], r: 0, e: "<p>3 + 4 + 5 = 12.</p>", cc: "La bonne réponse est : 12 cm." },
      { q: "20 − 6,38 = ?", o: ["14,38", "13,62", "14,62"], r: 1, e: "<p>6,38 + 13,62 = 20.</p>", cc: "La bonne réponse est : 13,62." },
      { q: "12,7 + 8,45 = ?", o: ["20,115", "21,15", "20,52"], r: 1, e: "<p>12 + 8 = 20 ; 0,7 + 0,45 = 1,15.</p>", cc: "La bonne réponse est : 21,15." },
      { q: "La longueur d’un cercle de diamètre 10 cm est environ :", o: ["13,14 cm", "31,4 cm", "78,5 cm"], r: 1, e: "<p>r = 5 ; P ≈ 2 × 3,14 × 5</p><p>P ≈ 31,4</p>", cc: "La bonne réponse est : 31,4 cm." },
      { q: "La formule de la longueur d’un cercle de rayon r est :", o: ["P = π × r", "P = 2 × π × r", "P = 4 × r"], r: 1, e: "<p>« 2 pi R » → « deux pierres » : P = 2 × π × r.</p>", cc: "La bonne réponse est : P = 2 × π × r." },
      { q: "Un cercle a un rayon de 5 cm. Son diamètre mesure :", o: ["2,5 cm", "10 cm", "15,7 cm"], r: 1, e: "<p>D = 2 × r = 2 × 5 = 10.</p>", cc: "La bonne réponse est : 10 cm." },
    ]
  },
  '6e-6': {
    // QCM de fin de chapitre – pré-algèbre (pas de DS sur le site)
    qcm: [
      { q: "25 + … = 63. Le nombre manquant est :", o: ["38", "88", "48"], r: 0, e: "<p>63 − 25 = 38.</p><p>Vérification : 25 + 38 = 63.</p>", cc: "La bonne réponse est : 38." },
      { q: "Sur une balance à l’équilibre : 3 boules + 4 g = 19 g. Une boule pèse :", o: ["5 g", "7 g", "15 g"], r: 0, e: "<p>3 boules = 19 − 4</p><p>3 boules = 15</p><p>1 boule = 15 ÷ 3 = 5</p>", cc: "La bonne réponse est : 5 g." },
      { q: "A + A + 6 = 20. Combien vaut A ?", o: ["7", "14", "13"], r: 0, e: "<p>A + A = 20 − 6</p><p>A + A = 14</p><p>A = 7</p>", cc: "La bonne réponse est : 7." },
      { q: "2 stylos + 1 cahier = 7 €. 3 stylos + 1 cahier = 8,50 €. Un stylo coûte :", o: ["1,50 €", "3,50 €", "2 €"], r: 0, e: "<p>On retrouve « 2 stylos + 1 cahier » dans le 2ᵉ achat : il reste 1 stylo.</p><p>8,50 − 7 = 1,50</p>", cc: "La bonne réponse est : 1,50 €." },
      { q: "Programme : « ajouter 5, puis multiplier par 2 ». On choisit 4. On obtient :", o: ["13", "18", "22"], r: 1, e: "<p>4 + 5 = 9</p><p>9 × 2 = 18</p>", cc: "La bonne réponse est : 18." },
      { q: "Programme : « multiplier par 3, puis soustraire 4 ». On obtient 11. Le nombre de départ est :", o: ["5", "29", "3"], r: 0, e: "<p>On remonte avec les opérations contraires :</p><p>11 + 4 = 15</p><p>15 ÷ 3 = 5</p>", cc: "La bonne réponse est : 5." },
      { q: "4 ; 9 ; 14 ; 19 ; … Le terme suivant est :", o: ["23", "24", "25"], r: 1, e: "<p>On ajoute 5 à chaque fois : 19 + 5 = 24.</p>", cc: "La bonne réponse est : 24." },
      { q: "3 ; 6 ; 12 ; 24 ; … Le terme suivant est :", o: ["27", "36", "48"], r: 2, e: "<p>On multiplie par 2 à chaque fois : 24 × 2 = 48.</p>", cc: "La bonne réponse est : 48." },
      { q: "Maisons en allumettes : 6 allumettes à l’étape 1, puis 5 de plus à chaque étape. À l’étape 10, il faut :", o: ["50", "51", "56"], r: 1, e: "<p>Formule : 6 + (N − 1) × 5</p><p>6 + 9 × 5</p><p>= 6 + 45</p><p>= 51</p>", cc: "La bonne réponse est : 51." },
      { q: "Pour l’étape 100 des maisons, Kévin écrit 6 + 100 × 5. A-t-il raison ?", o: ["Oui", "Non"], r: 1, e: "<p>À l’étape 100, on ajoute 5 seulement 99 fois : 6 + 99 × 5.</p>", cc: "La bonne réponse est : Non." },
    ]
  },
  '3e-8': {
    // QCM de fin de chapitre – calcul littéral : développer et factoriser (pas de DS sur le site)
    qcm: [
      { q: "Le développement de 3(𝑥 + 4) est :", o: ["3𝑥 + 4", "3𝑥 + 12", "7𝑥"], r: 1, e: "<p>3 × 𝑥 + 3 × 4</p><p>= 3𝑥 + 12</p>", cc: "La bonne réponse est : 3𝑥 + 12." },
      { q: "−(2𝑥 − 5) est égal à :", o: ["−2𝑥 − 5", "−2𝑥 + 5", "2𝑥 + 5"], r: 1, e: "<p>Parenthèse précédée de − : on change le signe de chaque terme.</p><p>−(2𝑥 − 5) = −2𝑥 + 5</p>", cc: "La bonne réponse est : −2𝑥 + 5." },
      { q: "Le développement de (𝑥 + 2)(𝑥 + 3) est :", o: ["𝑥² + 6", "𝑥² + 5𝑥 + 6", "𝑥² + 6𝑥 + 5"], r: 1, e: "<p>𝑥 × 𝑥 + 𝑥 × 3 + 2 × 𝑥 + 2 × 3</p><p>= 𝑥² + 3𝑥 + 2𝑥 + 6</p><p>= 𝑥² + 5𝑥 + 6</p>", cc: "La bonne réponse est : 𝑥² + 5𝑥 + 6." },
      { q: "(𝑥 − 4)(𝑥 + 4) est égal à :", o: ["𝑥² − 16", "𝑥² + 16", "𝑥² − 8𝑥 + 16"], r: 0, e: "<p>(a − b)(a + b) = a² − b² avec a = 𝑥 et b = 4.</p><p>= 𝑥² − 16</p>", cc: "La bonne réponse est : 𝑥² − 16." },
      { q: "La factorisation de 6𝑥 + 15 est :", o: ["3(2𝑥 + 5)", "6(𝑥 + 15)", "3(2𝑥 + 15)"], r: 0, e: "<p>6𝑥 + 15 = 3 × 2𝑥 + 3 × 5</p><p>= 3(2𝑥 + 5)</p>", cc: "La bonne réponse est : 3(2𝑥 + 5)." },
      { q: "La factorisation de 𝑥² − 49 est :", o: ["(𝑥 − 49)(𝑥 + 49)", "(𝑥 − 7)(𝑥 + 7)", "(𝑥 − 7)²"], r: 1, e: "<p>𝑥² − 49 = 𝑥² − 7²</p><p>= (𝑥 − 7)(𝑥 + 7)</p>", cc: "La bonne réponse est : (𝑥 − 7)(𝑥 + 7)." },
      { q: "La factorisation de 4𝑥² − 9 est :", o: ["(4𝑥 − 9)(4𝑥 + 9)", "(2𝑥 − 3)(2𝑥 + 3)", "(2𝑥 − 9)(2𝑥 + 9)"], r: 1, e: "<p>4𝑥² − 9 = (2𝑥)² − 3²</p><p>= (2𝑥 − 3)(2𝑥 + 3)</p>", cc: "La bonne réponse est : (2𝑥 − 3)(2𝑥 + 3)." },
      { q: "5𝑥 − 2 + 3𝑥 + 7 réduit donne :", o: ["8𝑥 + 5", "8𝑥 − 9", "13𝑥"], r: 0, e: "<p>5𝑥 + 3𝑥 = 8𝑥</p><p>−2 + 7 = 5</p>", cc: "La bonne réponse est : 8𝑥 + 5." },
      { q: "Programme : « choisir 𝑥, ajouter 3, multiplier par 2, soustraire 6 ». Le résultat est :", o: ["2𝑥", "2𝑥 + 3", "𝑥 + 6"], r: 0, e: "<p>(𝑥 + 3) × 2 − 6</p><p>= 2𝑥 + 6 − 6</p><p>= 2𝑥</p>", cc: "La bonne réponse est : 2𝑥." },
      { q: "Un exemple suffit pour prouver qu’une affirmation est toujours vraie.", o: ["Vrai", "Faux"], r: 1, e: "<p>Un exemple ne prouve pas : il faut calculer avec 𝑥. Un contre-exemple suffit pour prouver qu’elle est fausse.</p>", cc: "La bonne réponse est : Faux." },
    ]
  },
};
