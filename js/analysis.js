// Moteur d'analyse psychologique et génération de rapports

class AnalysisEngine {
    constructor() {
        this.userResponses = [];
        this.biasScores = {
            "autorité": 0,
            "urgence": 0,
            "empathie": 0,
            "réciprocité": 0,
            "fatigue_décisionnelle": 0,
            "peur_conséquences": 0,
            "pression_sociale": 0
        };
    }

    // Enregistrer une réponse utilisateur
    recordResponse(scenarioId, choiceId, choiceData) {
        this.userResponses.push({
            scenarioId,
            choiceId,
            gravite: choiceData.analyse.gravite,
            biais: choiceData.analyse.biais,
            consequence: choiceData.consequence
        });

        // Mettre à jour les scores de biais
        choiceData.analyse.biais.forEach(biais => {
            const biaisNormalized = biais.replace('_partielle', '').replace('_', '_');
            if (this.biasScores.hasOwnProperty(biaisNormalized)) {
                this.biasScores[biaisNormalized] += choiceData.analyse.gravite;
            }
        });
    }

    // Calculer le score global (0-100)
    calculateOverallScore() {
        if (this.userResponses.length === 0) return 100;

        const totalGravity = this.userResponses.reduce((sum, r) => sum + r.gravite, 0);
        const maxPossibleGravity = this.userResponses.length * 10;
        const score = Math.round(100 - (totalGravity / maxPossibleGravity * 100));
        
        return Math.max(0, Math.min(100, score));
    }

    // Interpréter le score
    interpretScore(score) {
        if (score >= 85) {
            return {
                niveau: "Excellent",
                emoji: "🛡️",
                message: "Vous démontrez une excellente résilience face aux attaques de social engineering. Votre vigilance et votre capacité d'analyse critique sont remarquables.",
                couleur: "#10b981"
            };
        } else if (score >= 70) {
            return {
                niveau: "Bon",
                emoji: "✅",
                message: "Vous avez une bonne sensibilité aux risques, mais quelques vulnérabilités subsistent. Avec un peu d'entraînement, vous serez excellemment protégé.",
                couleur: "#3b82f6"
            };
        } else if (score >= 50) {
            return {
                niveau: "Moyen",
                emoji: "⚠️",
                message: "Vous êtes vulnérable à plusieurs techniques de manipulation. Une formation approfondie est recommandée pour renforcer votre sécurité.",
                couleur: "#f59e0b"
            };
        } else {
            return {
                niveau: "À risque",
                emoji: "🚨",
                message: "Attention ! Vous présentez des vulnérabilités importantes face aux attaques de social engineering. Une formation urgente est nécessaire.",
                couleur: "#ef4444"
            };
        }
    }

    // Identifier les principales vulnérabilités
    getTopVulnerabilities() {
        // Trier les biais par score décroissant
        const sortedBias = Object.entries(this.biasScores)
            .sort((a, b) => b[1] - a[1])
            .filter(([_, score]) => score > 0)
            .slice(0, 3);

        return sortedBias.map(([biasKey, score]) => {
            const biasInfo = BIAIS_COGNITIFS[biasKey];
            return {
                biais: biasKey,
                nom: biasInfo.nom,
                icone: biasInfo.icone,
                score: score,
                description: biasInfo.description,
                reference: biasInfo.reference
            };
        });
    }

