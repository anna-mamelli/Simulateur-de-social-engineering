// Application principale - Gestion du simulateur de Social Engineering

class SocialEngineeringSimulator {
    constructor() {
        this.scenarios = SCENARIOS;
        this.currentScenarioIndex = 0;
        this.analysisEngine = new AnalysisEngine();
        this.currentPage = 'home';
    }

    // Initialiser l'application
    init() {
        this.showPage('home-page');
    }

    // Afficher une page
    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
        this.currentPage = pageId;
    }

    // Démarrer la simulation
    startSimulation() {
        this.currentScenarioIndex = 0;
        this.analysisEngine.reset();
        this.showScenario();
    }

    // Afficher un scénario
    showScenario() {
        const scenario = this.scenarios[this.currentScenarioIndex];
        
        // Mettre à jour la barre de progression
        const progress = ((this.currentScenarioIndex + 1) / this.scenarios.length) * 100;
        document.getElementById('progress-fill').style.width = progress + '%';
        document.getElementById('progress-text').textContent = 
            `Scénario ${this.currentScenarioIndex + 1}/${this.scenarios.length}`;

        // Remplir les informations du scénario
        document.getElementById('scenario-category').textContent = scenario.categorie;
        document.getElementById('scenario-category').style.backgroundColor = 
            CATEGORIES[scenario.categorie]?.couleur || '#666';
        
        document.getElementById('scenario-title').textContent = scenario.titre;
        document.getElementById('scenario-image').textContent = scenario.contexte.image;
        document.getElementById('scenario-description').textContent = scenario.contexte.description;

        // Indices subtils
        const cluesHTML = `
            <strong>🔍 Indices à surveiller :</strong>
            <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
                ${scenario.contexte.indices_subtils.map(indice => `<li>${indice}</li>`).join('')}
            </ul>
        `;
        document.getElementById('subtle-clues').innerHTML = cluesHTML;

        // Générer les boutons de choix
        const choicesContainer = document.getElementById('choices-container');
        choicesContainer.innerHTML = '';

        scenario.choix.forEach(choix => {
            const button = document.createElement('button');
            button.className = 'choice-btn';
            button.onclick = () => this.selectChoice(scenario.id, choix);
            
            button.innerHTML = `
                <span class="choice-letter">${choix.lettre}</span>
                <span>${choix.texte}</span>
            `;
            
            choicesContainer.appendChild(button);
        });

        this.showPage('scenario-page');
    }

    // Sélectionner un choix
    selectChoice(scenarioId, choiceData) {
        // Enregistrer la réponse
        this.analysisEngine.recordResponse(scenarioId, choiceData.id, choiceData);
        
        // Afficher l'analyse
        this.showAnalysis(scenarioId, choiceData);
    }

    // Afficher l'analyse d'un choix
    showAnalysis(scenarioId, choiceData) {
        const scenario = this.scenarios.find(s => s.id === scenarioId);
        
        // Définir l'icône et le titre selon la conséquence
        let resultIcon = '';
        let resultClass = '';
        let title = '';

        switch(choiceData.consequence) {
            case 'succes_parfait':
                resultIcon = '✅';
                resultClass = 'success';
                title = 'Excellente décision !';
                break;
            case 'succes_moyen':
                resultIcon = '👍';
                resultClass = 'success';
                title = 'Bonne décision';
                break;
            case 'succes_partiel':
                resultIcon = '⚠️';
                resultClass = 'warning';
                title = 'Décision acceptable';
                break;
            case 'echec_partiel':
                resultIcon = '⚠️';
                resultClass = 'warning';
                title = 'Décision risquée';
                break;
            case 'echec_critique':
                resultIcon = '❌';
                resultClass = 'danger';
                title = 'Décision dangereuse';
                break;
        }

        document.getElementById('result-icon').textContent = resultIcon;
        document.getElementById('result-icon').className = `result-icon ${resultClass}`;
        document.getElementById('analysis-title').textContent = title;

        // Explication psychologique
        document.getElementById('analysis-explanation').textContent = choiceData.analyse.explication;

        // Biais cognitifs
        const biasSection = document.getElementById('bias-section');
        if (choiceData.analyse.biais.length > 0) {
            biasSection.style.display = 'block';
            const biasList = document.getElementById('bias-list');
            biasList.innerHTML = '';
            
            choiceData.analyse.biais.forEach(biasKey => {
                const biasInfo = BIAIS_COGNITIFS[biasKey] || BIAIS_COGNITIFS[biasKey.replace('_partielle', '')];
                if (biasInfo) {
                    const tag = document.createElement('span');
                    tag.className = 'bias-tag';
                    tag.textContent = `${biasInfo.icone} ${biasInfo.nom}`;
                    biasList.appendChild(tag);
                }
            });
        } else {
            biasSection.style.display = 'none';
        }

        // Conseil
        document.getElementById('analysis-advice').textContent = choiceData.analyse.conseil;

        // Debriefing
        document.getElementById('debriefing-technique').innerHTML = 
            `<strong>Technique utilisée :</strong> ${scenario.debriefing.technique_attaquant}`;
        document.getElementById('debriefing-stats').innerHTML = 
            `<strong>Statistiques :</strong> ${scenario.debriefing.statistiques_reelles}`;

        // Bouton suivant
        const nextBtn = document.getElementById('next-btn');
        if (this.currentScenarioIndex < this.scenarios.length - 1) {
            nextBtn.textContent = 'Scénario suivant →';
        } else {
            nextBtn.textContent = 'Voir mon rapport complet';
        }

        this.showPage('analysis-page');
    }

    // Passer au scénario suivant
    nextScenario() {
        this.currentScenarioIndex++;
        
        if (this.currentScenarioIndex < this.scenarios.length) {
            this.showScenario();
        } else {
            this.showReport();
        }
    }

    // Afficher le rapport final
    showReport() {
        const score = this.analysisEngine.calculateOverallScore();
        const interpretation = this.analysisEngine.interpretScore(score);
        const vulnerabilities = this.analysisEngine.getTopVulnerabilities();
        const recommendations = this.analysisEngine.generateRecommendations();
        const radarData = this.analysisEngine.getRadarChartData();

        // Score global
        document.getElementById('overall-score').textContent = score;
        document.getElementById('score-interpretation').innerHTML = 
            `${interpretation.emoji} <strong>${interpretation.niveau}</strong><br>${interpretation.message}`;

        // Graphique radar
        const canvas = document.getElementById('radar-chart');
        canvas.width = 500;
        canvas.height = 500;
        drawRadarChart('radar-chart', radarData);

        // Liste des vulnérabilités
        const vulnList = document.getElementById('vulnerability-list');
        vulnList.innerHTML = '';
        
        if (vulnerabilities.length > 0) {
            vulnerabilities.forEach((vuln, index) => {
                const vulnItem = document.createElement('div');
                vulnItem.className = 'vulnerability-item';
                vulnItem.innerHTML = `
                    <h4>${vuln.icone} ${index + 1}. ${vuln.nom}</h4>
                    <p>${vuln.description}</p>
                    <p style="margin-top: 0.5rem; font-size: 0.9rem; opacity: 0.8;">
                        <em>Référence : ${vuln.reference}</em>
                    </p>
                `;
                vulnList.appendChild(vulnItem);
            });
        } else {
            vulnList.innerHTML = '<p style="text-align: center; color: #10b981;">✨ Aucune vulnérabilité significative détectée ! Excellent travail.</p>';
        }

        // Recommandations
        const recList = document.getElementById('recommendations-list');
        recList.innerHTML = '';
        
        recommendations.forEach((rec, index) => {
            const recItem = document.createElement('div');
            recItem.className = 'recommendation-item';
            
            const actionsHTML = rec.actions.map(action => `<li>${action}</li>`).join('');
            
            recItem.innerHTML = `
                <h4>${index + 1}. ${rec.titre}</h4>
                <p>${rec.description}</p>
                <ul style="margin-top: 0.8rem; padding-left: 1.5rem;">
                    ${actionsHTML}
                </ul>
            `;
            recList.appendChild(recItem);
        });

        this.showPage('report-page');
    }

    // Partager les résultats
    shareResults() {
        const score = this.analysisEngine.calculateOverallScore();
        const interpretation = this.analysisEngine.interpretScore(score);
        
        const shareText = `🎭 J'ai testé ma résistance au Social Engineering !\n\n` +
            `Score : ${score}/100 - ${interpretation.niveau}\n\n` +
            `${interpretation.message}\n\n` +
            `#Cybersécurité #SocialEngineering #Sécurité`;

        // Essayer de copier dans le presse-papier
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                alert('📋 Résultats copiés dans le presse-papier ! Vous pouvez les partager sur vos réseaux sociaux.');
            }).catch(() => {
                this.fallbackShare(shareText);
            });
        } else {
            this.fallbackShare(shareText);
        }
    }

    // Méthode de partage alternative
    fallbackShare(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        
        try {
            document.execCommand('copy');
            alert('📋 Résultats copiés ! Vous pouvez les partager.');
        } catch (err) {
            alert('Impossible de copier automatiquement. Voici votre texte :\n\n' + text);
        }
        
        document.body.removeChild(textarea);
    }

    // Recommencer la simulation
    restart() {
        this.startSimulation();
    }
}

// Initialiser l'application au chargement de la page
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new SocialEngineeringSimulator();
    app.init();
});
