function t(key) {
  return (TRANSLATIONS[currentLang] || TRANSLATIONS['en'])[key] || TRANSLATIONS['en'][key];
}

const PROJECTS = [

  {
    id: 3,
    title_fr: "Construire un SOC sur Homelab",
    title_en: "Building a SOC on a Homelab",
    category: "cybersécurité",
    date: "21/03/2026",
    image: "./assets/images/Splunk.jpg",
    icon: "",
    shortDesc_fr: "Détection d'intrusions en temps réel avec Elasticsearch, Python et IA locale.",
    shortDesc_en: "Real-time intrusion detection with Elasticsearch, Python and local AI.",
    intro_fr: "Quand on apprend la cybersécurité, on lit beaucoup de théorie sur les SOC. Mais comprendre vraiment comment un log SSH se transforme en alerte Discord en moins de quelques minutes, ça s'apprend en construisant la chaîne soi-même. Ce projet reproduit l'architecture complète d'un Security Operations Center sur une seule machine physique. Chaque composant a été installé, configuré et débogué manuellement.",
    intro_en: "When learning cybersecurity, you read a lot of theory about SOCs. But really understanding how an SSH log becomes a Discord alert in under a minute requires building the pipeline yourself. This project reproduces the complete architecture of a Security Operations Center on a single physical machine. Every component was installed, configured and debugged manually.",
    technologies: ["Proxmox VE", "Elasticsearch 8.x", "Kibana 8.x", "Filebeat 8.x", "Python 3", "n8n", "Ollama / llama3.2:3b", "Kali Linux", "Discord Webhook"],
    sections_fr: [
      {
        title: "🎯 Objectif",
        content: `<p>Déployer une chaîne de détection complète avec un serveur surveillé, un collecteur de logs, une base de données, un script de détection, une IA d'analyse, et un canal d'alerte.</p>
<p>Tout doit fonctionner ensemble de manière autonome. Si quelqu'un force une connexion sur le serveur surveillé à 3h du matin, une alerte doit arriver sur Discord sans intervention humaine.</p>`
      },
      {
        title: "⚙️ Stack technique",
        content: `<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Outil</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Rôle dans le projet</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Proxmox VE</strong></td><td style="padding:.4rem .6rem;">Hyperviseur qui gère les 5 machines virtuelles et conteneurs LXC</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Elasticsearch 8.x</strong></td><td style="padding:.4rem .6rem;">Base de données de logs qui stocke et indexe tous les événements</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Kibana 8.x</strong></td><td style="padding:.4rem .6rem;">Interface de visualisation avec dashboards en temps réel</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Filebeat 8.x</strong></td><td style="padding:.4rem .6rem;">Agent de collecte qui envoie les logs SSH et Nginx vers Elasticsearch</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Python 3</strong></td><td style="padding:.4rem .6rem;">Détection d'anomalies qui interroge Elasticsearch toutes les 60 secondes</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>n8n</strong></td><td style="padding:.4rem .6rem;">Automatisation qui reçoit les alertes et orchestre les notifications</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Ollama + llama3.2</strong></td><td style="padding:.4rem .6rem;">IA locale qui analyse chaque alerte et génère une recommandation</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Kali Linux</strong></td><td style="padding:.4rem .6rem;">Machine d'attaque avec Hydra, dirb et Nmap pour les tests</td></tr>
    <tr><td style="padding:.4rem .6rem;"><strong>Discord webhook</strong></td><td style="padding:.4rem .6rem;">Canal de notification qui reçoit les alertes enrichies par l'IA</td></tr>
  </tbody>
</table>`
      },
      {
        title: "🖥️ L'infrastructure",
        content: `<p>Tout tourne sur un serveur Proxmox VE qui gère les 5 machines, chacune d'entre elles possède un rôle bien précis dans le pipeline.</p>
<div class="pp-img-block">
  <img src="assets/images/soc_proxmox.png" alt="Interface Proxmox avec les 5 machines visibles dans le panneau gauche">
  <div class="pp-img-caption">Interface Proxmox avec les 5 machines avec leur statut</div>
</div>
<p>Le choix entre VM et conteneur LXC n'est pas arbitraire. Les LXC partagent le kernel de Proxmox : ils démarrent en 2 secondes et consomment 3 fois moins de RAM qu'une VM équivalente. On les utilise pour les services légers. Les VMs ont leur propre kernel, ce qui est obligatoire pour Elasticsearch (paramètres kernel spécifiques) et Kali Linux (modules de sécurité).</p>
<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Machine</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Type</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">IP</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">RAM</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Rôle</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">soc-server</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.50</td><td style="padding:.4rem .6rem;">6 GB</td><td style="padding:.4rem .6rem;">Elasticsearch + Kibana + Python</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">n8n-server</td><td style="padding:.4rem .6rem;">LXC</td><td style="padding:.4rem .6rem;">192.168.1.51</td><td style="padding:.4rem .6rem;">1 GB</td><td style="padding:.4rem .6rem;">n8n + workflows</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">target-alpha</td><td style="padding:.4rem .6rem;">LXC</td><td style="padding:.4rem .6rem;">192.168.1.52</td><td style="padding:.4rem .6rem;">512 MB</td><td style="padding:.4rem .6rem;">Serveur surveillé : SSH + Nginx + Filebeat</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">ollama-server</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.54</td><td style="padding:.4rem .6rem;">4 GB</td><td style="padding:.4rem .6rem;">IA locale : Ollama + llama3.2:3b</td></tr>
    <tr><td style="padding:.4rem .6rem;">attacker-kali</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.55</td><td style="padding:.4rem .6rem;">4 GB</td><td style="padding:.4rem .6rem;">Machine d'attaque : Hydra, dirb, Nmap</td></tr>
  </tbody>
</table>`
      },
      {
        title: "⛓️ Le pipeline de détection",
        content: `<p>Le cœur du projet est une chaîne de traitement en 7 étapes. Chaque brique reçoit des données, les traite, et passe le résultat à la suivante.</p>
<ol>
  <li><strong>target-alpha</strong> reçoit une attaque SSH. Linux écrit chaque échec dans <code>/var/log/auth.log</code>.</li>
  <li><strong>Filebeat</strong> lit ce fichier en temps réel et envoie chaque nouvelle ligne vers Elasticsearch.</li>
  <li><strong>Elasticsearch</strong> indexe le log dans l'index <code>filebeat-*</code> avec tous ses champs.</li>
  <li>Le <strong>script Python</strong> interroge Elasticsearch toutes les 60 secondes.</li>
  <li>Si 5 échecs SSH ou plus viennent de la même IP en 5 minutes, l'alerte est déclenchée.</li>
  <li>Le script envoie l'alerte au <strong>webhook n8n</strong> sur n8n-server.</li>
  <li><strong>n8n</strong> envoie le texte à Ollama, reçoit l'analyse, et poste le message final sur <strong>Discord</strong>.</li>
</ol>`
      },
      /* ── Filebeat ── */
      {
        title: "📡 Collecte des logs avec Filebeat",
        content: `<p>Filebeat tourne sur target-alpha. Il surveille 3 fichiers en temps réel et envoie chaque nouvelle ligne vers Elasticsearch avec un champ <code>log_type</code> personnalisé qui permet de filtrer par source dans les requêtes.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">YAML : filebeat.yml</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">filebeat.inputs:
- type: log
  enabled: true
  paths:
    - /var/log/auth.log
  # Surveille le journal d'authentification Linux
  # Contient toutes les connexions SSH : réussies, échouées, clés refusées
  fields:
    log_type: ssh
  # Ajoute un champ personnalisé à chaque document envoyé
  # Permet de filtrer uniquement les logs SSH dans Elasticsearch
  fields_under_root: true
  # Place log_type à la racine du JSON au lieu de le nicher dans fields{}

- type: log
  enabled: true
  paths:
    - /var/log/nginx/access.log
  # Journal des requêtes HTTP reçues par Nginx
  fields:
    log_type: nginx_access
  fields_under_root: true

- type: log
  enabled: true
  paths:
    - /var/log/nginx/error.log
  # Erreurs Nginx : fichiers introuvables, permissions refusées
  fields:
    log_type: nginx_error
  fields_under_root: true

output.elasticsearch:
  hosts: ["http://192.168.1.50:9200"]
  # HTTP car on a désactivé TLS pour simplifier le homelab
  username: "elastic"
  password: "MOT_DE_PASSE"

setup.kibana:
  host: "http://192.168.1.50:5601"</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/Filebeat.png" alt="Résultat curl _cat/indices : index filebeat-* avec docs.count supérieur à 0">
  <div class="pp-img-caption">Elasticsearch indices : docs.count supérieur à 0 confirme que Filebeat envoie bien les logs</div>
</div>`
      },
      /* ── Script Python ── */
      {
        title: "🐍 Détection avec le script Python",
        content: `<p>Le script tourne en permanence sur soc-server comme service systemd. Il détecte 3 types d'attaques avec des seuils et des fenêtres de temps différents.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Python : detect.py</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">import time
import requests
from elasticsearch import Elasticsearch
from datetime import datetime, timezone

# --- CONFIGURATION ---
ES_HOST = "http://localhost:9200"
# localhost car le script tourne sur soc-server, même machine qu'ES
ES_USER = "elastic"
ES_PASS = "MOT_DE_PASSE"
WEBHOOK_URL = "http://192.168.1.51:5678/webhook/soc-alert"
INTERVAL = 60  # secondes entre deux vérifications

THRESHOLDS = {
    "ssh_bruteforce": 5,   # 5 échecs SSH depuis la même IP en 5 min
    "nginx_scan": 20,      # 20 requêtes 404 depuis la même IP en 5 min
    "nmap_scan": 15,       # 15 connexions fermées en 2 min
}

es = Elasticsearch(ES_HOST, basic_auth=(ES_USER, ES_PASS))
already_alerted = {}
# Dictionnaire qui mémorise les alertes envoyées
# Évite le spam : une alerte max par IP par heure et par type

def now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")

def search(query):
    try:
        return es.search(index="filebeat-*", body=query)
    except Exception as e:
        print(f"[{now()}] Erreur ES : {e}")
        return None
# Si ES est inaccessible, le script continue sans planter

def alert_key(attack_type, ip):
    heure = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H")
    return f"{attack_type}-{ip}-{heure}"
# Clé unique par type + IP + heure, change toutes les heures

def get_severity_ssh(count):
    if count >= 20: return "CRITICAL"
    if count >= 10: return "HIGH"
    if count >= 5:  return "MEDIUM"
    return "LOW"

def get_severity_nginx(count):
    if count >= 100: return "CRITICAL"
    if count >= 50:  return "HIGH"
    if count >= 20:  return "MEDIUM"
    return "LOW"

def send_alert(attack_type, ip, count, severity, details):
    key = alert_key(attack_type, ip)
    if key in already_alerted:
        return
    already_alerted[key] = True
    message = (
        f"Type : {attack_type}\n"
        f"Sévérité : {severity}\n"
        f"IP : {ip}\n"
        f"Compteur : {count}\n"
        f"Détails : {details}\n"
        f"Cible : target-alpha (192.168.1.52)\n"
        f"Heure : {now()}"
    )
    print(f"[{now()}] ALERTE : {message}")
    save_incident(attack_type, ip, count, severity, details)
    try:
        requests.post(WEBHOOK_URL, json={"text": message}, timeout=5)
        # timeout=5 évite de bloquer le script si n8n est inaccessible
    except Exception as e:
        print(f"[{now()}] Webhook injoignable : {e}")

def check_ssh_bruteforce():
    result = search({
        "size": 500,
        "query": {"bool": {"must": [
            {"match": {"log_type": "ssh"}},
            {"match": {"message": "Failed password"}},
            # Texte exact qu'écrit Linux pour un échec SSH
            {"range": {"@timestamp": {"gte": "now-5m"}}}
        ]}}
    })
    if not result: return
    ip_counts = {}
    for hit in result["hits"]["hits"]:
        msg = hit["_source"].get("message", "")
        parts = msg.split()
        # Découpe "Failed password for root from 192.168.1.55 port..."
        if "from" in parts:
            idx = parts.index("from")
            ip = parts[idx + 1]
            # Le mot après "from" est toujours l'IP attaquante
            ip_counts[ip] = ip_counts.get(ip, 0) + 1
    for ip, count in ip_counts.items():
        if count >= THRESHOLDS["ssh_bruteforce"]:
            send_alert("SSH Brute Force", ip, count,
                       get_severity_ssh(count),
                       f"{count} tentatives échouées en 5 minutes")

def check_nginx_scan():
    result = search({
        "size": 500,
        "query": {"bool": {"must": [
            {"match": {"log_type": "nginx_access"}},
            {"match": {"message": "404"}},
            # 404 = page non trouvée, signe d'un scan de répertoires
            {"range": {"@timestamp": {"gte": "now-5m"}}}
        ]}}
    })
    if not result: return
    ip_counts = {}
    for hit in result["hits"]["hits"]:
        msg = hit["_source"].get("message", "")
        parts = msg.split()
        if parts:
            ip = parts[0]
            # Dans les logs Nginx, l'IP est toujours en premier
            ip_counts[ip] = ip_counts.get(ip, 0) + 1
    for ip, count in ip_counts.items():
        if count >= THRESHOLDS["nginx_scan"]:
            send_alert("Scan Web Nginx", ip, count,
                       get_severity_nginx(count),
                       f"{count} requêtes 404 en 5 minutes")

def save_incident(attack_type, ip, count, severity, details):
    import json, os
    filepath = "/opt/soc/incidents.json"
    incidents = []
    if os.path.exists(filepath):
        with open(filepath, "r") as f:
            try: incidents = json.load(f)
            except: incidents = []
    # Repart de zéro si le fichier est corrompu
    incidents.append({
        "timestamp": now(), "type": attack_type,
        "severity": severity, "ip": ip,
        "count": count, "details": details,
        "target": "target-alpha (192.168.1.52)"
    })
    with open(filepath, "w") as f:
        json.dump(incidents, f, indent=2, ensure_ascii=False)
    # ensure_ascii=False pour conserver les accents

# --- BOUCLE PRINCIPALE ---
print(f"[{now()}] Démarrage du détecteur SOC v2")
print(f"[{now()}] Détections actives : SSH | Nginx | Nmap")
while True:
    print(f"[{now()}] Vérification en cours...")
    check_ssh_bruteforce()
    check_nginx_scan()
    time.sleep(INTERVAL)
    # Boucle infinie : vérifie, attend 60s, recommence
    # systemd redémarre le script automatiquement s'il plante</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/soc_journalctl.png" alt="journalctl -u soc-detect -f : lignes Vérification en cours puis ALERTE SSH Brute Force avec IP et sévérité">
  <div class="pp-img-caption">journalctl en temps réel : les alertes apparaissent avec IP, sévérité et compteur</div>
</div>`
      },
      /* ── Service systemd ── */
      {
        title: "🔧 Service systemd soc-detect.service",
        content: `<p>Le script soc-detect tourne en permanence comme service systemd sur soc-server. Il redémarre automatiquement après un plantage et démarre au reboot.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">systemd : soc-detect.service</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">[Unit]
Description=SOC Detection Script
After=network.target elasticsearch.service
# Démarre après le réseau ET Elasticsearch
# Évite que le script tente de se connecter à ES avant qu'il soit prêt

[Service]
Type=simple
User=root
WorkingDirectory=/opt/soc
# Répertoire de travail : incidents.json sera créé ici
ExecStart=/usr/bin/python3 -u /opt/soc/detect.py
# -u (unbuffered) : force Python à écrire immédiatement dans stdout
# Sans -u, les messages n'apparaissent jamais dans journalctl
Restart=always
# Redémarre automatiquement si le script plante
RestartSec=10
# Attend 10s avant de redémarrer pour éviter une boucle rapide

[Install]
WantedBy=multi-user.target
# Active au démarrage du système en mode normal</pre>
</div>`
      },
      /* ── n8n ── */
      {
        title: "🤖 Automatisation avec n8n",
        content: `<p>n8n reçoit les alertes du script Python, les envoie à Ollama pour analyse, et poste le message enrichi sur Discord. Le workflow contient 4 noeuds chaînés.</p>
<div class="pp-img-block">
  <img src="assets/images/n8n.png" alt="Interface n8n : Webhook, Code JavaScript, AI Agent Ollama et HTTP Request Discord connectés avec statut Succeeded">
  <div class="pp-img-caption">Workflow n8n : les 4 noeuds chaînés avec le statut Succeeded visible</div>
</div>
<p><strong>Noeud 2 : Code JavaScript</strong></p>
<p>Ce noeud extrait le texte de l'alerte depuis le corps de la requête HTTP reçue par le webhook.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">JavaScript : n8n Code node</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">// $input.first() récupère le premier élément reçu par le webhook
// .json accède au corps JSON de la requête HTTP
const input = $input.first().json;

// Cherche le texte à plusieurs endroits car le format peut varier
// Le ?. (optional chaining) évite une erreur si body est undefined
const rawText = input.body?.text || input.text || "Alerte sans contenu";

// Retourne un tableau avec un objet JSON contenant le texte et l'heure
// Ce format est requis par n8n pour passer les données au noeud suivant
return [{
  json: {
    raw_alert: rawText,
    timestamp: new Date().toISOString()
  }
}];</pre>
</div>
<p><strong>System prompt Ollama dans l'AI Agent</strong></p>
<p>Sans instructions strictes, llama3.2:3b invente des types d'attaques inexistants. Ce prompt lui interdit explicitement d'ajouter des informations absentes du texte reçu.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Prompt : system prompt Ollama</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">Tu es un analyseur d'alertes SOC.
Tu reçois une alerte brute et tu dois UNIQUEMENT reformuler
les informations présentes. INTERDIT d'inventer quoi que ce soit.

Format de réponse obligatoire :
Type : [valeur exacte reçue]
Sévérité : [valeur exacte reçue]
IP : [valeur exacte reçue]
Détails : [valeur exacte reçue]
Recommandation : [une action concrète basée sur le type d'attaque]</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/soc_discord_alerte.png" alt="Salon Discord #alertes : message du SOC Bot avec Type SSH Brute Force, Sévérité HIGH, IP et recommandation Ollama">
  <div class="pp-img-caption">Alerte Discord : type, sévérité, IP, compteur et recommandation générée par Ollama</div>
</div>`
      },
      /* ── Kibana ── */
      {
        title: "📊 Dashboards Kibana",
        content: `<p>Le dashboard SOC se met à jour toutes les 10 secondes. 4 panneaux donnent une vue complète de l'activité sur target-alpha.</p>
<div class="pp-img-block">
  <img src="assets/images/soc_kibana_dashboard.png" alt="SOC Dashboard Kibana : SSH Failed Logins over time avec pic Hydra, HTTP 404 avec pic dirb">
  <div class="pp-img-caption">SOC Dashboard : les pics d'attaque Hydra et dirb sont immédiatement visibles</div>
</div>
<ul>
  <li><strong>Événements SSH totaux :</strong> compteur global de l'activité SSH</li>
  <li><strong>SSH Failed Logins over time :</strong> graphique en barres des échecs SSH. Les pics d'attaque Hydra sont immédiatement visibles.</li>
  <li><strong>Total HTTP Requests :</strong> compteur global du trafic Nginx</li>
  <li><strong>HTTP 404 Requests over time :</strong> un scan dirb génère un pic de 500 à 1000 requêtes en quelques secondes</li>
</ul>
<p>Toutes les données affichées proviennent d'attaques simulées dans un réseau local isolé. L'objectif était de valider le pipeline de détection et de visualisation, pas de produire des métriques de production représentatives.</p>`
      },
      /* ── Tests Kali ── */
      {
        title: "🔴 Tests avec Kali Linux",
        content: `<p>Kali Linux est installé sur une VM dédiée (attacker-kali, 192.168.1.55). Trois outils sont utilisés pour simuler des attaques réelles.</p>
<h3>Nmap : reconnaissance</h3>
<p>Première étape de toute attaque : identifier les services exposés. <code>nmap -sV</code> retourne les ports ouverts avec les versions exactes (OpenSSH 8.9, Nginx 1.18).</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Bash</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">nmap -sV 192.168.1.52</pre>
</div>
<h3>Hydra : brute force SSH</h3>
<p>Avec -t 16 (16 threads) et rockyou.txt (14 millions de mots de passe réels), Hydra dépasse le seuil de détection en moins de 60 secondes. Chaque tentative échouée écrit une ligne <code>Failed password</code> dans auth.log sur target-alpha.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Bash</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">hydra -l root -P /usr/share/wordlists/rockyou.txt -t 16 -V ssh://192.168.1.52</pre>
</div>
<h3>dirb : scan de répertoires web</h3>
<p>dirb envoie des requêtes HTTP vers des URLs construites depuis une liste de mots (/admin, /login, /config). Chaque URL inexistante génère un 404 dans les logs Nginx. Un scan complet avec common.txt génère plusieurs centaines de 404 en quelques secondes, bien au-dessus du seuil de 20.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Bash</span>
    <button class="pp-copy-btn">⎘ Copier</button>
  </div>
  <pre class="pp-code">dirb http://192.168.1.52 /usr/share/dirb/wordlists/common.txt</pre>
</div>`
      },
      /* ── Ce qu'on apprend ── */
      {
        title: "🐛 Ce qu'on apprend en le construisant",
        content: `<p>Les vrais problèmes ne sont pas dans les tutoriels. Voici les erreurs les plus instructives rencontrées pendant ce projet.</p>
<ul>
  <li><strong>Elasticsearch plante au démarrage :</strong> la section <code>BEGIN SECURITY AUTO CONFIGURATION</code> générée à l'installation active TLS avec des certificats qui n'existent pas. Solution : réécrire une partie du fichier <code>elasticsearch.yml</code>.</li>
  <li><strong>Le script Python ne détecte rien :</strong> la bibliothèque <code>elasticsearch-py</code> version 9 est incompatible avec Elasticsearch 8, les headers HTTP sont différents. Solution : forcer la version 8.x avec pip.</li>
  <li><strong>Les logs n'apparaissent pas dans journalctl :</strong> Python bufférise sa sortie quand il tourne sous systemd. Solution : l'option <code>-u</code> de l'interpréteur Python désactive ce buffering.</li>
  <li><strong>Ollama hallucine :</strong> sans system prompt strict, le modèle invente des types d'attaques et des IPs fictives. Solution : prompt qui lui interdit explicitement d'ajouter des informations absentes.</li>
</ul>`
      },
      /* ── Comparaison SOC pro ── */
      {
        title: "📋 Par rapport à un SOC professionnel",
        content: `<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Brique</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Ce projet</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Équivalent professionnel</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">SIEM</td><td style="padding:.4rem .6rem;">Elasticsearch + Kibana</td><td style="padding:.4rem .6rem;">Splunk / IBM QRadar / Sentinel</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Détection</td><td style="padding:.4rem .6rem;">Script Python custom</td><td style="padding:.4rem .6rem;">ElastAlert2 / SIGMA rules</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Gestion incidents</td><td style="padding:.4rem .6rem;">incidents.json</td><td style="padding:.4rem .6rem;">TheHive / ServiceNow</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Notifications</td><td style="padding:.4rem .6rem;">Discord via n8n</td><td style="padding:.4rem .6rem;">PagerDuty / Slack Enterprise</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Analyse IA</td><td style="padding:.4rem .6rem;">Ollama llama3.2:3b local</td><td style="padding:.4rem .6rem;">GPT-4 / Gemini via API sécurisée</td></tr>
    <tr><td style="padding:.4rem .6rem;">Automatisation</td><td style="padding:.4rem .6rem;">n8n workflows</td><td style="padding:.4rem .6rem;">Palo Alto XSOAR / Splunk SOAR</td></tr>
  </tbody>
</table>
<p>La valeur du projet n'est pas dans les outils spécifiques. C'est dans la compréhension du flux complet : collecte, stockage, détection, alerte, visualisation. C'est ce flux que tout analyste SOC doit maîtriser quelle que soit la stack de l'entreprise.</p>`
      },
      /* ── Pour aller plus loin ── */
      {
        title: "🚀 Pour aller plus loin",
        content: `<ul>
  <li>Déployer Filebeat sur soc-server pour surveiller ses propres logs</li>
  <li>Tester Metasploit pour des attaques plus avancées</li>
  <li>Remplacer llama3.2:3b par un modèle plus grand pour réduire les hallucinations</li>
  <li>Déployer Snort ou Suricata comme IDS réseau pour détecter les attaques au niveau paquet, contrairement à notre approche basée sur les logs</li>
  <li>Intégrer fail2ban pour bloquer automatiquement les IPs attaquantes via iptables dès qu'un seuil est atteint</li>
  <li>Intégrer TheHive pour transformer chaque alerte en ticket d'incident avec un workflow ouvert, en cours, résolu</li>
  <li>Ajouter des règles SIGMA pour standardiser la détection, format universel compatible avec Elasticsearch et la majorité des SIEM professionnels</li>

  
</ul>`
      }
    ],
    sections_en: [
      /* ── Objective ── */
      {
        title: "🎯 Objective",
        content: `<p>Deploy a complete and autonomous detection pipeline: a monitored server, a log collector, a database, a detection script, an AI analyser, and an alert channel. Everything runs locally, without any cloud service.</p>
<p>Main constraint: if someone attacks the monitored server, an alert must arrive on Discord in under 60 seconds with no human intervention.</p>`
      },
      /* ── Tech stack ── */
      {
        title: "⚙️ Tech stack",
        content: `<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Tool</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Role in the project</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Proxmox VE</strong></td><td style="padding:.4rem .6rem;">Hypervisor on Minisforum MS-01 (i9-13900H, 31 GB RAM)</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Elasticsearch 8.x</strong></td><td style="padding:.4rem .6rem;">Log database on port 9200</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Kibana 8.x</strong></td><td style="padding:.4rem .6rem;">Visualisation dashboards on port 5601</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Filebeat 8.x</strong></td><td style="padding:.4rem .6rem;">Log collection agent for SSH and Nginx</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Python 3</strong></td><td style="padding:.4rem .6rem;">Detection script querying Elasticsearch every 60 seconds</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>n8n</strong></td><td style="padding:.4rem .6rem;">Alert automation on port 5678</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Ollama + llama3.2</strong></td><td style="padding:.4rem .6rem;">Local AI model for incident analysis</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;"><strong>Kali Linux</strong></td><td style="padding:.4rem .6rem;">Attack tests with Hydra, dirb and Nmap</td></tr>
    <tr><td style="padding:.4rem .6rem;"><strong>Discord webhook</strong></td><td style="padding:.4rem .6rem;">Final notification channel</td></tr>
  </tbody>
</table>`
      },
      /* ── Architecture ── */
      {
        title: "🖥️ Architecture",
        content: `<p>5 machines run on Proxmox. The VM vs LXC choice is not arbitrary: LXC containers share the Proxmox kernel (3x lighter than a VM); VMs have their own kernel (required for Elasticsearch and Kali Linux).</p>
<div class="pp-img-block">
  <img src="assets/images/soc_proxmox.png" alt="Proxmox interface: left panel with all 5 machines in Running state">
  <div class="pp-img-caption">Proxmox interface: all 5 machines with Running status</div>
</div>
<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Machine</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Type</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">IP</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">RAM</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Disk</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Role</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">soc-server</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.50</td><td style="padding:.4rem .6rem;">6 GB</td><td style="padding:.4rem .6rem;">35 GB</td><td style="padding:.4rem .6rem;">Elasticsearch + Kibana + Python</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">n8n-server</td><td style="padding:.4rem .6rem;">LXC</td><td style="padding:.4rem .6rem;">192.168.1.51</td><td style="padding:.4rem .6rem;">1 GB</td><td style="padding:.4rem .6rem;">8 GB</td><td style="padding:.4rem .6rem;">n8n + alert workflows</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">target-alpha</td><td style="padding:.4rem .6rem;">LXC</td><td style="padding:.4rem .6rem;">192.168.1.52</td><td style="padding:.4rem .6rem;">512 MB</td><td style="padding:.4rem .6rem;">6 GB</td><td style="padding:.4rem .6rem;">Monitored server: SSH + Nginx + Filebeat</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">ollama-server</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.54</td><td style="padding:.4rem .6rem;">4 GB</td><td style="padding:.4rem .6rem;">35 GB</td><td style="padding:.4rem .6rem;">Local AI: Ollama + llama3.2:3b</td></tr>
    <tr><td style="padding:.4rem .6rem;">attacker-kali</td><td style="padding:.4rem .6rem;">VM</td><td style="padding:.4rem .6rem;">192.168.1.55</td><td style="padding:.4rem .6rem;">4 GB</td><td style="padding:.4rem .6rem;">40 GB</td><td style="padding:.4rem .6rem;">Attack machine: Hydra, dirb, Nmap</td></tr>
  </tbody>
</table>`
      },
      /* ── Detection pipeline ── */
      {
        title: "⛓️ The detection pipeline",
        content: `<p>The complete chain from attack to Discord alert:</p>
<ol>
  <li>target-alpha receives a failed SSH connection. Linux writes to <code>/var/log/auth.log</code>: <code>Failed password for root from 192.168.1.55</code>.</li>
  <li>Filebeat reads this file in real time and sends each new line to Elasticsearch at <code>soc-server:9200</code>.</li>
  <li>Elasticsearch indexes the JSON document in the <code>filebeat-*</code> index with <code>@timestamp</code>, <code>message</code> and <code>log_type</code>.</li>
  <li>The Python script queries Elasticsearch every 60 seconds on the last 5 minutes.</li>
  <li>If 5 or more SSH failures come from the same IP, an alert is built and sent to the n8n webhook.</li>
  <li>n8n extracts the text, sends it to Ollama at <code>ollama-server:11434</code>, receives the analysis and posts to Discord.</li>
</ol>`
      },
      /* ── Filebeat ── */
      {
        title: "📡 Log collection with Filebeat",
        content: `<p>Filebeat runs on target-alpha. It watches 3 files in real time and ships each new line to Elasticsearch with a custom <code>log_type</code> field that allows filtering by source in queries.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">YAML : filebeat.yml</span>
    <button class="pp-copy-btn">⎘ Copy</button>
  </div>
  <pre class="pp-code">filebeat.inputs:
- type: log
  enabled: true
  paths:
    - /var/log/auth.log
  # Watches the Linux authentication journal
  # Contains all SSH connections: successful, failed, rejected keys
  fields:
    log_type: ssh
  # Adds a custom field to every document sent
  fields_under_root: true
  # Places log_type at the root of the JSON

- type: log
  enabled: true
  paths:
    - /var/log/nginx/access.log
  fields:
    log_type: nginx_access
  fields_under_root: true

- type: log
  enabled: true
  paths:
    - /var/log/nginx/error.log
  fields:
    log_type: nginx_error
  fields_under_root: true

output.elasticsearch:
  hosts: ["http://192.168.1.50:9200"]
  # HTTP because TLS was disabled to simplify the homelab
  username: "elastic"
  password: "PASSWORD"

setup.kibana:
  host: "http://192.168.1.50:5601"</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/soc_es_indices.png" alt="curl _cat/indices: filebeat-* index with docs.count above 0">
  <div class="pp-img-caption">Elasticsearch indices: docs.count above 0 confirms Filebeat is shipping logs correctly</div>
</div>`
      },
      /* ── Python script ── */
      {
        title: "🐍 Detection with the Python script",
        content: `<p>The script runs permanently on soc-server as a systemd service. It detects 3 attack types with different thresholds and time windows.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Python : detect.py</span>
    <button class="pp-copy-btn">⎘ Copy</button>
  </div>
  <pre class="pp-code">import time
import requests
from elasticsearch import Elasticsearch
from datetime import datetime, timezone

# --- CONFIGURATION ---
ES_HOST = "http://localhost:9200"
ES_USER = "elastic"
ES_PASS = "PASSWORD"
WEBHOOK_URL = "http://192.168.1.51:5678/webhook/soc-alert"
INTERVAL = 60  # seconds between checks

THRESHOLDS = {
    "ssh_bruteforce": 5,   # 5 SSH failures from same IP in 5 min
    "nginx_scan": 20,      # 20 HTTP 404s from same IP in 5 min
    "nmap_scan": 15,       # 15 closed connections in 2 min
}

es = Elasticsearch(ES_HOST, basic_auth=(ES_USER, ES_PASS))
already_alerted = {}  # max 1 alert per IP per hour per type

def now():
    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S")

def search(query):
    try:
        return es.search(index="filebeat-*", body=query)
    except Exception as e:
        print(f"[{now()}] ES error: {e}")
        return None

def alert_key(attack_type, ip):
    heure = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H")
    return f"{attack_type}-{ip}-{heure}"

def get_severity_ssh(count):
    if count >= 20: return "CRITICAL"
    if count >= 10: return "HIGH"
    if count >= 5:  return "MEDIUM"
    return "LOW"

def get_severity_nginx(count):
    if count >= 100: return "CRITICAL"
    if count >= 50:  return "HIGH"
    if count >= 20:  return "MEDIUM"
    return "LOW"

def send_alert(attack_type, ip, count, severity, details):
    key = alert_key(attack_type, ip)
    if key in already_alerted:
        return
    already_alerted[key] = True
    message = (
        f"Type: {attack_type}\n"
        f"Severity: {severity}\n"
        f"IP: {ip}\n"
        f"Count: {count}\n"
        f"Details: {details}\n"
        f"Target: target-alpha (192.168.1.52)\n"
        f"Time: {now()}"
    )
    print(f"[{now()}] ALERT: {message}")
    save_incident(attack_type, ip, count, severity, details)
    try:
        requests.post(WEBHOOK_URL, json={"text": message}, timeout=5)
    except Exception as e:
        print(f"[{now()}] Webhook unreachable: {e}")

def check_ssh_bruteforce():
    result = search({
        "size": 500,
        "query": {"bool": {"must": [
            {"match": {"log_type": "ssh"}},
            {"match": {"message": "Failed password"}},
            {"range": {"@timestamp": {"gte": "now-5m"}}}
        ]}}
    })
    if not result: return
    ip_counts = {}
    for hit in result["hits"]["hits"]:
        msg = hit["_source"].get("message", "")
        parts = msg.split()
        if "from" in parts:
            idx = parts.index("from")
            ip = parts[idx + 1]  # word after "from" is always the attacking IP
            ip_counts[ip] = ip_counts.get(ip, 0) + 1
    for ip, count in ip_counts.items():
        if count >= THRESHOLDS["ssh_bruteforce"]:
            send_alert("SSH Brute Force", ip, count,
                       get_severity_ssh(count),
                       f"{count} failed attempts in 5 minutes")

def check_nginx_scan():
    result = search({
        "size": 500,
        "query": {"bool": {"must": [
            {"match": {"log_type": "nginx_access"}},
            {"match": {"message": "404"}},
            {"range": {"@timestamp": {"gte": "now-5m"}}}
        ]}}
    })
    if not result: return
    ip_counts = {}
    for hit in result["hits"]["hits"]:
        msg = hit["_source"].get("message", "")
        parts = msg.split()
        if parts:
            ip = parts[0]  # in Nginx logs, IP is always first
            ip_counts[ip] = ip_counts.get(ip, 0) + 1
    for ip, count in ip_counts.items():
        if count >= THRESHOLDS["nginx_scan"]:
            send_alert("Web Nginx Scan", ip, count,
                       get_severity_nginx(count),
                       f"{count} 404 requests in 5 minutes")

def save_incident(attack_type, ip, count, severity, details):
    import json, os
    filepath = "/opt/soc/incidents.json"
    incidents = []
    if os.path.exists(filepath):
        with open(filepath, "r") as f:
            try: incidents = json.load(f)
            except: incidents = []
    incidents.append({
        "timestamp": now(), "type": attack_type,
        "severity": severity, "ip": ip,
        "count": count, "details": details,
        "target": "target-alpha (192.168.1.52)"
    })
    with open(filepath, "w") as f:
        json.dump(incidents, f, indent=2, ensure_ascii=False)

# --- MAIN LOOP ---
print(f"[{now()}] Starting SOC detector v2")
print(f"[{now()}] Active detections: SSH | Nginx | Nmap")
while True:
    print(f"[{now()}] Checking...")
    check_ssh_bruteforce()
    check_nginx_scan()
    time.sleep(INTERVAL)</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/soc_journalctl.png" alt="journalctl -u soc-detect -f: Checking then ALERT SSH Brute Force with IP and severity">
  <div class="pp-img-caption">journalctl in real time: SSH Brute Force alerts appear with IP, severity and count</div>
</div>`
      },
      /* ── systemd ── */
      {
        title: "🔧 systemd service soc-detect.service",
        content: `<p>The script runs permanently as a systemd service on soc-server. It restarts automatically after a crash and starts at reboot.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">systemd : soc-detect.service</span>
    <button class="pp-copy-btn">⎘ Copy</button>
  </div>
  <pre class="pp-code">[Unit]
Description=SOC Detection Script
After=network.target elasticsearch.service
# Starts after network AND Elasticsearch

[Service]
Type=simple
User=root
WorkingDirectory=/opt/soc
ExecStart=/usr/bin/python3 -u /opt/soc/detect.py
# -u (unbuffered): forces Python to write to stdout immediately
# Without -u, messages never appear in journalctl
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target</pre>
</div>`
      },
      /* ── n8n ── */
      {
        title: "🤖 Automation with n8n",
        content: `<p>n8n receives alerts from the Python script, sends them to Ollama for analysis, and posts the enriched message to Discord. The workflow contains 4 chained nodes.</p>
<div class="pp-img-block">
  <img src="assets/images/soc_n8n_workflow.png" alt="n8n interface: Webhook, JavaScript Code, AI Agent Ollama and HTTP Request Discord with Succeeded status">
  <div class="pp-img-caption">n8n workflow: 4 chained nodes with Succeeded status visible</div>
</div>
<p><strong>Node 2: JavaScript Code</strong></p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">JavaScript : n8n Code node</span>
    <button class="pp-copy-btn">⎘ Copy</button>
  </div>
  <pre class="pp-code">const input = $input.first().json;
// Looks for text in multiple places because format may vary
const rawText = input.body?.text || input.text || "Alert without content";
return [{
  json: {
    raw_alert: rawText,
    timestamp: new Date().toISOString()
  }
}];</pre>
</div>
<p><strong>Ollama system prompt in the AI Agent</strong></p>
<div class="pp-code-wrap">
  <div class="pp-code-header">
    <span class="pp-code-lang">Prompt : Ollama system prompt</span>
    <button class="pp-copy-btn">⎘ Copy</button>
  </div>
  <pre class="pp-code">You are a SOC alert analyser.
You receive a raw alert and must ONLY reformulate
the information present. FORBIDDEN to invent anything.

Required response format:
Type: [exact value received]
Severity: [exact value received]
IP: [exact value received]
Details: [exact value received]
Recommendation: [one concrete action based on the attack type]</pre>
</div>
<div class="pp-img-block">
  <img src="assets/images/soc_discord_alerte.png" alt="Discord #alerts: SOC Bot message with Type SSH Brute Force, Severity HIGH, IP and Ollama recommendation">
  <div class="pp-img-caption">Discord alert: type, severity, IP, count and recommendation generated by Ollama</div>
</div>`
      },
      /* ── Kibana ── */
      {
        title: "📊 Kibana dashboards",
        content: `<p>The SOC dashboard refreshes every 10 seconds. 4 panels give a complete view of activity on target-alpha.</p>
<div class="pp-img-block">
  <img src="assets/images/soc_kibana_dashboard.png" alt="Kibana SOC Dashboard: SSH Failed Logins with Hydra spike, HTTP 404 with dirb spike">
  <div class="pp-img-caption">SOC Dashboard: Hydra and dirb attack spikes are immediately visible</div>
</div>
<ul>
  <li><strong>Total SSH events:</strong> global counter of SSH activity</li>
  <li><strong>SSH Failed Logins over time:</strong> bar chart of SSH failures; Hydra spikes are immediately visible</li>
  <li><strong>Total HTTP Requests:</strong> global counter of Nginx traffic</li>
  <li><strong>HTTP 404 Requests over time:</strong> a dirb scan generates a spike of 500 to 1000 requests in seconds</li>
</ul>
<p>All data comes from simulated attacks in an isolated local network. The goal was to validate the pipeline, not to produce representative production metrics.</p>`
      },
      /* ── Kali tests ── */
      {
        title: "🔴 Tests with Kali Linux",
        content: `<p>Kali Linux is installed on a dedicated VM (attacker-kali, 192.168.1.55). Three tools simulate real attacks.</p>
<div class="pp-img-block">
  <img src="assets/images/soc_kali_hydra.png" alt="Kali terminal: hydra -l root -P rockyou.txt -t 16 -V ssh://192.168.1.52 with Permission denied scrolling">
  <div class="pp-img-caption">Hydra attacking: Permission denied scrolling at 16 simultaneous threads</div>
</div>
<h3>Nmap: reconnaissance</h3>
<p>First step: identify exposed services. <code>nmap -sV</code> returns open ports with exact versions (OpenSSH 8.9, Nginx 1.18).</p>
<div class="pp-code-wrap">
  <div class="pp-code-header"><span class="pp-code-lang">Bash</span><button class="pp-copy-btn">⎘ Copy</button></div>
  <pre class="pp-code">nmap -sV 192.168.1.52</pre>
</div>
<h3>Hydra: SSH brute force</h3>
<p>With -t 16 and rockyou.txt (14 million real passwords), Hydra exceeds the detection threshold in under 60 seconds. Each failed attempt writes a <code>Failed password</code> line in auth.log on target-alpha.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header"><span class="pp-code-lang">Bash</span><button class="pp-copy-btn">⎘ Copy</button></div>
  <pre class="pp-code">hydra -l root -P /usr/share/wordlists/rockyou.txt -t 16 -V ssh://192.168.1.52</pre>
</div>
<h3>dirb: web directory scan</h3>
<p>dirb sends HTTP requests to URLs built from a word list. Each non-existent URL generates a 404. A full scan with common.txt generates several hundred 404s in seconds, well above the threshold of 20.</p>
<div class="pp-code-wrap">
  <div class="pp-code-header"><span class="pp-code-lang">Bash</span><button class="pp-copy-btn">⎘ Copy</button></div>
  <pre class="pp-code">dirb http://192.168.1.52 /usr/share/dirb/wordlists/common.txt</pre>
</div>`
      },
      /* ── Lessons learned ── */
      {
        title: "🐛 What you learn by building it",
        content: `<p>The real problems are not in tutorials. Here are the most instructive errors encountered.</p>
<ul>
  <li><strong>Elasticsearch crashes at startup:</strong> the <code>BEGIN SECURITY AUTO CONFIGURATION</code> section enables TLS with certificates that do not exist. Solution: completely rewrite <code>elasticsearch.yml</code>.</li>
  <li><strong>Python script detects nothing:</strong> <code>elasticsearch-py</code> version 9 is incompatible with Elasticsearch 8. Solution: pin version 8.x with pip.</li>
  <li><strong>Logs do not appear in journalctl:</strong> Python buffers output under systemd. Solution: the <code>-u</code> interpreter flag disables buffering.</li>
  <li><strong>Ollama hallucinates:</strong> without a strict system prompt, the model invents attack types and fictional IPs. Solution: a prompt that explicitly forbids adding absent information.</li>
  <li><strong>Stealth Nmap scan (-sS) is undetectable:</strong> it never completes the TCP handshake so Linux writes nothing to auth.log. Detection requires a network IDS like Snort.</li>
</ul>`
      },
      /* ── SOC comparison ── */
      {
        title: "📋 Compared to a professional SOC",
        content: `<table style="width:100%;border-collapse:collapse;font-size:.85rem;margin-top:.8rem;">
  <thead><tr style="border-bottom:1px solid var(--border);">
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Component</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">This project</th>
    <th style="text-align:left;padding:.4rem .6rem;color:var(--blue);">Professional equivalent</th>
  </tr></thead>
  <tbody style="color:var(--muted);">
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">SIEM</td><td style="padding:.4rem .6rem;">Elasticsearch + Kibana</td><td style="padding:.4rem .6rem;">Splunk / IBM QRadar / Sentinel</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Detection</td><td style="padding:.4rem .6rem;">Custom Python script</td><td style="padding:.4rem .6rem;">ElastAlert2 / SIGMA rules</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Incident management</td><td style="padding:.4rem .6rem;">incidents.json</td><td style="padding:.4rem .6rem;">TheHive / ServiceNow</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">Notifications</td><td style="padding:.4rem .6rem;">Discord via n8n</td><td style="padding:.4rem .6rem;">PagerDuty / Slack Enterprise</td></tr>
    <tr style="border-bottom:1px solid var(--border);"><td style="padding:.4rem .6rem;">AI Analysis</td><td style="padding:.4rem .6rem;">Ollama llama3.2:3b local</td><td style="padding:.4rem .6rem;">GPT-4 / Gemini via secured API</td></tr>
    <tr><td style="padding:.4rem .6rem;">Automation</td><td style="padding:.4rem .6rem;">n8n workflows</td><td style="padding:.4rem .6rem;">Palo Alto XSOAR / Splunk SOAR</td></tr>
  </tbody>
</table>
<p>The value is not in the specific tools. It is in understanding the complete flow: collection, storage, detection, alerting, visualisation. That is what every SOC analyst must master regardless of the company stack.</p>`
      },
      /* ── Next steps ── */
      {
        title: "🚀 Next steps",
        content: `<ul>
  <li>Integrate fail2ban to automatically block detected IPs</li>
  <li>Deploy Filebeat on soc-server to monitor its own logs</li>
  <li>Test Metasploit for more advanced attacks</li>
  <li>Replace llama3.2:3b with a larger model to reduce hallucinations</li>
  <li>Add SIGMA rules to standardise detection</li>
</ul>`
      }
    ],
    link: ""
  },

];