    // Générer des recommandations personnalisées
    generateRecommendations() {
        const vulnerabilities = this.getTopVulnerabilities();
        const recommendations = [];

        vulnerabilities.forEach(vuln => {
            let recommendation = {
                titre: "",
                description: "",
                actions: []
            };

            switch(vuln.biais) {
                case "autorité":
                    recommendation = {
                        titre: "Développer l'esprit critique face à l'autorité",
                        description: "Vous avez tendance à obéir aux figures d'autorité sans questionnement suffisant. Cette vulnérabilité est normale (expérience de Milgram) mais dangereuse en cybersécurité.",
                        actions: [
                            "Établir une règle personnelle : 'Toute demande inhabituelle nécessite une vérification, même de mon CEO'",
                            "Mémoriser cette phrase : 'Un vrai leader respectera ma prudence'",
                            "Pratique : Prendre 10 secondes pour réfléchir avant d'exécuter une demande urgente d'une autorité",
                            "Former votre équipe à questionner respectueusement les demandes suspectes"
                        ]
                    };
                    break;
                case "urgence":
                    recommendation = {
                        titre: "Maîtriser la pression temporelle",
                        description: "L'urgence court-circuite votre analyse critique. Les attaquants le savent et créent artificiellement des deadlines stressantes.",
                        actions: [
                            "Règle d'or : 'Plus c'est urgent, plus je dois ralentir'",
                            "Technique des 30 secondes : respirer profondément et compter jusqu'à 30 avant toute action urgente",
                            "Question réflexe : 'Pourquoi c'est si urgent maintenant ?'",
                            "Identifier les urgences fabriquées : vraies urgences = rares et vérifiables"
                        ]
                    };
                    break;
                case "empathie":
                    recommendation = {
                        titre: "Équilibrer empathie et vigilance",
                        description: "Votre empathie est une qualité humaine précieuse, mais elle peut être exploitée. Les attaquants créent des situations qui activent votre compassion.",
                        actions: [
                            "Principe : 'Je peux être empathique ET maintenir la sécurité'",
                            "Phrase type : 'Je comprends votre situation, mais la procédure est la même pour tous'",
                            "Se rappeler : aider quelqu'un à contourner la sécurité met en danger toute l'organisation",
                            "Alternative : offrir une aide conforme aux protocoles (diriger vers l'accueil, appeler le support)"
                        ]
                    };
                    break;
                case "réciprocité":
                    recommendation = {
                        titre: "Reconnaître la manipulation par réciprocité",
                        description: "Vous ressentez une obligation sociale de rendre service. Les attaquants exploitent ce principe (Cialdini) pour obtenir des faveurs.",
                        actions: [
                            "Conscience : 'Une demande polie n'est pas une obligation'",
                            "Question clé : 'Cette personne a-t-elle le droit de me demander ça ?'",
                            "Pratiquer le refus poli : 'Je ne peux pas vous aider avec ça, mais je peux [alternative sécurisée]'",
                            "Se rappeler : dire non à une demande inappropriée n'est pas impoli, c'est professionnel"
                        ]
                    };
                    break;
                case "fatigue_décisionnelle":
                    recommendation = {
                        titre: "Gérer votre charge cognitive",
                        description: "Votre vigilance diminue quand vous êtes fatigué mentalement. Les attaquants ciblent souvent les moments de forte activité.",
                        actions: [
                            "Identifier vos moments de vulnérabilité : milieu d'après-midi, fin de journée, après des réunions intenses",
                            "Technique : doubler la vigilance pendant ces périodes",
                            "Prendre des micro-pauses (5 min toutes les heures) pour recharger le cortex préfrontal",
                            "Pour les décisions importantes : attendre un moment de fraîcheur mentale si possible"
                        ]
                    };
                    break;
                case "peur_conséquences":
                    recommendation = {
                        titre: "Dépasser l'anxiété décisionnelle",
                        description: "La peur des répercussions (perdre votre emploi, décevoir) inhibe votre jugement. Les attaquants amplifient cette peur.",
                        actions: [
                            "Réalité : aucun employeur raisonnable ne punit la prudence en matière de sécurité",
                            "Phrase libératrice : 'Il vaut mieux vérifier et ralentir qu'agir et regretter'",
                            "Documenter vos décisions prudentes pour vous protéger",
                            "Cultiver la confiance : votre sécurité prime sur l'urgence perçue"
                        ]
                    };
                    break;
                case "pression_sociale":
                    recommendation = {
                        titre: "Résister à la pression de conformité",
                        description: "Vous êtes influencé par la peur du jugement social. Les attaquants créent des situations où refuser semble antisocial.",
                        actions: [
                            "Recadrage mental : 'Maintenir la sécurité est mon rôle, pas être populaire'",
                            "Pratique : s'entraîner à dire non poliment mais fermement",
                            "Comprendre : un vrai professionnel respectera vos protocoles de sécurité",
                            "Demander du soutien : impliquer un collègue ou manager si la pression est forte"
                        ]
                    };
                    break;
            }

            recommendations.push(recommendation);
        });

        // Recommandations générales
        recommendations.push({
            titre: "Pratiques de sécurité universelles",
            description: "Ces règles s'appliquent à toute situation potentiellement suspecte.",
            actions: [
                "Vérification multi-canal : toute demande inhabituelle doit être confirmée par un second moyen de communication",
                "Pause réflexive : prendre 30 secondes avant toute action urgente",
                "Signalement sans honte : si quelque chose semble suspect, le signaler (mieux vaut une fausse alerte qu'un incident)",
                "Formation continue : suivre des simulations régulières de phishing et social engineering",
                "Culture de sécurité : encourager la vigilance collective dans votre équipe"
            ]
        });

        return recommendations;
    }

