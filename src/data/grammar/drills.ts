// Three short questions per grammar rule: a blank to fill in a sentence you could meet in the TCF or in daily life.
// The first choice is always the right one; the app shuffles them. The note says why, in one line.
// A question is known by its rule and its position, so only ever add new ones at the end of a rule's list.

export type Drill = { ruleId: string; index: number; prompt: string; choices: string[]; note: string };

type Row = [prompt: string, choices: string[], note: string];

const D: Record<string, Row[]> = {
  'G-GENRE-01': [
    ['C’est ___ problème très fréquent.', ['un', 'une'], '« Problème » ends in -e but is masculine: un problème.'],
    ['Nous cherchons ___ solution rapide.', ['une', 'un'], '« Solution » is feminine: une solution.'],
    ['___ maison de mes parents est à vendre.', ['La', 'Le'], '« Maison » is feminine: la maison.'],
  ],
  'G-GENRE-02': [
    ['Les locataires refusent ___ augmentation de loyer.', ['une', 'un'], 'Words in -tion are feminine: une augmentation.'],
    ['___ chômage a baissé cette année.', ['Le', 'La'], 'Words in -age are usually masculine: le chômage.'],
    ['___ qualité de l’air s’améliore.', ['La', 'Le'], 'Words in -té are usually feminine: la qualité.'],
  ],
  'G-ARTICLE-01': [
    ['Je déteste ___ bruit.', ['le', 'du', 'un'], 'After aimer, adorer, détester: le, la, les.'],
    ['Elle a trouvé ___ emploi dans une banque.', ['un', 'l’', 'de l’'], 'First mention of one job among others: un emploi.'],
    ['Les enfants adorent ___ fruits.', ['les', 'des', 'de'], 'A category in general, after adorer: les fruits.'],
  ],
  'G-ARTICLE-02': [
    ['Pour ce travail, il faut ___ patience.', ['de la', 'la', 'une'], 'An abstract quality you cannot count: de la patience.'],
    ['Tu veux ___ café ?', ['du', 'le', 'de'], 'Some coffee: du café.'],
    ['Ajoutez ___ huile dans la poêle.', ['de l’', 'du', 'de la'], 'Before a vowel: de l’huile.'],
  ],
  'G-ARTICLE-03': [
    ['Nous n’avons pas ___ ascenseur.', ['d’', 'un', 'de l’'], 'After a negation, un becomes de (d’ before a vowel).'],
    ['Il y a trop ___ voitures dans cette rue.', ['de', 'des', 'les'], 'After a quantity: de alone.'],
    ['Ce n’est pas ___ bonne idée.', ['une', 'de', 'd’'], 'With être, the article stays: ce n’est pas une…'],
  ],
  'G-ARTICLE-04': [
    ['Je dois aller ___ bureau demain.', ['au', 'à le', 'à la'], 'À + le = au.'],
    ['C’est l’adresse ___ médecin.', ['du', 'de le', 'des'], 'De + le = du.'],
    ['Il a parlé ___ voisins hier soir.', ['aux', 'à les', 'au'], 'À + les = aux.'],
  ],
  'G-ARTICLE-05': [
    ['Elle habite ___ Canada depuis 2021.', ['au', 'en', 'à'], 'Le Canada is masculine: au Canada.'],
    ['Nous avons déménagé ___ Ontario.', ['en', 'au', 'à'], 'A province starting with a vowel takes en.'],
    ['Le bureau principal est ___ Québec, près du Château Frontenac.', ['à', 'au', 'en'], 'Here it is the city: à Québec. The province is au Québec.'],
  ],
  'G-PLURIEL-01': [
    ['Les ___ ferment à 17 h.', ['bureaux', 'bureaus', 'bureau'], 'Words in -eau take -x.'],
    ['Je lis deux ___ chaque matin.', ['journaux', 'journals', 'journal'], '-al becomes -aux: un journal, des journaux.'],
    ['Les ___ dans l’immeuble dureront deux semaines.', ['travaux', 'travails', 'travail'], 'Travail → travaux.'],
  ],
  'G-ACCORD-01': [
    ['Les loyers sont trop ___ ici.', ['élevés', 'élevé', 'élevées'], '« Loyers » is masculine plural: élevés.'],
    ['C’est une place ___.', ['publique', 'public', 'publics'], 'Public → publique in the feminine.'],
    ['Elle a acheté une ___ voiture.', ['nouvelle', 'nouveau', 'nouvel'], 'Nouveau → nouvelle before a feminine noun.'],
  ],
  'G-ACCORD-02': [
    ['Ma sœur est ___ hier soir.', ['arrivée', 'arrivé', 'arrivés'], 'With être, it agrees with ma sœur.'],
    ['Mes parents sont ___ au Vietnam.', ['nés', 'né', 'nées'], 'With être: mes parents, masculine plural.'],
    ['Elles se sont ___ au téléphone.', ['parlé', 'parlées', 'parlés'], 'Parler à quelqu’un: « se » is indirect, so no agreement.'],
  ],
  'G-ACCORD-03': [
    ['La lettre que j’ai ___ est sur la table.', ['reçue', 'reçu', 'reçus'], 'The object (la lettre) comes before the verb: it agrees.'],
    ['Elles ont ___ une longue lettre.', ['écrit', 'écrites', 'écrite'], 'The object comes after: no agreement with avoir.'],
    ['Ces photos ? Je les ai ___ à Montréal.', ['prises', 'pris', 'prise'], '« Les » (ces photos) comes before the verb: prises.'],
  ],
  'G-ACCORD-04': [
    ['Nous cherchons un ___.', ['appartement lumineux', 'lumineux appartement'], 'Most adjectives go after the noun.'],
    ['C’est un ___.', ['bon professeur', 'professeur bon'], 'Bon is short and common: before the noun.'],
    ['J’ai croisé mon ___ : il travaille ailleurs maintenant.', ['ancien collègue', 'collègue ancien'], 'Before the noun, ancien means former.'],
  ],
  'G-ACCORD-05': [
    ['Ce restaurant est ___ que l’autre.', ['meilleur', 'plus bon', 'mieux'], 'Never « plus bon »: meilleur.'],
    ['Elle parle français ___ que moi.', ['mieux', 'meilleur', 'plus bien'], 'It describes how she speaks: mieux.'],
    ['C’est la solution ___ simple.', ['la plus', 'plus', 'plus que'], 'Superlative after the noun: repeat the article.'],
  ],
  'G-PRON-01': [
    ['Ce formulaire ? Je ___ remplis ce soir.', ['le', 'lui', 'y'], 'Remplir quelque chose, no preposition: le.'],
    ['Tes clés ? Je ne ___ trouve pas.', ['les', 'leur', 'en'], 'Trouver quelque chose: les.'],
    ['Marie ? Je vais ___ demain.', ['la rappeler', 'rappeler la', 'lui rappeler'], 'The pronoun goes before the infinitive.'],
  ],
  'G-PRON-02': [
    ['Je ___ ai téléphoné hier, mais il n’a pas répondu.', ['lui', 'l’', 'le'], 'Téléphoner à quelqu’un: lui.'],
    ['Les clients attendent. Je vais ___ répondre.', ['leur', 'les', 'leurs'], 'Répondre à plusieurs personnes: leur, without -s.'],
    ['Le médecin ___ a conseillé de se reposer.', ['lui', 'l’', 'la'], 'Conseiller à quelqu’un: lui, for a man or a woman.'],
  ],
  'G-PRON-03': [
    ['L’examen ? J’___ pense tous les jours.', ['y', 'en', 'lui'], 'Penser à + a thing: y.'],
    ['Tu vas à la réunion ? Oui, j’___ vais.', ['y', 'en', 'la'], 'À + a place: y.'],
    ['Mes amis en Chine ? Je pense souvent ___.', ['à eux', 'y', 'leur'], 'Penser à + people: à + eux.'],
  ],
  'G-PRON-04': [
    ['Du lait ? Il n’y ___ a plus.', ['en', 'le', 'y'], 'It replaces du lait: en.'],
    ['Des frères ? Oui, j’___ ai deux.', ['en', 'les', 'y'], 'With a number: en… deux.'],
    ['Ce dictionnaire, tu ___ as besoin ?', ['en', 'l’', 'y'], 'Avoir besoin de: en.'],
  ],
  'G-PRON-05': [
    ['Le document ? Je ___ envoie tout de suite.', ['te l’', 'le te', 'l’te'], 'Me/te/nous/vous come before le/la/les.'],
    ['La nouvelle ? Nous ___ avons annoncée hier.', ['la leur', 'leur la', 'les leur'], 'Le/la/les come before lui/leur.'],
    ['Des places libres ? Il ___ a encore.', ['y en', 'en y', 'y les'], 'Y always comes before en.'],
  ],
  'G-PRON-06': [
    ['Mes voisins sont gentils, je m’entends bien avec ___.', ['eux', 'leur', 'ils'], 'After a preposition: eux.'],
    ['Elle est plus patiente que ___.', ['moi', 'je', 'me'], 'In a comparison: moi.'],
    ['C’est ___ qui a organisé la fête.', ['lui', 'il', 'le'], 'After c’est: lui.'],
  ],
  'G-PRON-07': [
    ['Nous allons ___ demain.', ['nous renseigner', 'se renseigner', 'renseigner nous'], 'The pronoun matches the subject, also in the infinitive.'],
    ['Je ___ trompé de rue.', ['me suis', 'm’ai', 'suis'], 'Pronominal verbs take être: je me suis trompé.'],
    ['L’accident ___ produit hier soir.', ['s’est', 's’a', 'est'], 'Se produire: s’est produit.'],
  ],
  'G-PRON-08': [
    ['Julie est venue avec ___ mari.', ['son', 'sa', 'ses'], 'It agrees with mari (masculine), not with Julie.'],
    ['Quelle est ___ adresse ?', ['ton', 'ta', 'tes'], 'Before a vowel, ta becomes ton.'],
    ['Les voisins ont vendu ___ maison.', ['leur', 'leurs', 'sa'], 'Several owners, one house: leur.'],
  ],
  'G-PASSE-01': [
    ['Hier, nous ___ un bon restaurant.', ['avons trouvé', 'avons trouver', 'trouvons'], 'Avoir + past participle in -é.'],
    ['Elle ___ son contrat lundi dernier.', ['a signé', 'signait', 'a signée'], 'One completed action at a given time.'],
    ['Ils ___ le train de 8 h.', ['ont pris', 'ont prendu', 'sont pris'], 'Prendre → pris.'],
  ],
  'G-PASSE-02': [
    ['Je ___ resté chez moi tout le week-end.', ['suis', 'ai'], 'Rester takes être.'],
    ['Nous ___ beaucoup voyagé cet été.', ['avons', 'sommes'], 'Voyager takes avoir, like marcher and courir.'],
    ['Il ___ sorti les poubelles ce matin.', ['a', 'est'], 'Sortir with a direct object takes avoir.'],
  ],
  'G-PASSE-03': [
    ['Il ___ très froid quand nous sommes arrivés.', ['faisait', 'a fait', 'fait'], 'The background scene: imparfait.'],
    ['Avant, je ___ le bus tous les jours.', ['prenais', 'ai pris', 'prends'], 'A past habit: imparfait.'],
    ['Je dormais quand le téléphone ___.', ['a sonné', 'sonnait', 'sonne'], 'The event that breaks in: passé composé.'],
  ],
  'G-PASSE-04': [
    ['Quand j’___ petit, nous vivions à la campagne.', ['étais', 'êtais', 'avais'], 'Être is the only irregular one: j’étais.'],
    ['Nous ___ tard chaque samedi.', ['finissions', 'finissons', 'finirions'], 'Nous finissons → nous finissions.'],
    ['Ils ___ souvent du thé.', ['buvaient', 'boivaient', 'buvait'], 'Nous buvons → ils buvaient.'],
  ],
  'G-PASSE-05': [
    ['Quand je suis arrivé à la gare, le train ___.', ['était parti', 'est parti', 'partait'], 'It left before I arrived: plus-que-parfait.'],
    ['Elle a retrouvé les clés qu’elle ___.', ['avait perdues', 'a perdues', 'perdait'], 'She lost them before finding them.'],
    ['Nous ___ déjà mangé quand ils ont appelé.', ['avions', 'avons', 'aurons'], 'Avoir in the imparfait + participle.'],
  ],
  'G-PASSE-06': [
    ['Il ___ sortir : tu l’as manqué de cinq minutes.', ['vient de', 'va', 'est en train de'], 'It just happened: venir de.'],
    ['Chut, le bébé est en train ___ dormir.', ['de', 'à', 'pour'], 'Être en train de + infinitive.'],
    ['Regarde ces nuages : il ___ pleuvoir.', ['va', 'vient de', 'est'], 'About to happen: aller + infinitive.'],
  ],
  'G-PASSE-07': [
    ['J’habite à Ottawa ___ trois ans.', ['depuis', 'il y a', 'pendant'], 'Still true today: depuis + present.'],
    ['Elle est arrivée ___ deux semaines.', ['il y a', 'depuis', 'pendant'], 'How long ago: il y a.'],
    ['Nous ___ ensemble depuis 2020.', ['travaillons', 'avons travaillé', 'travaillions'], 'Still true today: the present with depuis.'],
  ],
  'G-PASSE-08': [
    ['« Il prit son manteau et sortit. » Ici, « prit » veut dire :', ['a pris', 'prend', 'prendra'], 'Il prit = il a pris.'],
    ['« Elle fut surprise par la nouvelle. » Ici, « fut » vient du verbe :', ['être', 'faire', 'fuir'], 'Elle fut = elle a été.'],
    ['« Ils eurent peur. » Ici, « eurent » vient du verbe :', ['avoir', 'être', 'heurter'], 'Ils eurent = ils ont eu.'],
  ],
  'G-FUTUR-01': [
    ['La réunion ___ lieu jeudi prochain.', ['aura', 'avra', 'aurait'], 'Avoir → aur-: elle aura.'],
    ['Nous vous ___ une réponse demain.', ['enverrons', 'envoierons', 'enverrions'], 'Envoyer → enverr-.'],
    ['Tu ___ me rappeler ce soir ?', ['pourras', 'pouvras', 'pourrais-tu'], 'Pouvoir → pourr-: tu pourras.'],
  ],
  'G-FUTUR-02': [
    ['Je t’appellerai quand j’___ à la gare.', ['arriverai', 'arrive', 'arriverais'], 'After quand, French uses the future too.'],
    ['Dès que tu ___ le résultat, préviens-moi.', ['auras', 'as', 'aurais'], 'Dès que + future.'],
    ['Quand il ___ fini, nous partirons.', ['aura', 'a', 'aurait'], 'Finished before we leave: future perfect.'],
  ],
  'G-COND-01': [
    ['Bonjour, je ___ un rendez-vous, s’il vous plaît.', ['voudrais', 'voudrai', 'voulais'], 'Polite request: conditional in -ais.'],
    ['À ta place, je ___ un avocat.', ['consulterais', 'consulterai', 'consultais'], 'Advice: conditional.'],
    ['Vous ___ réserver à l’avance.', ['devriez', 'devrez', 'deviez'], 'You should: vous devriez.'],
  ],
  'G-COND-02': [
    ['Si j’___ plus de temps, je ferais du sport.', ['avais', 'aurais', 'aurai'], 'Never the conditional right after si.'],
    ['S’il fait beau demain, nous ___ au parc.', ['irons', 'irions', 'allions'], 'Si + present → future.'],
    ['Si le loyer était moins cher, je ___ cet appartement.', ['prendrais', 'prendrai', 'prenais'], 'Si + imparfait → conditional.'],
  ],
  'G-COND-03': [
    ['J’___ dû réserver plus tôt.', ['aurais', 'avais', 'aurai'], 'A regret: j’aurais dû.'],
    ['Si tu m’avais appelé, je ___ venu.', ['serais', 'étais', 'aurais'], 'Venir takes être: je serais venu.'],
    ['Vous ___ pu nous prévenir !', ['auriez', 'aviez', 'aurez'], 'A reproach: vous auriez pu.'],
  ],
  'G-COND-04': [
    ['Selon la police, l’incendie ___ fait deux blessés.', ['aurait', 'a eu', 'avait'], 'Not confirmed: conditional.'],
    ['D’après certaines sources, l’usine ___ bientôt.', ['fermerait', 'fermera', 'fermait'], 'A rumour in the news: conditional.'],
    ['« Le ministre serait malade » signifie que :', ['ce n’est pas confirmé', 'c’est certain', 'c’est faux'], 'The conditional marks unconfirmed news.'],
  ],
  'G-SUBJ-01': [
    ['Il faut que tu ___ ce formulaire.', ['remplisses', 'remplis', 'remplir'], 'Il faut que + subjonctif.'],
    ['Je veux ___ plus tôt aujourd’hui.', ['partir', 'que je parte', 'que je pars'], 'Same subject: infinitive.'],
    ['Je suis content que vous ___ là.', ['soyez', 'êtes', 'serez'], 'Emotion + que: subjonctif.'],
  ],
  'G-SUBJ-02': [
    ['Il faut que nous ___ une décision.', ['prenions', 'prennions', 'prenons'], 'Nous: same as the imparfait, prenions.'],
    ['Je veux qu’il ___ la vérité.', ['sache', 'sait', 'savoir'], 'Savoir → sache.'],
    ['Il faut que j’___ à la banque.', ['aille', 'vais', 'alle'], 'Aller → aille.'],
  ],
  'G-SUBJ-03': [
    ['J’espère que tu ___ réussir.', ['vas', 'ailles', 'aille'], 'Espérer que takes the indicative.'],
    ['Il est important que chacun ___ son avis.', ['donne', 'donnent', 'donnera'], 'Il est important que + subjonctif, singular after chacun.'],
    ['C’est dommage qu’il ne ___ pas venir.', ['puisse', 'peut', 'pourra'], 'C’est dommage que + subjonctif.'],
  ],
  'G-SUBJ-04': [
    ['Je ne pense pas que ce ___ une bonne idée.', ['soit', 'est', 'sera'], 'Ne pas penser que + subjonctif.'],
    ['Je suis sûr qu’il ___ raison.', ['a', 'ait', 'aie'], 'Certainty: indicative.'],
    ['Il est possible que le vol ___ annulé.', ['soit', 'est', 'sera'], 'Il est possible que + subjonctif.'],
  ],
  'G-SUBJ-05': [
    ['Bien qu’il ___ malade, il travaille.', ['soit', 'est', 'était'], 'Bien que + subjonctif.'],
    ['Je t’envoie le plan pour que tu ___ trouver.', ['puisses', 'peux', 'pourras'], 'Pour que + subjonctif.'],
    ['Rentrons avant qu’il ne ___ nuit.', ['fasse', 'fait', 'fera'], 'Avant que + subjonctif.'],
  ],
  'G-SUBJ-06': [
    ['Lisez le contrat avant ___.', ['de signer', 'que vous signez', 'signer'], 'Same subject: avant de + infinitive.'],
    ['Je suis heureux ___ ici.', ['d’être', 'que je sois', 'être'], 'Same subject: de + infinitive.'],
    ['Elle téléphone pour ___ un rendez-vous.', ['prendre', 'qu’elle prenne', 'de prendre'], 'Same subject: pour + infinitive.'],
  ],
  'G-PREP-01': [
    ['Le prix dépend ___ la saison.', ['de', 'sur', 'à'], 'Dépendre de.'],
    ['Je cherche ___ depuis un mois.', ['un emploi', 'pour un emploi', 'à un emploi'], 'Chercher takes no preposition.'],
    ['Elle s’intéresse ___ la politique.', ['à', 'en', 'dans'], 'S’intéresser à.'],
  ],
  'G-PREP-02': [
    ['Nous avons décidé ___ déménager.', ['de', 'à', '—'], 'Décider de + infinitive.'],
    ['Il a réussi ___ obtenir son permis.', ['à', 'de', 'pour'], 'Réussir à + infinitive.'],
    ['J’ai oublié ___ fermer la fenêtre.', ['de', 'à', 'pour'], 'Oublier de + infinitive.'],
  ],
  'G-PREP-03': [
    ['Je vais au travail ___ vélo.', ['à', 'en', 'dans'], 'You sit on it: à vélo.'],
    ['Ils sont venus ___ train.', ['en', 'à', 'sur'], 'You sit inside: en train.'],
    ['L’école est à dix minutes ___ pied.', ['à', 'en', 'de'], 'On foot: à pied.'],
  ],
  'G-PREP-04': [
    ['Le cours commence ___ deux semaines.', ['dans', 'en', 'pour'], 'Delay from now: dans.'],
    ['J’ai lu ce livre ___ deux jours.', ['en', 'dans', 'il y a'], 'Time taken: en.'],
    ['Le festival a lieu ___ printemps.', ['au', 'en', 'dans'], 'En été, en automne, en hiver, but au printemps.'],
  ],
  'G-PREP-05': [
    ['J’ai rendez-vous ___ le dentiste à 15 h.', ['chez', 'à', 'au'], 'Chez + a person.'],
    ['Je l’ai lu ___ le journal.', ['dans', 'sur', 'à'], 'Dans le journal, but sur Internet.'],
    ['Elle s’entraîne trois fois ___ semaine.', ['par', 'dans', 'pour'], 'How often: par semaine.'],
  ],
  'G-NEG-01': [
    ['Je ___ la lettre.', ['n’ai pas reçu', 'n’ai reçu pas', 'ai ne pas reçu'], 'Ne… pas goes around avoir.'],
    ['Merci de ___ dans l’immeuble.', ['ne pas fumer', 'ne fumer pas', 'pas fumer'], 'Before an infinitive: ne pas together.'],
    ['Il ___ venir ce soir.', ['ne peut pas', 'ne peut venir pas', 'pas peut'], 'Around the conjugated verb.'],
  ],
  'G-NEG-02': [
    ['Avant, je fumais. Maintenant, je ne fume ___.', ['plus', 'pas encore', 'jamais plus que'], 'No longer: ne… plus.'],
    ['Il est nouveau : il ne connaît ___ ici.', ['personne', 'rien personne', 'aucun'], 'Nobody: ne… personne.'],
    ['Nous n’avons eu ___ réponse.', ['aucune', 'aucun', 'pas de'], 'Aucune agrees with réponse (feminine).'],
  ],
  'G-QUEST-01': [
    ['Quand ___ le cours commence ?', ['est-ce que', 'que', 'est-ce'], 'Question word + est-ce que + subject + verb.'],
    ['Y ___ un ascenseur dans l’immeuble ?', ['a-t-il', 'a-il', 'il a'], 'Between two vowels, add -t-.'],
    ['À un agent municipal : « ___ m’aider, s’il vous plaît ? »', ['Pourriez-vous', 'Tu peux', 'Vous pourrez'], 'Formal and polite: inversion + conditional.'],
  ],
  'G-QUEST-02': [
    ['___ est votre date de naissance ?', ['Quelle', 'Qu’est-ce que', 'Quel'], 'Quel + être, agreeing with date (feminine).'],
    ['___ se passe ici ?', ['Qu’est-ce qui', 'Qu’est-ce que', 'Quoi'], 'What, as the subject: qu’est-ce qui.'],
    ['Voici deux forfaits. ___ préférez-vous ?', ['Lequel', 'Quel', 'Laquelle'], 'Replaces quel forfait: lequel.'],
  ],
  'G-REL-01': [
    ['La dame ___ habite au-dessus est infirmière.', ['qui', 'que', 'dont'], 'Subject of habite: qui.'],
    ['Le film ___ nous avons vu était excellent.', ['que', 'qui', 'où'], 'Object of avons vu: que.'],
    ['C’est un quartier ___ attire les jeunes familles.', ['qui', 'que', 'où'], 'Subject of attire: qui.'],
  ],
  'G-REL-02': [
    ['C’est le livre ___ je t’ai parlé.', ['dont', 'que', 'qui'], 'Parler de: dont.'],
    ['La ville ___ je suis né est petite.', ['où', 'que', 'dont'], 'A place: où.'],
    ['Voici les documents ___ vous avez besoin.', ['dont', 'que', 'où'], 'Avoir besoin de: dont.'],
  ],
  'G-REL-03': [
    ['La raison pour ___ je vous écris est simple.', ['laquelle', 'lequel', 'que'], 'Pour + la raison (feminine): laquelle.'],
    ['Le projet ___ je participe avance bien.', ['auquel', 'lequel', 'que'], 'Participer à + lequel = auquel.'],
    ['La collègue avec ___ je travaille parle trois langues.', ['qui', 'laquelle que', 'dont'], 'For a person after a preposition: qui.'],
  ],
  'G-REL-04': [
    ['___ me plaît ici, c’est le calme.', ['Ce qui', 'Ce que', 'Ce dont'], 'Subject of plaît: ce qui.'],
    ['Dis-moi ___ tu penses.', ['ce que', 'ce qui', 'que'], 'Object of penses: ce que.'],
    ['Prends seulement ___ tu as besoin.', ['ce dont', 'ce que', 'ce qui'], 'Avoir besoin de: ce dont.'],
  ],
  'G-CONN-01': [
    ['___ ton aide, j’ai trouvé un logement.', ['Grâce à', 'À cause de', 'Parce que'], 'A good cause: grâce à.'],
    ['Le vol est annulé ___ la tempête.', ['à cause de', 'grâce à', 'parce que'], 'A bad cause + noun: à cause de.'],
    ['___ il était tard, nous avons pris un taxi.', ['Comme', 'Car', 'À cause de'], 'At the start of the sentence: comme.'],
  ],
  'G-CONN-02': [
    ['Le métro était en panne, ___ je suis en retard.', ['c’est pourquoi', 'parce que', 'puisque'], 'It gives the result: c’est pourquoi.'],
    ['Il y avait ___ de bruit que je n’ai pas dormi.', ['tellement', 'très', 'si bien'], 'Tellement de… que.'],
    ['Dans une lettre officielle : « ___, nous demandons un remboursement. »', ['Par conséquent', 'Du coup', 'Alors là'], 'Formal: par conséquent.'],
  ],
  'G-CONN-03': [
    ['___ la pluie, le concert a eu lieu.', ['Malgré', 'Bien que', 'Même si'], 'Malgré + noun.'],
    ['Même s’il ___ fatigué, il continue.', ['est', 'soit', 'serait'], 'Même si + indicative.'],
    ['Il gagne bien sa vie ; ___, il n’est pas heureux.', ['pourtant', 'donc', 'car'], 'A contrast: pourtant.'],
  ],
  'G-CONN-04': [
    ['D’une part, c’est rapide ; ___, c’est gratuit.', ['d’autre part', 'd’abord', 'pourtant'], 'D’une part… d’autre part.'],
    ['Ce cours est utile. ___, il est gratuit.', ['De plus', 'Pourtant', 'Enfin bref'], 'Adding an argument: de plus.'],
    ['Pour finir une opinion à l’écrit : « ___, je suis favorable à ce projet. »', ['En conclusion', 'D’abord', 'Ensuite'], 'To close a text: en conclusion.'],
  ],
  'G-CONN-05': [
    ['J’économise ___ acheter une voiture.', ['pour', 'pour que', 'parce que'], 'Same subject: pour + infinitive.'],
    ['Parle plus fort pour que tout le monde ___.', ['entende', 'entend', 'entendre'], 'Pour que + subjonctif.'],
    ['Nous écrivons au maire ___ demander un nouveau parc.', ['afin de', 'afin que', 'à fin'], 'Afin de + infinitive.'],
  ],
  'G-CONN-06': [
    ['Je viendrai à condition que tu ___ aussi.', ['viennes', 'viens', 'viendras'], 'À condition que + subjonctif.'],
    ['Prends un parapluie au cas où il ___.', ['pleuvrait', 'pleuve', 'pleut'], 'Au cas où + conditional.'],
    ['Dépêche-toi, ___ nous allons rater le bus.', ['sinon', 'à condition', 'en cas de'], 'Or else: sinon.'],
  ],
  'G-PASSIF-01': [
    ['La loi a été ___ hier.', ['adoptée', 'adopté', 'adopter'], 'The participle agrees with la loi.'],
    ['Ce pont ___ en 1930.', ['a été construit', 'a construit', 'est construire'], 'Être in the past + participle.'],
    ['L’article a été écrit ___ une étudiante.', ['par', 'de', 'avec'], 'The doer comes after par.'],
  ],
  'G-INDIRECT-01': [
    ['« Je suis malade. » → Il a dit qu’il ___ malade.', ['était', 'est', 'serait'], 'Present → imparfait.'],
    ['« Je viendrai. » → Elle a dit qu’elle ___.', ['viendrait', 'viendra', 'venait'], 'Future → conditional.'],
    ['« J’ai fini. » → Il a dit qu’il ___ fini.', ['avait', 'a', 'aurait'], 'Passé composé → plus-que-parfait.'],
  ],
  'G-GERONDIF-01': [
    ['Il écoute la radio en ___.', ['conduisant', 'conduire', 'conduit'], 'En + verb in -ant.'],
    ['On apprend une langue ___.', ['en pratiquant', 'pour pratiquant', 'en pratiquer'], 'How it is done: en + -ant.'],
    ['Je me suis blessé en ___ du sport.', ['faisant', 'fesant', 'faire'], 'Nous faisons → en faisant.'],
  ],
  'G-IMPER-01': [
    ['À un ami : « ___ la porte, s’il te plaît. »', ['Ferme', 'Fermes', 'Fermez'], '-er verbs drop the -s with tu.'],
    ['Ce livre est à moi. ___ !', ['Rends-le-moi', 'Rends-moi-le', 'Me le rends'], 'After the verb: le, then moi.'],
    ['N’___ pas peur.', ['aie', 'as', 'ait'], 'Avoir → aie.'],
  ],
  'G-OPINION-01': [
    ['___, le télétravail est une bonne chose.', ['À mon avis', 'À mon opinion', 'Dans mon avis'], 'À mon avis, never « à mon opinion ».'],
    ['Je trouve que cette mesure ___ utile.', ['est', 'soit', 'serais'], 'Trouver que + indicative.'],
    ['Je ne pense pas que ce projet ___ réaliste.', ['soit', 'est', 'sera'], 'Ne pas penser que + subjonctif.'],
  ],
  'G-CEST-01': [
    ['___ une excellente idée !', ['C’est', 'Elle est', 'Il est'], 'C’est + determiner + noun.'],
    ['Mon frère ? ___ ingénieur.', ['Il est', 'C’est', 'Il est un'], 'Profession without article: il est.'],
    ['Apprendre le français, ___ utile.', ['c’est', 'il est', 'elle est'], 'About a whole idea: c’est.'],
  ],
  'G-MISE-01': [
    ['C’est le bruit ___ me dérange.', ['qui', 'que', 'dont'], 'Subject of dérange: c’est… qui.'],
    ['C’est à Montréal ___ nous nous sommes rencontrés.', ['que', 'où que', 'qui'], 'To highlight a place: c’est… que.'],
    ['Ce que je préfère, ___ la nature.', ['c’est', 'il est', 'qui est'], 'Ce que…, c’est…'],
  ],
  'G-NOMIN-01': [
    ['Les prix augmentent. → ___ des prix', ['L’augmentation', 'L’augmentement', 'L’augmentage'], 'Augmenter → l’augmentation.'],
    ['Le gouvernement réduit les taxes. → ___ des taxes', ['La réduction', 'Le réduisement', 'La réduisation'], 'Réduire → la réduction.'],
    ['Le magasin ferme en juin. → ___ du magasin en juin', ['La fermeture', 'Le fermement', 'La fermation'], 'Fermer → la fermeture.'],
  ],
  'G-REGISTRE-01': [
    ['À votre propriétaire : « Pourriez-vous ___ réparer le chauffage ? »', ['faire', 'faites', 'fais'], 'Stay with vous, then the infinitive.'],
    ['Dans une lettre officielle, on commence par :', ['Madame, Monsieur,', 'Salut !', 'Coucou tout le monde,'], 'Formal opening.'],
    ['À un ami : « Est-ce que ___ libre samedi ? »', ['tu es', 'vous êtes', 'tu est'], 'With a friend: tu.'],
  ],
  'G-ACCENT-01': [
    ['Elle travaille ___ Gatineau.', ['à', 'a'], 'Preposition: à. You cannot say « avait » here.'],
    ['___ as-tu mis les clés ?', ['Où', 'Ou'], 'Where: où, with an accent.'],
    ['Tu préfères le thé ___ le café ?', ['ou', 'où'], 'Or: ou, without an accent.'],
  ],
  'G-ORTHO-01': [
    ['Il ___ oublié son sac.', ['a', 'à'], '« Il avait oublié » works, so it is the verb: a.'],
    ['Les voisins ___ très gentils.', ['sont', 'son'], '« Étaient » works: sont.'],
    ['___ m’a dit qu’ils avaient fini.', ['On', 'Ont'], '« Avaient » does not work: on.'],
  ],
  'G-ORTHO-02': [
    ['Je dois ___ mon médecin.', ['appeler', 'appelé', 'appelez'], 'Second verb, like « vendre »: -er.'],
    ['Nous avons ___ toute la nuit.', ['travaillé', 'travailler', 'travaillez'], 'After avoir, like « vendu »: -é.'],
    ['Si vous ___ avant midi, c’est gratuit.', ['réservez', 'réserver', 'réservé'], 'With vous: -ez.'],
  ],
  'G-ORTHO-03': [
    ['Je me demande ___ viendra.', ['s’il', 'si il', 'si’l'], 'Si drops its -i before il.'],
    ['Nous avons mangé ___ haricots verts.', ['des', 'd’', 'de l’'], 'The h of haricot blocks the elision.'],
    ['Elle travaille à ___.', ['l’hôpital', 'le hôpital', 'la hôpital'], 'Silent h: l’hôpital.'],
  ],
};

export const DRILLS: Drill[] = Object.entries(D).flatMap(([ruleId, rows]) =>
  rows.map(([prompt, choices, note], index) => ({ ruleId, index, prompt, choices, note })),
);

export const drillsFor = (ruleId: string) => DRILLS.filter((d) => d.ruleId === ruleId);
export const drillAt = (ruleId: string, index: number) => DRILLS.find((d) => d.ruleId === ruleId && d.index === index);