/* ════════════════════════════════════════════════════════════════
   RENDU DES CARTES 
════════════════════════════════════════════════════════════════ */
function renderProjects(filter) {
  filter = filter || 'all';
  const grid = document.getElementById('projectsGrid');
  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => {
    const title = currentLang === 'fr' ? p.title_fr : p.title_en;
    const desc  = currentLang === 'fr' ? p.shortDesc_fr : p.shortDesc_en;
    const thumb = p.image
      ? `<div class="project-thumb"><img src="${p.image}" alt="${title}" loading="lazy"></div>`
      : `<div class="project-thumb">${p.icon}</div>`;
    return `<div class="project-card" onclick="openProjectPage(${p.id})">${thumb}
      <div class="project-body">
        <span class="project-cat">${p.category}</span>
        <span class="project-date">${p.date}</span>
        <h4>${title}</h4>
        <p>${desc}</p>
        <div class="project-tags">
          ${p.technologies.slice(0,4).map(t=>`<span class="project-tag">${t}</span>`).join('')}
        </div>
      </div></div>`;
  }).join('');
}


/* ════════════════════════════════════════════════════════════════
   PAGE PROJET DÉDIÉE 
════════════════════════════════════════════════════════════════ */
function openProjectPage(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  const lang     = currentLang;
  const title    = lang === 'fr' ? p.title_fr    : p.title_en;
  const intro    = lang === 'fr' ? p.intro_fr    : p.intro_en;
  const sections = lang === 'fr' ? p.sections_fr : p.sections_en;
  const techLbl  = (TRANSLATIONS[lang] || TRANSLATIONS['en'])['pp.tech'];
  const tocLbl   = (TRANSLATIONS[lang] || TRANSLATIONS['en'])['pp.toc'];
  const ghLbl    = (TRANSLATIONS[lang] || TRANSLATIONS['en'])['pp.github'];

  /* Hero */
  const hero = document.getElementById('ppHero');
  hero.innerHTML = p.image
    ? `<img src="${p.image}" alt="${title}"><div class="pp-hero-overlay"></div><div class="pp-hero-title"><h1>${title}</h1></div>`
    : `<span class="pp-hero-icon">${p.icon}</span><div class="pp-hero-overlay"></div><div class="pp-hero-title"><h1>${title}</h1></div>`;

  document.getElementById('ppBreadcrumb').textContent = title;
  document.getElementById('ppIntro').textContent      = intro;
  document.getElementById('ppTocTitle').textContent = lang === 'fr' ? 'Table des matières' : tocLbl;
  document.getElementById('ppMeta').innerHTML =
    `<span class="pp-badge">${p.category.toUpperCase()}</span><span class="pp-badge">${p.date}</span>`;

  /* Contenu + TOC */
  const tocLinks = [];
  let html = '';
  const techId = 'pp-s-tech';
  tocLinks.push({ id: techId, label: techLbl });
  html += `<div class="pp-section" id="${techId}">
    <h2 class="pp-section-title">🛠️ ${techLbl}</h2>
    <div class="pp-tech-grid">${p.technologies.map(t=>`<span class="pp-tech-tag">${t}</span>`).join('')}</div>
  </div>`;
  sections.forEach((s, i) => {
    const sid = `pp-s-${i}`;
    tocLinks.push({ id: sid, label: s.title });
    html += `<div class="pp-section" id="${sid}"><h2 class="pp-section-title">${s.title}</h2>${s.content}</div>`;
  });

  document.getElementById('ppContent').innerHTML = html;
  document.getElementById('ppTocList').innerHTML =
    tocLinks.map(t => `<a href="#${t.id}" onclick="tocGo(event,'${t.id}')">${t.label}</a>`).join('');
  document.getElementById('ppLinks').innerHTML = p.link
    ? `<a href="${p.link}" target="_blank" class="btn btn-primary">${ghLbl}</a>` : '';

  /* Boutons copier */
  document.querySelectorAll('#ppContent .pp-copy-btn').forEach(btn => {
    btn.onclick = function () {
      const code = this.closest('.pp-code-wrap').querySelector('.pp-code').textContent;
      navigator.clipboard.writeText(code).then(() => {
        this.textContent = '✓ Copié'; this.classList.add('copied');
        setTimeout(() => { this.textContent = '⎘ Copier'; this.classList.remove('copied'); }, 2000);
      });
    };
  });

  /* Affichage */
  const page = document.getElementById('projectPage');
  page.classList.add('open');
  page.scrollTo(0, 0);
  document.getElementById('ppCloseBtn').classList.add('visible');
  document.body.style.overflow = 'hidden';
  page.addEventListener('scroll', onPpScroll, { passive: true });
}

function tocGo(e, id) {
  e.preventDefault();
  const el   = document.getElementById(id);
  const page = document.getElementById('projectPage');
  if (el) page.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' });
}

function onPpScroll() {
  const page  = document.getElementById('projectPage');
  const secs  = page.querySelectorAll('.pp-section');
  const links = document.querySelectorAll('#ppTocList a');
  let active  = null;
  secs.forEach(s => { if (s.offsetTop - 120 <= page.scrollTop) active = s.id; });
  links.forEach(a => a.classList.toggle('toc-active', a.getAttribute('href') === '#' + active));
}

function closeProjectPage() {
  const page = document.getElementById('projectPage');
  page.classList.remove('open');
  page.removeEventListener('scroll', onPpScroll);
  document.getElementById('ppCloseBtn').classList.remove('visible');
  document.body.style.overflow = '';
}
