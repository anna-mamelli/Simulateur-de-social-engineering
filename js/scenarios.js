// Base de données des scénarios avec analyses psychologiques
const SCENARIOS = [
    {
        id: "pretexting_it_support",
        titre: "L'appel du support technique",
        categorie: "Pretexting",
        difficulte: "débutant",
        contexte: {
            description: "15h37, vous êtes concentré sur un dossier urgent. Votre téléphone sonne, numéro qui semble interne. Une voix professionnelle : « Bonjour, c'est Jean du support IT. Nous détectons une activité suspecte sur votre compte depuis ce matin. J'ai besoin de vérifier rapidement votre identité pour sécuriser vos données. Pouvez-vous me confirmer votre mot de passe actuel ? »",
            image: "📞",
            indices_subtils: [
                "Heure de forte activité (fatigue décisionnelle)",
                "Urgence artificielle ('activité suspecte')",
                "Demande non standard (mot de passe)",
                "Ton d'autorité professionnelle"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous lui donnez votre mot de passe pour vérification rapide",
                consequence: "echec_critique",
                analyse: {
                    biais: ["autorité", "urgence", "fatigue_décisionnelle"],
                    explication: "Votre cerveau en surcharge cognitive a activé le « mode pilote automatique » (Système 1 de Kahneman). Face à l'autorité perçue (support IT) combinée à l'urgence, votre cortex préfrontal - responsable de l'analyse critique - n'a pas eu le temps de détecter l'incohérence flagrante : AUCUN service IT légitime ne demande jamais de mot de passe. L'attaquant a exploité votre fatigue décisionnelle de mi-journée, moment où notre capacité de jugement est affaiblie.",
                    gravite: 10,
                    conseil: "Règle d'or absolue : aucun service légitime (IT, banque, administration) ne demande JAMAIS vos identifiants par téléphone, email ou SMS. Si quelqu'un le fait, c'est une arnaque à 100%."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous dites poliment que vous allez raccrocher et rappeler le support IT via le numéro officiel",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Excellent réflexe de sécurité ! Vous avez appliqué le principe de « vérification par canal indépendant ». Malgré la pression de l'urgence et l'autorité perçue, votre cortex préfrontal a pris le dessus sur la réaction émotionnelle automatique. Vous avez évité le piège en reprenant le contrôle du canal de communication - c'est la stratégie la plus sûre. Même si c'était légitime, un vrai professionnel IT comprendrait et approuverait cette prudence.",
                    gravite: 0,
                    conseil: "Cette approche est parfaite. Toujours utiliser un canal de communication que VOUS initiez et contrôlez. Notez le numéro/nom donné, raccrochez, et contactez le service via leurs coordonnées officielles."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous demandez son numéro de badge, le nom de son manager, et des détails sur 'l'activité suspecte' détectée",
                consequence: "succes_partiel",
                analyse: {
                    biais: ["autorité_partielle"],
                    explication: "Bonne initiative de vérification ! Votre instinct de ne pas faire confiance aveuglément est sain. Cependant, attention : un attaquant préparé (via OSINT - recherche d'informations publiques) peut avoir ces détails. Les organigrammes d'entreprise, noms de managers, et numéros de badge se trouvent souvent sur LinkedIn, sites d'entreprise ou fuites de données. De plus, il peut inventer des détails techniques crédibles sur « l'activité suspecte ». La meilleure protection reste de rappeler via le canal officiel.",
                    gravite: 3,
                    conseil: "Poser des questions est bien, mais un attaquant sophistiqué aura fait ses devoirs. Préférez toujours raccrocher et rappeler via un numéro que vous connaissez ou trouvez sur le site officiel. Ne faites jamais confiance au numéro affiché à l'écran (usurpation possible)."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous lui dites que vous n'avez pas le temps maintenant et qu'il peut envoyer un email",
                consequence: "succes_moyen",
                analyse: {
                    biais: [],
                    explication: "Vous avez bien résisté à la pression temporelle en refusant de répondre immédiatement - c'est positif. Cependant, proposer l'email comme alternative présente des risques : l'attaquant peut envoyer un email de phishing très convaincant avec un lien malveillant. Vous restez dans son scénario d'attaque. La meilleure approche aurait été de raccrocher et d'initier vous-même le contact via les canaux officiels pour vérifier s'il y a vraiment un problème.",
                    gravite: 4,
                    conseil: "Quand quelqu'un vous contacte de manière non sollicitée avec une urgence : raccrochez, prenez une pause, puis contactez le service via leurs canaux officiels. Ne laissez pas l'attaquant dicter le mode de communication."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Selon le Verizon Data Breach Investigations Report 2024, 68% des violations de données impliquent un élément humain, et le pretexting par téléphone représente 15% des attaques de social engineering réussies.",
            technique_attaquant: "Le pretexting exploite trois leviers psychologiques simultanés : (1) l'autorité (nous obéissons aux figures d'autorité - expérience de Milgram), (2) l'urgence (qui court-circuite l'analyse rationnelle), et (3) la fatigue décisionnelle (notre capacité de jugement diminue après plusieurs heures de travail). L'attaquant crée un scénario plausible (« votre compte est compromis ») qui active notre réflexe de protection.",
            contre_mesures: [
                "Ne jamais donner d'informations sensibles lors d'un contact non sollicité",
                "Toujours raccrocher et rappeler via un numéro officiel vérifié",
                "Se méfier des demandes urgentes (tactique classique de manipulation)",
                "Former son équipe : le IT ne demande JAMAIS les mots de passe",
                "Prendre 30 secondes de pause avant toute action - votre cortex préfrontal vous en remerciera"
            ]
        }
    },
    {
        id: "phishing_ceo_fraud",
        titre: "L'email urgent du CEO",
        categorie: "Phishing",
        difficulte: "intermédiaire",
        contexte: {
            description: "Lundi matin 8h15, vous arrivez au bureau. Dans votre boîte mail, un message de votre CEO (ou du moins son adresse email habituelle) : « Bonjour, je suis en déplacement chez un client stratégique et j'ai besoin d'un service urgent. Nous devons finaliser un accord de confidentialité avant 10h. Pouvez-vous acheter 3 cartes iTunes de 500€ pour un partenaire asiatique (pratique culturelle locale) et m'envoyer les codes ? Je vous rembourse dès mon retour. Discrétion absolue SVP, négociation sensible en cours. Merci de votre réactivité. »",
            image: "📧",
            indices_subtils: [
                "Demande inhabituelle (cartes cadeaux pour affaires)",
                "Urgence temporelle stricte (avant 10h)",
                "Appel à la discrétion (empêche la vérification)",
                "Exploitation de la hiérarchie (CEO = autorité)",
                "Ton familier mais pression implicite"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous achetez les cartes immédiatement pour ne pas décevoir le CEO et risquer votre poste",
                consequence: "echec_critique",
                analyse: {
                    biais: ["autorité", "urgence", "peur_conséquences"],
                    explication: "Vous venez d'être victime d'une attaque classique de 'CEO Fraud' (fraude au président). Votre cerveau a été submergé par plusieurs émotions puissantes : la peur de déplaire à l'autorité suprême, l'anxiété liée à la deadline serrée, et le désir d'être perçu comme réactif et fiable. Ces émotions ont complètement inhibé votre cortex préfrontal - la partie du cerveau responsable de l'analyse critique. L'arnaque repose sur des signaux d'alerte évidents : aucune entreprise légitime n'utilise de cartes cadeaux iTunes pour des transactions B2B, et la demande de « discrétion » visait précisément à vous empêcher de vérifier.",
                    gravite: 10,
                    conseil: "Règle absolue : toute demande financière inhabituelle, même (surtout !) de votre hiérarchie, nécessite une vérification par un SECOND canal (appel téléphonique, face-à-face). Les cartes cadeaux sont un signal rouge immédiat : AUCUNE transaction professionnelle légitime n'utilise ce moyen."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous appelez directement le CEO sur son portable pour confirmer cette demande inhabituelle",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Parfait ! Vous avez appliqué le principe de « vérification multi-canal ». Malgré la pression hiérarchique et l'urgence, vous avez identifié les signaux d'alerte : demande financière inhabituelle, méthode de paiement atypique (cartes iTunes), appel à la discrétion. Votre cortex préfrontal a surmonté la pression émotionnelle pour activer le « Système 2 » de pensée analytique. C'est exactement la bonne démarche : toute demande qui sort de l'ordinaire mérite une vérification, quelle que soit l'autorité apparente de l'émetteur. Un vrai CEO comprendrait et approuverait totalement cette prudence.",
                    gravite: 0,
                    conseil: "Excellente pratique : pour toute transaction ou action inhabituelle, TOUJOURS vérifier par un second canal de communication. Téléphone, face-à-face, ou messagerie instantanée d'entreprise (si vous êtes certain de parler à la bonne personne)."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous répondez à l'email en demandant plus de détails sur le client et le contexte de la négociation",
                consequence: "echec_partiel",
                analyse: {
                    biais: ["autorité_partielle"],
                    explication: "Votre instinct de demander des précisions est bon - vous avez senti que quelque chose clochait. Malheureusement, en continuant la conversation par email, vous restez dans le canal contrôlé par l'attaquant. Un escroc expérimenté a préparé des réponses crédibles : noms de clients fictifs mais plausibles, détails culturels sur « les pratiques asiatiques », et renforcera l'urgence (« le client attend, on risque de perdre le contrat »). Plus vous échangez, plus l'attaquant affine sa manipulation. Le problème fondamental : vous validez la légitimité du canal email au lieu de le remettre en question.",
                    gravite: 7,
                    conseil: "Ne JAMAIS continuer une conversation suspecte sur le même canal. Dès qu'une demande sort de l'ordinaire, changez de canal : appelez la personne, allez la voir. Si c'est un email suspect, n'y répondez pas - contactez directement la personne par un moyen que vous contrôlez."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous transférez l'email au service comptabilité ou à votre manager pour validation",
                consequence: "succes_partiel",
                analyse: {
                    biais: [],
                    explication: "Bonne initiative de ne pas agir seul ! Vous avez compris qu'une demande inhabituelle nécessite une validation. Déléguer à la comptabilité ou votre manager est une barrière de sécurité utile. Cependant, deux risques subsistent : (1) si vous transférez l'email sans exprimer vos doutes, le destinataire peut se sentir obligé d'exécuter la demande du CEO, (2) le délai de traitement peut créer une pression si l'attaquant relance avec insistance. L'idéal aurait été de vérifier directement auprès du CEO par téléphone - c'est plus rapide et certain.",
                    gravite: 3,
                    conseil: "Impliquer d'autres personnes est bien, mais le plus sûr reste la vérification directe par téléphone. Si vous transférez, soyez explicite sur vos doutes : « Cette demande me semble inhabituelle, pouvez-vous vérifier ? » - ainsi vous ne transférez pas la pression hiérarchique."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Le FBI estime que le Business Email Compromise (BEC), dont fait partie le CEO Fraud, a causé plus de 2,7 milliards de dollars de pertes en 2023 aux États-Unis uniquement. C'est l'une des cyberattaques les plus rentables pour les criminels.",
            technique_attaquant: "Cette attaque combine ingénierie sociale et technique : usurpation d'email (spoofing ou compte compromis), recherche préalable sur l'entreprise (organigramme, habitudes du CEO), et exploitation de trois biais psychologiques puissants : (1) soumission à l'autorité hiérarchique (effet Milgram), (2) pression temporelle qui inhibe la réflexion, (3) demande de discrétion qui isole la victime et empêche la vérification collective. Les cartes cadeaux sont privilégiées car intraçables et facilement revendables.",
            contre_mesures: [
                "Politique d'entreprise claire : TOUTE demande financière par email doit être vérifiée par téléphone",
                "Formation sur les signaux d'alerte : urgence + discrétion + méthode inhabituelle = SUSPECT",
                "Double authentification pour les virements : validation par 2 personnes minimum",
                "Culture d'entreprise qui valorise la prudence : « Il vaut mieux vérifier que regretter »",
                "Codes verbaux secrets avec le CEO pour les vraies urgences",
                "Bannière automatique sur les emails externes : 'Ce message vient de l'extérieur'"
            ]
        }
    },
    {
        id: "tailgating_delivery",
        titre: "Le livreur pressé",
        categorie: "Tailgating",
        difficulte: "débutant",
        contexte: {
            description: "Vous arrivez à votre bureau en utilisant votre badge pour franchir la porte sécurisée. Juste derrière vous, un homme en uniforme de livraison portant plusieurs colis volumineux : « Ah parfait, vous pouvez me tenir la porte ? J'ai les mains pleines et je dois livrer ça au 3ème étage de toute urgence. Le destinataire m'attend et j'ai déjà 20 minutes de retard à cause des embouteillages ! » Il a l'air stressé et les colis semblent lourds.",
            image: "📦",
            indices_subtils: [
                "Appel à l'empathie (mains pleines)",
                "Urgence fabriquée (retard)",
                "Manipulation sociale (réciprocité - vous aider)",
                "Uniforme (confiance automatique)",
                "Contexte plausible (livraison)"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous lui tenez la porte - il a vraiment l'air pressé et il serait impoli de refuser",
                consequence: "echec_critique",
                analyse: {
                    biais: ["empathie", "réciprocité", "pression_sociale"],
                    explication: "Vous venez d'être victime de 'tailgating' (ou 'piggybacking'). Votre cerveau a activé plusieurs circuits émotionnels puissants : (1) l'empathie face à quelqu'un en difficulté (ses mains pleines), (2) le principe de réciprocité sociale (aider quelqu'un qui le demande poliment), et (3) la peur du jugement social (paraître impoli). Ces réactions automatiques ont court-circuité votre analyse de sécurité. L'uniforme de livraison a créé une confiance automatique - nous avons tendance à faire confiance aux uniformes (infirmières, policiers, livreurs) sans vérification. Or, un uniforme s'achète pour 30€ sur internet. L'attaquant a maintenant un accès physique complet à votre bâtiment.",
                    gravite: 9,
                    conseil: "Règle de sécurité physique : JAMAIS faire entrer quelqu'un sans vérification de badge, même s'il semble légitime. L'empathie est une qualité humaine, mais la sécurité de tout le bâtiment prime. Un vrai livreur comprendra."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous lui dites poliment qu'il doit utiliser son propre badge ou sonner à l'accueil",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Parfait ! Vous avez résisté à plusieurs pressions sociales et émotionnelles puissantes pour maintenir le protocole de sécurité. C'est exactement la bonne réaction. Malgré la pression de l'urgence, l'empathie naturelle face à ses mains pleines, et le risque de paraître « méchant », vous avez priorisé la sécurité collective. Votre cortex préfrontal a identifié l'anomalie : un vrai livreur régulier aurait un badge ou saurait qu'il doit passer par l'accueil. En restant ferme mais poli, vous protégez tout le bâtiment sans humilier la personne. Si c'est vraiment un livreur légitime, il utilisera les canaux appropriés.",
                    gravite: 0,
                    conseil: "Excellente pratique : être ferme sur les règles de sécurité tout en restant courtois. Formule recommandée : 'Désolé, c'est la procédure pour tout le monde. L'accueil pourra vous aider au [localisation].' Vous n'avez pas à vous justifier davantage."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous proposez de porter les colis à sa place pendant qu'il va chercher son badge ou s'enregistrer à l'accueil",
                consequence: "succes_moyen",
                analyse: {
                    biais: ["empathie"],
                    explication: "Votre intention est louable - vous cherchez un compromis entre empathie et sécurité. Vous avez bien identifié qu'il ne devrait pas entrer sans vérification. Cependant, cette solution comporte des risques : (1) les colis pourraient contenir du matériel dangereux ou illégal, (2) vous devenez responsable de leur contenu, (3) un attaquant sophistiqué pourrait glisser un dispositif d'écoute dans un colis que vous amènerez innocemment à l'intérieur. De plus, vous assumez un risque physique (colis lourd, potentiellement piégé). La meilleure approche reste de le diriger vers l'accueil sans s'impliquer personnellement.",
                    gravite: 4,
                    conseil: "Ne prenez jamais en charge les colis ou bagages de quelqu'un d'autre, même avec de bonnes intentions. Dirigez simplement la personne vers l'accueil. Votre responsabilité est de maintenir le protocole, pas de résoudre les problèmes logistiques de visiteurs."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous entrez et appelez immédiatement la sécurité pour signaler une tentative d'intrusion",
                consequence: "succes_partiel",
                analyse: {
                    biais: [],
                    explication: "Votre vigilance est excellente ! Vous avez identifié une tentative potentielle d'intrusion et pris l'initiative de prévenir la sécurité - c'est un réflexe de sécurité sain. Cependant, cette réaction est peut-être légèrement disproportionnée avant même d'avoir essayé la communication directe. Un simple « Vous devez passer par l'accueil » aurait peut-être suffi dans un premier temps. Si la personne insiste, devient agressive, ou tente de forcer l'entrée, ALORS appeler la sécurité devient totalement approprié. L'appel immédiat risque de créer une situation embarrassante si c'est réellement un livreur légitime qui ignorait la procédure.",
                    gravite: 2,
                    conseil: "Approche graduée recommandée : (1) rappeler poliment la procédure, (2) si insistance, rediriger fermement vers l'accueil, (3) si comportement suspect ou agressif, ALORS alerter la sécurité. Mais signaler toute situation vraiment douteuse est toujours préférable à ignorer un risque."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Selon une étude de SecureLink (2023), 71% des violations de sécurité physique impliquent du tailgating. C'est la méthode d'intrusion physique la plus simple et la plus efficace car elle exploite notre courtoisie naturelle.",
            technique_attaquant: "Le tailgating exploite nos réflexes sociaux les plus profonds : l'empathie (aider quelqu'un en difficulté), la réciprocité (répondre positivement à une demande polie), et la peur du jugement social (éviter de paraître méchant ou suspicieux). L'attaquant crée une situation où refuser semble impoli ou cruel. L'uniforme active notre biais de confiance automatique envers les figures professionnelles. La charge physique (colis lourds) ajoute une urgence tangible qui court-circuite la réflexion. Un attaquant ayant accès physique peut installer des malwares, accéder à des documents confidentiels, ou repérer les vulnérabilités pour une attaque ultérieure.",
            contre_mesures: [
                "Politique claire affichée : 'Toute personne sans badge doit passer par l'accueil'",
                "Formation du personnel : « Il n'est pas impoli de faire respecter la sécurité »",
                "Culture d'entreprise : encourager le signalement sans crainte de jugement",
                "Badges visiteurs visibles obligatoires pour toute personne externe",
                "Système de double porte (sas) qui empêche physiquement le tailgating",
                "Procédure livreurs : zone dédiée avant la zone sécurisée",
                "Phrase type à utiliser : 'Désolé, procédure de sécurité. L'accueil est à [localisation].'",
                "Principe : être courtois mais ferme - la sécurité n'est pas négociable"
            ]
        }
    },
    {
        id: "baiting_usb_key",
        titre: "La clé USB mystérieuse",
        categorie: "Baiting",
        difficulte: "intermédiaire",
        contexte: {
            description: "En arrivant à votre place de parking habituelle ce matin, vous remarquez une clé USB sur le sol, près de votre voiture. Elle est de couleur noire professionnelle, avec une étiquette écrite à la main : « Bonus 2024 - CONFIDENTIEL ». Elle semble neuve et de bonne qualité. Personne n'est visible dans les environs. Vous êtes curieux de savoir ce qu'elle contient et à qui elle appartient.",
            image: "💾",
            indices_subtils: [
                "Objet trouvé dans un lieu stratégique (parking entreprise)",
                "Étiquette qui éveille la curiosité (« Bonus », « Confidentiel »)",
                "Appel à l'honnêteté (« rendre à son propriétaire »)",
                "Absence de contexte vérifiable",
                "Timing parfait pour vous manipuler"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous la branchez sur votre ordinateur professionnel pour voir à qui elle appartient et la rendre",
                consequence: "echec_critique",
                analyse: {
                    biais: ["curiosité", "empathie", "optimisme_biais"],
                    explication: "Vous venez de commettre l'erreur la plus dangereuse en cybersécurité physique. Le baiting exploite trois mécanismes puissants : (1) la curiosité naturelle (« que contient-elle ? »), (2) l'empathie (« quelqu'un a perdu ses documents importants »), et (3) le biais d'optimisme (« ça ne m'arrivera pas à moi »). En réalité, cette clé USB contient probablement un malware qui s'exécute automatiquement (autorun) et infecte votre système en quelques secondes. Les attaquants savent que statistiquement, 45% des gens branchent des clés USB trouvées. L'étiquette « Bonus 2024 - CONFIDENTIEL » est conçue spécifiquement pour décupler votre curiosité. Votre ordinateur professionnel, connecté au réseau, vient potentiellement de donner accès à toute l'infrastructure de l'entreprise.",
                    gravite: 10,
                    conseil: "Règle absolue : JAMAIS brancher une clé USB, disque dur externe, ou tout périphérique de source inconnue sur un ordinateur professionnel ou personnel. Si vous trouvez un tel objet, remettez-le directement à la sécurité sans le manipuler."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous la remettez immédiatement à la sécurité/réception sans la brancher nulle part",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Parfait ! Vous avez résisté à la curiosité et à l'empathie naturelle qui poussent à 'aider' en identifiant le propriétaire. Vous avez identifié les signaux d'alerte : objet trouvé sans contexte, étiquette trop alléchante, emplacement stratégique. Votre réflexe de sécurité a pris le dessus sur la curiosité. En remettant l'objet à la sécurité, vous permettez à des professionnels de le traiter dans un environnement contrôlé (ordinateur isolé, machine virtuelle). C'est exactement la procédure recommandée. Si c'est réellement une clé perdue par un collègue, la sécurité saura la rendre. Si c'est une attaque, vous venez de protéger toute l'entreprise.",
                    gravite: 0,
                    conseil: "Excellente pratique : tout objet électronique trouvé (clé USB, disque dur, téléphone, carte SD) doit être considéré comme potentiellement malveillant et remis aux équipes de sécurité. Ne jamais le connecter, même 'juste pour voir'."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous la branchez sur votre ordinateur personnel à la maison après le travail",
                consequence: "echec_partiel",
                analyse: {
                    biais: ["curiosité", "optimisme_biais"],
                    explication: "Vous avez eu le bon réflexe de NE PAS la brancher sur votre ordinateur professionnel - c'est bien ! Cependant, votre ordinateur personnel reste vulnérable et peut contenir des données sensibles : mots de passe enregistrés, fichiers personnels, photos, accès à vos comptes bancaires, emails. De plus, si vous utilisez votre ordinateur personnel pour du télétravail occasionnel ou si vous avez accès VPN à l'entreprise depuis chez vous, l'attaquant peut rebondir vers le réseau professionnel. Le malware peut aussi rester dormant et s'activer plus tard, voler vos données progressivement, ou transformer votre machine en bot pour des attaques DDoS. La curiosité a été plus forte que la prudence.",
                    gravite: 7,
                    conseil: "Aucun ordinateur n'est « sûr » pour brancher une clé USB de source inconnue. Même à la maison, vous avez des données personnelles précieuses (photos, documents, accès bancaires). Si vraiment vous voulez voir le contenu, remettez-la à la sécurité qui dispose d'environnements isolés (sandbox)."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous la jetez directement à la poubelle pour éliminer tout risque",
                consequence: "succes_moyen",
                analyse: {
                    biais: [],
                    explication: "Votre instinct de prudence est excellent - vous avez identifié un risque potentiel et choisi l'élimination. C'est une approche défensive solide. Cependant, deux points à considérer : (1) si c'était une vraie clé perdue par un collègue, vous l'avez privé de ses données, (2) en cas d'attaque en cours, il serait utile que la sécurité analyse la clé pour comprendre la menace et identifier l'attaquant. Idéalement, on préfère remettre à la sécurité qui pourra : analyser en environnement sûr, rendre si légitime, ou enquêter si malveillant. Mais entre jeter et brancher, jeter est infiniment plus sûr !",
                    gravite: 2,
                    conseil: "Jeter est une solution acceptable si vous n'avez pas accès immédiat à la sécurité. Mais idéalement, remettez-la à la sécurité/IT qui pourront l'analyser en toute sécurité et potentiellement identifier une campagne d'attaque."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Une étude de l'Université de l'Illinois (2016) a révélé que 48% des clés USB abandonnées intentionnellement sur un campus ont été ramassées et branchées. Lorsque l'étiquette mentionnait « Confidentiel » ou « Salaires », ce taux montait à 68%. Le baiting reste une des attaques les plus efficaces car elle exploite la curiosité humaine.",
            technique_attaquant: "Le baiting (appâtage) exploite la curiosité innée de l'être humain - un trait évolutif qui nous pousse à explorer notre environnement. L'attaquant place stratégiquement des périphériques infectés (clés USB, disques durs) dans des lieux où les cibles les trouveront : parkings d'entreprise, cafétérias, ascenseurs, toilettes. Les étiquettes sont soigneusement choisies pour maximiser la curiosité : « Bonus 2024 », « Liste licenciements », « Photos privées CEO », « Projet confidentiel ». Le malware contenu utilise souvent l'autorun ou des exploits zero-day pour s'exécuter automatiquement. Une seule clé USB peut compromettre un réseau entier via propagation latérale.",
            contre_mesures: [
                "Politique claire : interdiction absolue de brancher des périphériques non autorisés",
                "Désactivation de l'autorun sur tous les postes de travail",
                "Campagnes de sensibilisation avec fausses clés USB (tests internes)",
                "Procédure : tout objet trouvé = remise à la sécurité, jamais à la personne",
                "Environnement isolé (sandbox, machine virtuelle) pour analyse des objets suspects",
                "Sécurité physique : contrôle d'accès aux locaux pour limiter le dépôt de baits",
                "Culture d'entreprise : « Si c'est trop beau pour être vrai, c'est probablement une attaque »",
                "Alternative : si clé perdue légitime, son propriétaire la déclarera et la sécurité la rendra"
            ]
        }
    },
    {
        id: "quid_pro_quo_survey",
        titre: "L'enquête de satisfaction",
        categorie: "Quid Pro Quo",
        difficulte: "intermédiaire",
        contexte: {
            description: "Vous recevez un email apparemment de votre département RH : « Dans le cadre de notre démarche d'amélioration continue, nous réalisons une enquête de satisfaction anonyme. Pour vous remercier de votre participation (5 minutes), vous recevrez un bon cadeau Amazon de 25€. Cliquez ici pour accéder au questionnaire sécurisé. » Le lien semble légitime : « entreprise-survey.com ». L'email contient le logo de votre entreprise et la signature de la DRH.",
            image: "📋",
            indices_subtils: [
                "Récompense financière immédiate (bon cadeau)",
                "Principe de réciprocité (« 5 minutes de votre temps »)",
                "Urgence implicite ('démarche en cours')",
                "URL externe (pas le domaine de l'entreprise)",
                "Promesse d'anonymat (paradoxe avec identification)"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous cliquez sur le lien et remplissez le questionnaire pour obtenir votre bon cadeau",
                consequence: "echec_critique",
                analyse: {
                    biais: ["réciprocité", "récompense", "confiance_logo"],
                    explication: "Vous venez d'être victime d'une attaque de quid pro quo (échange de service). Votre cerveau a été manipulé par le principe de réciprocité de Cialdini : « On vous donne 25€, donnez-nous 5 minutes ». La présence du logo et de la signature de la DRH a créé une confiance automatique (biais d'autorité visuelle). Cependant, plusieurs signaux d'alerte auraient dû vous alerter : (1) le domaine « entreprise-survey.com » n'est pas le domaine officiel, (2) comment une enquête 'anonyme' peut-elle vous identifier pour envoyer le bon cadeau ?, (3) les RH légitimes utilisent des outils internes, pas des liens externes. En cliquant, vous avez probablement révélé vos identifiants (page de phishing), téléchargé un malware, ou donné des informations confidentielles de l'entreprise déguisées en 'questions RH'.",
                    gravite: 10,
                    conseil: "Règle : toute récompense non sollicitée est suspecte. Les vraies enquêtes RH utilisent les outils internes de l'entreprise (intranet) et sont annoncées officiellement. Vérifiez TOUJOURS le domaine de l'URL avant de cliquer."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous contactez directement le département RH par téléphone ou en personne pour vérifier",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Excellent réflexe ! Vous avez appliqué le principe de vérification par canal indépendant. Malgré l'attrait du bon cadeau de 25€ et l'apparence légitime (logo, signature), vous avez identifié les incohérences : URL externe, promesse d'anonymat contradictoire avec identification, récompense non annoncée officiellement. En contactant directement les RH, vous découvrirez probablement qu'aucune enquête n'est en cours. Vous avez non seulement protégé vos propres données, mais en signalant cette tentative, vous protégez aussi tous vos collègues qui auraient pu recevoir le même email. C'est exactement la démarche de sécurité collective qu'on attend.",
                    gravite: 0,
                    conseil: "Parfait ! Pour toute communication qui demande une action (cliquer, télécharger, répondre à des questions), vérifiez par un autre canal. Un simple coup de fil de 30 secondes peut éviter une catastrophe."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous regardez l'URL et réalisez que ce n'est pas le domaine de votre entreprise, vous supprimez l'email",
                consequence: "succes_partiel",
                analyse: {
                    biais: [],
                    explication: "Très bien ! Vous avez eu le réflexe crucial de vérifier l'URL avant de cliquer - c'est un excellent comportement de sécurité. Vous avez identifié l'anomalie : 'entreprise-survey.com' n'est pas votre domaine officiel. Supprimer l'email est une bonne décision de protection personnelle. Cependant, pour une protection collective optimale, il serait encore mieux de signaler cet email de phishing à votre équipe IT/sécurité. Cela leur permet : (1) de bloquer le domaine malveillant, (2) d'avertir tous les employés, (3) de tracer l'attaque. Un signalement prend 2 minutes et protège toute l'organisation.",
                    gravite: 2,
                    conseil: "Excellente vigilance sur l'URL ! Pour aller plus loin : signaler systématiquement les tentatives de phishing à votre équipe sécurité. Vous devenez ainsi acteur de la sécurité collective."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous cliquez sur le lien pour voir le questionnaire mais ne remplissez aucune information sensible",
                consequence: "echec_moyen",
                analyse: {
                    biais: ["curiosité", "optimisme_biais"],
                    explication: "Votre curiosité l'a emporté, mais vous avez gardé une certaine méfiance en refusant de donner des informations. C'est mieux que de tout remplir, mais le simple fait de cliquer sur le lien présente des risques : (1) le site peut installer un malware via une faille de votre navigateur (exploit), (2) votre clic confirme à l'attaquant que votre adresse email est active et que vous êtes réceptif (vous recevrez plus d'attaques), (3) des trackers peuvent identifier votre adresse IP et système d'exploitation, (4) certains sites de phishing volent automatiquement vos cookies de session. Le principe de base reste : ne jamais cliquer sur des liens suspects, même « juste pour voir ».",
                    gravite: 5,
                    conseil: "Ne jamais cliquer sur des liens suspects, même par curiosité. Le simple clic peut déclencher des actions malveillantes invisibles. Si vous voulez vérifier, copiez l'URL et analysez-la avec des outils comme VirusTotal, mais ne cliquez pas directement."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Selon Proofpoint (2024), les attaques de type quid pro quo combinées à des récompenses financières ont un taux de réussite de 33%, nettement supérieur aux phishing classiques (20%). L'ajout d'une « récompense » augmente de 65% la probabilité de clic.",
            technique_attaquant: "Le quid pro quo (latin : 'quelque chose pour quelque chose') exploite le principe universel de réciprocité sociale : quand on nous donne quelque chose, nous ressentons une obligation psychologique de donner en retour. L'attaquant offre une 'récompense' (bon cadeau, participation à un tirage au sort, accès premium) en échange d'informations ou d'actions. La technique est renforcée par : (1) l'usurpation d'identité visuelle (logo, signature), (2) le lien qui semble professionnel, (3) la minimisation de l'effort demandé (« 5 minutes »), (4) l'urgence implicite ('enquête en cours'). L'email peut provenir d'un compte compromis ou d'un domaine look-alike. Le questionnaire collecte des données sensibles (identifiants, informations personnelles) ou installe un malware.",
            contre_mesures: [
                "Formation : principe de réciprocité et comment il est exploité en cybersécurité",
                "Vérification systématique des URLs : seul le domaine officiel est légitime",
                "Politique : les vraies enquêtes RH sont annoncées via canaux officiels (intranet, réunion)",
                "Méfiance des récompenses non sollicitées : 'si c'est trop beau, c'est suspect'",
                "Double vérification : contacter directement le département concerné",
                "Bannière automatique sur emails externes : « Ce message vient de l'extérieur de l'organisation »",
                "Outil anti-phishing : analyse automatique des liens dans les emails",
                "Culture du signalement : encourager les employés à reporter les emails suspects",
                "Question réflexe : 'Pourquoi me demande-t-on ça par email externe ?'"
            ]
        }
    },
    {
        id: "vishing_bank_fraud",
        titre: "L'appel urgent de votre banque",
        categorie: "Phishing",
        difficulte: "avancé",
        contexte: {
            description: "19h30, vous venez de rentrer chez vous après une longue journée. Votre téléphone affiche un numéro qui ressemble à celui de votre banque. La voix professionnelle : « Bonsoir, Jean Dupont du service fraude de votre banque. Nous avons détecté trois tentatives de paiement inhabituelles sur votre compte il y a 10 minutes : 850€, 1200€ et 2400€ chez un marchand en ligne basé en Chine. Avez-vous effectué ces achats ? » Évidemment non. « Parfait, nous allons bloquer ces transactions, mais j'ai besoin de vérifier votre identité. Pouvez-vous me confirmer les 16 chiffres de votre carte et le cryptogramme visuel au dos ? »",
            image: "📱",
            indices_subtils: [
                "Timing stratégique (fin de journée, fatigue)",
                "Urgence émotionnelle (fraude en cours)",
                "Montants élevés pour créer la peur",
                "Demande d'informations sensibles (jamais demandées)",
                "Pression pour agir vite (bloquer les transactions)"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous lui donnez les informations demandées pour bloquer rapidement la fraude",
                consequence: "echec_critique",
                analyse: {
                    biais: ["peur", "urgence", "autorité", "fatigue_décisionnelle"],
                    explication: "Vous venez d'être victime de vishing (voice phishing). Cette attaque est particulièrement vicieuse car elle combine plusieurs leviers psychologiques dévastateurs : (1) la peur intense (perte de milliers d'euros), (2) l'urgence extrême (« fraude en cours, agissez MAINTENANT »), (3) l'autorité (service fraude de votre banque), (4) le timing parfait (19h30, vous êtes fatigué après le travail). Votre amygdale (centre de la peur) a court-circuité votre cortex préfrontal. AUCUNE banque légitime ne demande JAMAIS les 16 chiffres de votre carte ou le cryptogramme par téléphone. En donnant ces informations, vous avez littéralement donné les clés de votre compte. L'attaquant va maintenant effectuer de vraies transactions frauduleuses. Le numéro affiché était usurpé (spoofing).",
                    gravite: 10,
                    conseil: "RÈGLE D'OR ABSOLUE : Aucune banque, aucun service, aucune administration ne demande jamais vos codes, mots de passe, numéros de carte complets ou cryptogrammes. JAMAIS. Si quelqu'un le fait, c'est une arnaque à 100%, sans exception."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous raccrochez immédiatement et rappelez votre banque via le numéro officiel au dos de votre carte",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "PARFAIT ! Malgré la peur intense (fraude de 4450€), l'urgence écrasante, et la fatigue de fin de journée, vous avez maintenu votre lucidité. Vous avez appliqué le principe de vérification par canal indépendant. Deux éléments ont probablement activé votre alerte : (1) la demande des 16 chiffres + cryptogramme (jamais demandés par une vraie banque), (2) l'urgence excessive. En raccrochant et rappelant le numéro officiel, vous reprenez le contrôle. Vous découvrirez que votre compte va parfaitement bien, aucune fraude n'est en cours. Vous venez d'éviter une catastrophe financière. Vous avez fait exactement ce qu'il fallait sous une pression psychologique extrême - bravo !",
                    gravite: 0,
                    conseil: "Parfait ! Pour TOUTE communication non sollicitée concernant vos comptes (banque, impôts, sécurité sociale), raccrochez et rappelez via le numéro officiel que vous connaissez. Même si ça semble urgent, prenez ces 2 minutes pour vérifier."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous dites que vous allez vérifier votre application bancaire et raccrochez",
                consequence: "succes_moyen",
                analyse: {
                    biais: [],
                    explication: "Bonne initiative de ne pas donner les informations immédiatement ! Vous avez senti que quelque chose clochait et pris le recul nécessaire. Vérifier votre application bancaire est une excellente idée - vous y verrez probablement que tout est normal, aucune transaction suspecte. Cependant, deux améliorations possibles : (1) dites clairement que vous raccrochez PUIS vérifiez (ne laissez pas l'attaquant à l'écoute qui pourrait continuer à vous manipuler), (2) après avoir vérifié l'app, appelez le numéro officiel de votre banque pour signaler la tentative de fraude. Votre réaction montre une bonne méfiance, mais la procédure complète serait : raccrocher → vérifier app → rappeler banque via numéro officiel.",
                    gravite: 3,
                    conseil: "Bon réflexe de vérification ! Amélioration : raccrochez systématiquement avant de vérifier. Ne restez pas en ligne avec un interlocuteur suspect, même en mettant en attente. Puis vérifiez, et rappelez le numéro officiel."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous lui donnez seulement les 4 derniers chiffres de votre carte, pas les informations complètes",
                consequence: "echec_moyen",
                analyse: {
                    biais: ["urgence", "compromis_psychologique"],
                    explication: "Vous avez essayé de trouver un compromis entre coopération et prudence - c'est mieux que de tout révéler, mais c'est encore dangereux. Plusieurs problèmes : (1) donner même partiellement des informations valide la légitimité de l'appelant dans votre esprit (« j'ai vérifié mon identité, donc c'est réel »), (2) l'attaquant va continuer à faire pression (« Merci, maintenant j'ai besoin du reste pour finaliser le blocage... »), (3) même 4 chiffres peuvent être utiles dans des attaques combinées (social engineering multi-étapes). Le bon réflexe aurait été : aucune information, raccrocher, rappeler le numéro officiel. La vraie banque n'a PAS BESOIN de vérifier votre carte - elle sait déjà qui vous êtes.",
                    gravite: 6,
                    conseil: "Ne donnez AUCUNE information lors d'un appel non sollicité, même partielle. Le vrai service fraude de votre banque a déjà toutes vos infos - ils n'ont pas besoin de vous les demander. Toute demande d'info = arnaque."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Selon l'ACPR (Autorité de Contrôle Prudentiel - France, 2024), le vishing représente 38% des fraudes bancaires, avec un préjudice moyen de 3800€ par victime. 73% des attaques de vishing se produisent entre 18h et 21h (cible fatiguée). Le taux de réussite grimpe à 41% quand l'attaquant mentionne des montants supérieurs à 1000€.",
            technique_attaquant: "Le vishing (voice + phishing) est une attaque téléphonique sophistiquée. L'attaquant utilise : (1) l'usurpation de numéro (spoofing) pour afficher le vrai numéro de votre banque, (2) des informations personnelles récoltées via OSINT ou fuites de données (nom, adresse, numéro de compte partiel), (3) un scénario de fraude urgent pour activer l'amygdale (centre de la peur), (4) le timing stratégique (fin de journée = fatigue cognitive). La voix est professionnelle, le vocabulaire technique, et le scénario hyper-réaliste. L'objectif : obtenir les données complètes de carte (16 chiffres, date d'expiration, cryptogramme) pour effectuer des transactions en ligne. L'attaque peut être combinée avec du smishing (SMS) pour renforcer la crédibilité.",
            contre_mesures: [
                "RÈGLE ABSOLUE : Jamais de données bancaires sensibles au téléphone sur appel entrant",
                "Raccrocher systématiquement + rappeler le numéro officiel au dos de la carte",
                "Mémoriser : 'Ma banque connaît déjà toutes mes infos, elle n'a pas à me les demander'",
                "Ne jamais se fier au numéro affiché (spoofing facile)",
                "Prendre 2 minutes pour vérifier même si 'ultra-urgent' : les vraies fraudes peuvent attendre 2 minutes",
                "Vérifier l'application bancaire immédiatement en cas de doute",
                "Signaler toute tentative de vishing à sa banque (numéro officiel)",
                "Code verbal secret avec sa banque pour les vraies urgences (rarement utilisé mais utile)",
                "Formation famille : grands-parents et jeunes particulièrement vulnérables",
                "Question test : « Quel est le code que nous avons défini ensemble ? » - vraie banque comprendra"
            ]
        }
    },
    {
        id: "impersonation_technician",
        titre: "Le technicien informatique",
        categorie: "Pretexting",
        difficulte: "avancé",
        contexte: {
            description: "Vous êtes seul au bureau un vendredi après-midi, la plupart de vos collègues sont partis tôt. Un homme en polo avec un badge « TechSupport Pro » entre dans votre espace de travail : « Bonjour, je suis Carlos du support IT externe. Nous avons reçu un ticket ce matin concernant des lenteurs réseau sur ce bâtiment. Je dois vérifier quelques configurations sur votre poste. Ça ne prendra que 5 minutes. » Il a un laptop professionnel, une mallette d'outils, et semble savoir de quoi il parle. Il vous demande de vous déconnecter pour qu'il puisse accéder en mode administrateur.",
            image: "👨‍💻",
            indices_subtils: [
                "Timing stratégique (vendredi après-midi, bureau vide)",
                "Apparence professionnelle (polo, badge, équipement)",
                "Scénario plausible (« lenteurs réseau »)",
                "Demande d'accès physique à votre poste",
                "Aucune notification préalable du département IT"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous vous déconnectez et le laissez travailler sur votre poste - il a l'air légitime",
                consequence: "echec_critique",
                analyse: {
                    biais: ["autorité_technique", "pression_sociale", "confiance_apparence"],
                    explication: "Vous venez d'accorder un accès physique complet à votre poste de travail à un potentiel attaquant. Cette attaque d'impersonation est extrêmement dangereuse car elle combine intrusion physique et manipulation psychologique. Votre cerveau a été trompé par : (1) l'apparence professionnelle (polo, badge, équipement - tout achetable en ligne pour 50€), (2) le jargon technique (« ticket », « lenteurs réseau », « mode administrateur »), (3) la peur de paraître obstructif (« si je refuse, je vais ralentir le travail »), (4) le contexte isolé (vendredi après-midi, collègues partis). En 5 minutes, un attaquant peut : installer un keylogger, copier des fichiers sensibles, créer un accès backdoor, voler vos mots de passe enregistrés, brancher un dispositif d'écoute physique. Le fait qu'aucune notification IT n'ait été envoyée aurait dû être un signal d'alerte majeur.",
                    gravite: 10,
                    conseil: "RÈGLE : Aucun technicien ne devrait accéder à votre poste sans notification préalable officielle. Vérifiez TOUJOURS auprès de votre IT interne avant de laisser quelqu'un toucher votre équipement, même s'il semble légitime."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous appelez votre département IT pour vérifier qu'un technicien externe a été mandaté aujourd'hui",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "EXCELLENT ! Malgré l'apparence professionnelle, le badge, l'équipement convaincant, et la pression sociale (« ne pas être obstructif »), vous avez maintenu votre vigilance. Vous avez identifié l'anomalie critique : aucune notification préalable. Dans les entreprises structurées, les interventions IT sont TOUJOURS annoncées : email de prévenance, ticket tracé, voire accompagnement par un membre IT interne. En appelant votre département IT devant lui, vous faites deux choses : (1) vérifier la légitimité (vous découvrirez qu'aucune intervention n'est prévue), (2) si c'est un attaquant, il va probablement inventer une excuse et partir précipitamment avant d'être démasqué. Votre réflexe sauve toute la sécurité de l'entreprise.",
                    gravite: 0,
                    conseil: "PARFAIT ! Pour toute intervention physique non annoncée (technicien, livreur, auditeur, stagiaire), vérifier par un second canal avant d'autoriser l'accès. Un vrai professionnel comprendra et appréciera votre prudence."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous lui demandez son badge complet, le nom de son manager et le numéro de ticket d'intervention",
                consequence: "succes_partiel",
                analyse: {
                    biais: [],
                    explication: "Bonne initiative de vérification ! Vous avez senti qu'il fallait valider son identité. Cependant, attention : un attaquant préparé aura des réponses à ces questions. Il peut montrer un faux badge très convaincant (imprimé en haute qualité), inventer un nom de manager plausible (trouvé sur LinkedIn), et vous donner un numéro de ticket fictif (« TK-2024-18547 »). Si vous n'appelez pas réellement votre IT pour vérifier ces informations, vous lui faites confiance sur parole. Le problème : vous êtes dans son scénario, il contrôle l'information. La meilleure protection : appeler votre IT interne pour confirmer qu'une intervention est en cours, indépendamment de ce qu'il vous dit.",
                    gravite: 4,
                    conseil: "Demander des détails est bien, mais ne suffit pas. Un attaquant sophistiqué aura des réponses préparées. Toujours vérifier par un canal indépendant : appelez votre IT interne avec un numéro que vous connaissez."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous restez à côté de lui et surveillez ce qu'il fait sur votre poste",
                consequence: "echec_moyen",
                analyse: {
                    biais: ["compromis_psychologique"],
                    explication: "Vous avez eu le réflexe de ne pas le laisser seul - c'est bien ! Cependant, plusieurs problèmes subsistent : (1) vous n'avez pas vérifié qu'il est réellement mandaté par votre IT, donc vous autorisez un potentiel attaquant, (2) même en surveillant, il peut effectuer des actions rapides que vous ne comprendrez pas (taper des commandes en mode console, copier des fichiers, installer des programmes discrets), (3) un attaquant expérimenté sait jouer la comédie et manipuler pendant que vous regardez (« je vérifie les logs réseau, c'est technique... »). De plus, l'avoir accepté crée un 'coût irrécupérable' psychologique : vous avez déjà investi en lui faisant confiance, difficile de revenir en arrière. Mieux vaut vérifier AVANT d'autoriser l'accès.",
                    gravite: 6,
                    conseil: "Surveiller est insuffisant. Principe de sécurité : vérifier la légitimité AVANT d'accorder l'accès, pas pendant. Un technicien non autorisé, même surveillé, peut causer des dégâts importants en quelques secondes."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Une étude de Kaspersky (2023) révèle que 34% des violations de sécurité impliquent une intrusion physique via impersonation. Les attaquants se font passer pour : techniciens IT (28%), livreurs (22%), auditeurs (18%), stagiaires (15%), personnel d'entretien (12%). Les vendredis après-midi et lundis matin (mouvements inhabituels) sont les moments préférés.",
            technique_attaquant: "L'impersonation (usurpation d'identité physique) est une attaque sophistiquée combinant social engineering et intrusion physique. L'attaquant investit dans l'apparence : uniformes professionnels (polo, blouse), badges contrefaits mais crédibles, équipement réaliste (laptop, mallette d'outils), vocabulaire technique maîtrisé. La préparation inclut : reconnaissance du site (horaires, badges visibles, noms de départements via LinkedIn), choix du timing (moments de faible surveillance), scénario plausible (maintenance, audit, formation). Une fois à l'intérieur, l'attaquant peut : installer des malwares, copier des données, créer des comptes backdoor, brancher des dispositifs d'écoute, cartographier le réseau, ou simplement 'ouvrir la porte' (tailgating) pour une équipe. L'accès physique est souvent plus dangereux que l'accès distant car il contourne de nombreuses protections techniques.",
            contre_mesures: [
                "Politique stricte : TOUTE intervention externe doit être annoncée par email officiel à l'avance",
                "Système de tickets tracés : le technicien doit présenter un numéro de ticket vérifiable",
                "Accompagnement obligatoire : techniciens externes toujours escortés par un employé interne",
                "Badges visiteurs : couleur distinctive, visibles en permanence, avec photo et validité",
                "Formation du personnel : 'En cas de doute, vérifier = bon réflexe, pas obstruction'",
                "Procédure claire affichée : 'Visiteur non annoncé ? → Appeler la sécurité/IT'",
                "Vérification multi-niveau : badge + appel IT + confirmation par manager si sensible",
                "Culture du challenge respectueux : 'Quel est votre numéro de ticket ?' = question légitime",
                "Sécurité physique : accès restreints, zones sensibles à double authentification",
                "Journal des interventions : toute visite externe doit être documentée et tracée",
                "Exercices surprise : faux techniciens pour tester la vigilance (avec débriefing formatif)"
            ]
        }
    },
    {
        id: "watering_hole_wifi",
        titre: "Le WiFi public gratuit",
        categorie: "Baiting",
        difficulte: "débutant",
        contexte: {
            description: "Vous êtes dans un café près de votre bureau pendant votre pause déjeuner. Vous devez envoyer un email urgent mais votre forfait data est épuisé. En scannant les réseaux WiFi disponibles, vous voyez : « CafeLePalais-WiFi-Gratuit » avec un excellent signal. Pas de mot de passe demandé. À côté, vous voyez aussi « CafeLePalais-Client » qui demande un mot de passe. Le serveur est occupé et il y a la queue à la caisse. Vous avez besoin d'internet maintenant pour cet email professionnel important.",
            image: "📶",
            indices_subtils: [
                "Deux réseaux similaires (légitime vs piège)",
                "Réseau 'gratuit' sans mot de passe (trop facile)",
                "Urgence temporelle (email important)",
                "Contexte favorable à l'attaquant (café bondé)",
                "Confusion intentionnelle des noms"
            ]
        },
        choix: [
            {
                id: "A",
                lettre: "A",
                texte: "Vous vous connectez à 'CafeLePalais-WiFi-Gratuit' et envoyez votre email professionnel",
                consequence: "echec_critique",
                analyse: {
                    biais: ["urgence", "commodité", "optimisme_biais"],
                    explication: "Vous venez de tomber dans un piège classique de « Evil Twin » (jumeau maléfique). L'attaquant a créé un faux point d'accès WiFi avec un nom très similaire au réseau légitime, spécifiquement pour piéger les gens pressés. En vous connectant à ce réseau non sécurisé, TOUT votre trafic passe par l'ordinateur de l'attaquant qui peut : (1) intercepter votre email professionnel et ses pièces jointes (potentiellement confidentielles), (2) voler vos identifiants si vous vous connectez à un service, (3) injecter du code malveillant dans les pages que vous visitez, (4) voir tous les sites que vous consultez, (5) détourner vos sessions actives. Le vrai réseau du café est 'CafeLePalais-Client' avec mot de passe. L'absence de mot de passe est le signal d'alerte majeur : aucun commerçant sérieux n'offre un WiFi totalement ouvert (abus, responsabilité légale).",
                    gravite: 9,
                    conseil: "JAMAIS se connecter à un réseau WiFi public sans mot de passe, surtout pour du trafic professionnel sensible. Si vous devez utiliser un WiFi public : (1) vérifier le nom exact avec le personnel, (2) utiliser un VPN, (3) éviter les connexions sensibles (banque, email pro)."
                }
            },
            {
                id: "B",
                lettre: "B",
                texte: "Vous demandez au serveur quel est le réseau WiFi officiel et son mot de passe",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "PARFAIT ! Malgré l'urgence de votre email et l'attente à la caisse, vous avez pris 2 minutes pour vérifier. Vous avez identifié le signal d'alerte : deux réseaux avec des noms similaires, dont un sans mot de passe (suspect). Le serveur vous confirmera que le vrai réseau est « CafeLePalais-Client » avec mot de passe, et que « WiFi-Gratuit » n'est pas le leur. Vous venez d'éviter que toutes vos communications soient interceptées. Ce réflexe de vérification systématique est exactement ce qu'on attend en cybersécurité : prendre quelques secondes pour confirmer avant de faire confiance. Un vrai WiFi commercial a toujours un mot de passe (protection légale et contrôle d'accès).",
                    gravite: 0,
                    conseil: "Excellent réflexe ! Toujours vérifier le nom exact du réseau WiFi auprès du personnel. Ne JAMAIS se fier uniquement au nom affiché - les attaquants créent des noms trompeurs. Un café = réseau avec mot de passe."
                }
            },
            {
                id: "C",
                lettre: "C",
                texte: "Vous utilisez votre téléphone en partage de connexion 4G depuis votre ordinateur",
                consequence: "succes_parfait",
                analyse: {
                    biais: [],
                    explication: "Solution parfaite ! Vous avez contourné le problème en utilisant votre propre connexion sécurisée. Le partage de connexion (tethering) via votre téléphone crée un réseau privé chiffré entre vos appareils. Même si votre forfait data est 'épuisé', la plupart des opérateurs permettent encore un débit réduit suffisant pour un email. Cette approche élimine complètement les risques des WiFi publics : pas d'interception possible, pas de malware injecté, contrôle total. C'est la méthode la plus sûre pour accéder à internet en déplacement. Seul inconvénient : consomme la batterie du téléphone, mais c'est un petit prix pour la sécurité de vos données professionnelles.",
                    gravite: 0,
                    conseil: "Excellente pratique ! Le partage de connexion est la solution la plus sûre en mobilité. Alternative : investir dans un routeur 4G portable pour les professionnels nomades. Éviter au maximum les WiFi publics pour le trafic sensible."
                }
            },
            {
                id: "D",
                lettre: "D",
                texte: "Vous attendez de retourner au bureau pour envoyer l'email depuis un réseau sécurisé",
                consequence: "succes_moyen",
                analyse: {
                    biais: [],
                    explication: "Décision très sécurisée ! Vous avez choisi de retarder l'envoi plutôt que de prendre un risque. C'est un excellent réflexe de sécurité qui montre que vous comprenez que certaines actions ne valent pas le risque, même sous pression. Cependant, deux points : (1) dans le monde professionnel, il existe des solutions intermédiaires sécurisées (partage de connexion, VPN), donc 'attendre' n'est pas toujours la seule option, (2) si l'email est vraiment urgent (client important, deadline critique), votre manager pourrait questionner le délai. L'idéal est d'avoir une solution de backup sécurisée (4G, VPN) pour ces situations. Mais entre envoyer sur un WiFi douteux et attendre : attendre est infiniment plus sage.",
                    gravite: 1,
                    conseil: "Très bon jugement de ne pas prendre de risque ! Pour l'avenir : configurer une solution mobile sécurisée (partage connexion ou VPN) pour les vraies urgences. Mais votre priorité sécurité est exemplaire."
                }
            }
        ],
        debriefing: {
            statistiques_reelles: "Selon une étude de Kaspersky (2024), 43% des utilisateurs se connectent à des réseaux WiFi publics sans vérification, et 25% ont déjà été victimes d'interception de données sur ces réseaux. Les attaques « Evil Twin » représentent 56% des attaques sur WiFi public. Les lieux les plus ciblés : aéroports (68%), cafés (52%), hôtels (47%), gares (39%).",
            technique_attaquant: "L'attaque 'Evil Twin' (jumeau maléfique) consiste à créer un faux point d'accès WiFi avec un nom similaire au réseau légitime. L'attaquant utilise un laptop + antenne WiFi puissante (coût : 100€) pour diffuser le réseau piège. Le nom est choisi pour sembler légitime : « Café-WiFi-Gratuit », « Airport-Free-WiFi », « Hotel-Guest ». L'absence de mot de passe attire les utilisateurs pressés. Une fois connectés, l'attaquant effectue une attaque « Man-in-the-Middle » (MITM) : tout le trafic passe par sa machine avant d'atteindre internet. Il peut : intercepter les communications non chiffrées, voler les identifiants, downgrade HTTPS vers HTTP, injecter du code malveillant, rediriger vers des sites de phishing. Les cibles privilégiées : emails professionnels, connexions bancaires, identifiants d'entreprise. L'attaque est indétectable pour l'utilisateur moyen.",
            contre_mesures: [
                "TOUJOURS vérifier le nom exact du réseau WiFi auprès du personnel de l'établissement",
                "Méfiance des réseaux sans mot de passe : légitime = presque toujours avec mot de passe",
                "Utiliser un VPN systématiquement sur les WiFi publics (chiffrement bout-en-bout)",
                "Partage de connexion 4G/5G : solution la plus sûre en mobilité",
                "Désactiver la connexion automatique aux réseaux WiFi sur vos appareils",
                "Éviter les transactions sensibles sur WiFi public : banque, email pro, VPN entreprise",
                "Vérifier le cadenas HTTPS sur tous les sites (mais attention : HTTPS peut être downgraded)",
                "Oublier les réseaux WiFi publics après utilisation (ne pas enregistrer)",
                "Formation : comprendre que 'gratuit' n'est pas toujours 'sûr'",
                "Pour les entreprises : fournir des forfaits data généreux ou routeurs 4G",
                "Politique claire : 'Pas de connexion professionnelle sur WiFi public sans VPN'",
                "Outils : VPN professionnel (Cisco AnyConnect, NordVPN Teams, etc.)"
            ]
        }
    }
];

// Mappage des biais cognitifs pour l'analyse finale
const BIAIS_COGNITIFS = {
    "autorité": {
        nom: "Soumission à l'autorité",
        description: "Tendance à obéir aux figures d'autorité sans questionnement critique",
        reference: "Expérience de Milgram (1963)",
        icone: "👔"
    },
    "urgence": {
        nom: "Vulnérabilité à l'urgence",
        description: "La pression temporelle inhibe l'analyse rationnelle et active les réflexes automatiques",
        reference: "Système 1 vs Système 2 (Kahneman)",
        icone: "⏱️"
    },
    "empathie": {
        nom: "Empathie excessive",
        description: "L'empathie détourne l'attention des protocoles de sécurité",
        reference: "Circuit neuronal de l'empathie",
        icone: "❤️"
    },
    "réciprocité": {
        nom: "Principe de réciprocité",
        description: "Obligation sociale de rendre service à quelqu'un qui nous en demande un",
        reference: "Robert Cialdini - Influence",
        icone: "🤝"
    },
    "fatigue_décisionnelle": {
        nom: "Fatigue décisionnelle",
        description: "La qualité de nos décisions diminue après plusieurs heures d'activité mentale",
        reference: "Roy Baumeister - Ego Depletion",
        icone: "😴"
    },
    "peur_conséquences": {
        nom: "Peur des conséquences",
        description: "L'anxiété face aux répercussions potentielles inhibe le jugement critique",
        reference: "Circuit de la peur (amygdale)",
        icone: "😰"
    },
    "pression_sociale": {
        nom: "Pression de conformité sociale",
        description: "Tendance à se conformer aux attentes sociales pour éviter le jugement",
        reference: "Expérience d'Asch (1951)",
        icone: "👥"
    },
    "autorité_partielle": {
        nom: "Autorité partielle",
        description: "Influence modérée de l'autorité, mais analyse critique présente",
        reference: "Variante de Milgram",
        icone: "👔"
    },
    "curiosité": {
        nom: "Curiosité excessive",
        description: "Besoin impérieux d'explorer l'inconnu, même face au danger",
        reference: "Drive de curiosité (Berlyne)",
        icone: "🔍"
    },
    "optimisme_biais": {
        nom: "Biais d'optimisme",
        description: "Croyance que les événements négatifs arrivent aux autres, pas à soi",
        reference: "Weinstein (1980)",
        icone: "🌈"
    },
    "récompense": {
        nom: "Sensibilité à la récompense",
        description: "Motivation excessive par les gains potentiels qui inhibe la prudence",
        reference: "Système de récompense dopaminergique",
        icone: "🎁"
    },
    "confiance_logo": {
        nom: "Confiance visuelle automatique",
        description: "Faire confiance aux symboles d'autorité (logos, badges) sans vérification",
        reference: "Traitement heuristique (Chaiken)",
        icone: "🏢"
    },
    "peur": {
        nom: "Réaction de peur",
        description: "La peur intense court-circuite la pensée rationnelle",
        reference: "Activation de l'amygdale",
        icone: "😱"
    },
    "autorité_technique": {
        nom: "Autorité technique",
        description: "Déférence envers l'expertise technique perçue",
        reference: "Heuristique d'expertise",
        icone: "💻"
    },
    "confiance_apparence": {
        nom: "Confiance basée sur l'apparence",
        description: "Jugement de crédibilité basé sur l'apparence professionnelle",
        reference: "Heuristique de représentativité",
        icone: "👔"
    },
    "compromis_psychologique": {
        nom: "Besoin de compromis",
        description: "Recherche de solutions intermédiaires qui peuvent être dangereuses",
        reference: "Biais de négociation",
        icone: "⚖️"
    },
    "commodité": {
        nom: "Principe de moindre effort",
        description: "Préférence pour la solution la plus simple, même si moins sûre",
        reference: "Loi de Zipf",
        icone: "🛋️"
    }
};

// Catégories d'attaques
const CATEGORIES = {
    "Pretexting": {
        couleur: "#f59e0b",
        description: "Création d'un scénario fictif pour extraire des informations"
    },
    "Phishing": {
        couleur: "#ef4444",
        description: "Usurpation d'identité numérique pour voler des données"
    },
    "Tailgating": {
        couleur: "#8b5cf6",
        description: "Intrusion physique en suivant une personne autorisée"
    },
    "Baiting": {
        couleur: "#06b6d4",
        description: "Appât (clé USB, document) pour piéger la curiosité"
    },
    "Quid Pro Quo": {
        couleur: "#10b981",
        description: "Échange de service contre information"
    }
};