    // Préparer les données pour le graphique radar
    getRadarChartData() {
        const maxScore = Math.max(...Object.values(this.biasScores), 1);
        
        return {
            labels: Object.keys(this.biasScores).map(key => {
                const biasInfo = BIAIS_COGNITIFS[key];
                return biasInfo ? biasInfo.nom : key;
            }),
            values: Object.values(this.biasScores).map(score => {
                // Normaliser sur 100
                return Math.round((score / maxScore) * 100);
            })
        };
    }

    // Générer des statistiques détaillées
    getDetailedStats() {
        const totalScenarios = this.userResponses.length;
        const perfectResponses = this.userResponses.filter(r => r.gravite === 0).length;
        const criticalFailures = this.userResponses.filter(r => r.gravite >= 9).length;
        
        return {
            totalScenarios,
            perfectResponses,
            criticalFailures,
            successRate: Math.round((perfectResponses / totalScenarios) * 100),
            averageGravity: Math.round(
                this.userResponses.reduce((sum, r) => sum + r.gravite, 0) / totalScenarios
            )
        };
    }

    // Réinitialiser l'analyse
    reset() {
        this.userResponses = [];
        this.biasScores = {
            "autorité": 0,
            "urgence": 0,
            "empathie": 0,
            "réciprocité": 0,
            "fatigue_décisionnelle": 0,
            "peur_conséquences": 0,
            "pression_sociale": 0
        };
    }
}

// Fonction pour dessiner le graphique radar (canvas)
function drawRadarChart(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 60;
    const numPoints = data.labels.length;

    // Nettoyer le canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dessiner les cercles de fond (grille)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, (radius / 5) * i, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Dessiner les axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < numPoints; i++) {
        const angle = (Math.PI * 2 / numPoints) * i - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Labels
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '12px Segoe UI';
        ctx.textAlign = 'center';
        const labelX = centerX + (radius + 30) * Math.cos(angle);
        const labelY = centerY + (radius + 30) * Math.sin(angle);
        
        // Diviser le texte si trop long
        const words = data.labels[i].split(' ');
        if (words.length > 2) {
            ctx.fillText(words.slice(0, 2).join(' '), labelX, labelY - 6);
            ctx.fillText(words.slice(2).join(' '), labelX, labelY + 8);
        } else {
            ctx.fillText(data.labels[i], labelX, labelY);
        }
    }

    // Dessiner les données utilisateur
    ctx.beginPath();
    ctx.strokeStyle = '#60a5fa';
    ctx.fillStyle = 'rgba(96, 165, 250, 0.3)';
    ctx.lineWidth = 3;

    for (let i = 0; i < numPoints; i++) {
        const angle = (Math.PI * 2 / numPoints) * i - Math.PI / 2;
        const value = data.values[i] / 100; // Normaliser
        const x = centerX + radius * value * Math.cos(angle);
        const y = centerY + radius * value * Math.sin(angle);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Points de données
    ctx.fillStyle = '#60a5fa';
    for (let i = 0; i < numPoints; i++) {
        const angle = (Math.PI * 2 / numPoints) * i - Math.PI / 2;
        const value = data.values[i] / 100;
        const x = centerX + radius * value * Math.cos(angle);
        const y = centerY + radius * value * Math.sin(angle);
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}
