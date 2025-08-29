# FormsOCR - Plateforme d'OCR Intelligente

FormsOCR est une plateforme SaaS complète de reconnaissance optique de caractères (OCR) qui permet d'extraire et traiter automatiquement des données à partir de documents et formulaires. La solution combine une interface frontend moderne, un backend robuste et une base de données performante pour offrir une expérience utilisateur optimale.

## 🚀 Architecture & Technologies

### Frontend (Vercel)
- **Framework**: Next.js 15.2 avec Pages Router
- **Langage**: TypeScript
- **UI**: Tailwind CSS + shadcn/ui
- **Déploiement**: Vercel

### Backend (Railway)
- **Runtime**: Node.js avec TypeScript
- **Framework**: Express.js
- **Services**: OCR, traitement par lot, gestion des uploads
- **Déploiement**: Railway

### Base de données (Supabase)
- **Type**: PostgreSQL avec Supabase
- **Fonctionnalités**: Auth, Storage, Edge Functions
- **Hébergement**: Supabase Cloud

## 📋 Prérequis

- Node.js 18+ installé
- Un compte Vercel (pour le frontend)
- Un compte Railway (pour le backend)
- Un compte Supabase (pour la base de données)
- Git installé

## 🛠️ Installation Complète

### 1. Cloner le projet

```bash
git clone <votre-repo-url>
cd formsocr
npm install
```

### 2. Configuration Supabase (Base de données)

#### 2.1 Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez les informations suivantes :
   - `Project URL` (ex: https://votre-projet.supabase.co)
   - `anon public key`
   - `service_role key`

#### 2.2 Configurer la base de données

1. Dans le dashboard Supabase, allez dans l'éditeur SQL
2. Exécutez le script de création des tables :

```sql
-- Copier le contenu de supabase/schema.sql
```

3. Exécutez le script d'initialisation des données :

```sql
-- Copier le contenu de supabase/seed.sql
```

#### 2.3 Configurer l'authentification

1. Dans Settings → Authentication
2. Configurez les providers souhaités (Email, Google, etc.)
3. Définissez les URLs de redirection :
   - Site URL: `https://votre-domaine-vercel.vercel.app`
   - Redirect URLs: `https://votre-domaine-vercel.vercel.app/auth/callback`

#### 2.4 Configurer le Storage

1. Dans Storage, créez les buckets suivants :
   - `documents` (public)
   - `exports` (private)
   - `templates` (public)

### 3. Déploiement Backend sur Railway

#### 3.1 Préparer le backend

1. Créez un compte sur [railway.app](https://railway.app)
2. Connectez votre repository GitHub

#### 3.2 Déployer sur Railway

1. Dans Railway, cliquez sur "New Project"
2. Sélectionnez "Deploy from GitHub repo"
3. Choisissez votre repository
4. Configurez le service backend :
   - **Root Directory**: `/railway-backend`
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`

#### 3.3 Variables d'environnement Backend

Dans Railway, ajoutez ces variables d'environnement :

```bash
# Port
PORT=8080

# Base de données Supabase
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_SERVICE_KEY=votre-service-role-key

# Redis (optionnel pour le cache)
REDIS_URL=redis://localhost:6379

# JWT Secret
JWT_SECRET=votre-jwt-secret-tres-long-et-securise

# Upload Configuration
MAX_FILE_SIZE=10485760
ALLOWED_FILE_TYPES=image/jpeg,image/png,application/pdf

# OCR Configuration
OCR_PROVIDER=tesseract
OCR_LANGUAGE=fra+eng

# Rate Limiting
RATE_LIMIT_REQUESTS=100
RATE_LIMIT_WINDOW=900000

# CORS Origins
CORS_ORIGINS=https://votre-domaine-vercel.vercel.app

# Logging
LOG_LEVEL=info
LOG_FORMAT=json

# Health Check
HEALTH_CHECK_ENABLED=true
HEALTH_CHECK_INTERVAL=30000
```

#### 3.4 Obtenir l'URL du backend

Une fois déployé, Railway vous donnera une URL comme :
`https://votre-backend.railway.app`

Notez cette URL pour la configuration frontend.

### 4. Déploiement Frontend sur Vercel

#### 4.1 Préparer Vercel

1. Créez un compte sur [vercel.com](https://vercel.com)
2. Installez Vercel CLI : `npm i -g vercel`
3. Connectez-vous : `vercel login`

#### 4.2 Configuration des variables d'environnement

Créez un fichier `.env.local` à la racine :

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre-anon-key
SUPABASE_SERVICE_ROLE_KEY=votre-service-role-key

# Backend Railway
NEXT_PUBLIC_API_URL=https://votre-backend.railway.app

# Stripe (pour les paiements)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# NextAuth
NEXTAUTH_SECRET=votre-nextauth-secret
NEXTAUTH_URL=https://votre-domaine-vercel.vercel.app

# OCR Configuration
NEXT_PUBLIC_MAX_FILE_SIZE=10485760
NEXT_PUBLIC_SUPPORTED_FORMATS=jpg,jpeg,png,pdf

# Features Flags
NEXT_PUBLIC_ENABLE_BATCH_PROCESSING=true
NEXT_PUBLIC_ENABLE_TEMPLATES=true
NEXT_PUBLIC_ENABLE_EXPORTS=true
```

#### 4.3 Déployer sur Vercel

```bash
# Déploiement automatique
vercel --prod

# Ou via le dashboard Vercel
# 1. Importez votre repo GitHub
# 2. Configurez les variables d'environnement
# 3. Déployez
```

#### 4.4 Configuration Vercel

Dans le dashboard Vercel, ajoutez les variables d'environnement listées ci-dessus dans Settings → Environment Variables.

### 5. Configuration des intégrations

#### 5.1 Connecter Frontend → Backend

Le frontend communique avec le backend via l'URL Railway. Vérifiez que :

1. `NEXT_PUBLIC_API_URL` pointe vers votre backend Railway
2. Le backend accepte les requêtes depuis votre domaine Vercel (variable `CORS_ORIGINS`)

#### 5.2 Connecter Backend → Supabase

Le backend utilise Supabase pour :

1. **Authentification** : Validation des tokens JWT
2. **Base de données** : Stockage des projets et métadonnées
3. **Storage** : Upload et gestion des fichiers

#### 5.3 Tester les connexions

1. **Frontend → Backend** :
   ```bash
   curl https://votre-frontend.vercel.app/api/health
   ```

2. **Backend → Supabase** :
   ```bash
   curl https://votre-backend.railway.app/health
   ```

## 🔧 Configuration Avancée

### Stripe (Paiements)

1. Créez un compte Stripe
2. Récupérez vos clés API (test puis production)
3. Configurez les webhooks :
   - URL : `https://votre-domaine.vercel.app/api/stripe/webhook`
   - Événements : `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

### Monitoring & Analytics

1. **Vercel Analytics** : Activé automatiquement
2. **Railway Metrics** : Disponibles dans le dashboard
3. **Supabase Analytics** : Disponibles dans le dashboard

### Sécurité

1. **CORS** : Configuré pour accepter uniquement votre frontend
2. **Rate Limiting** : 100 requêtes par 15 minutes par IP
3. **Validation** : Toutes les entrées sont validées
4. **Auth** : JWT tokens avec expiration

## 🚀 Utilisation

### Interface Utilisateur

1. **Inscription/Connexion** : Via Supabase Auth
2. **Upload de documents** : Glisser-déposer ou sélection
3. **Configuration OCR** : Langues, zones d'intérêt (ROI)
4. **Traitement** : Automatique ou par lot
5. **Export** : CSV, JSON, formats personnalisés

### API Backend

```bash
# Health check
GET /health

# Upload document
POST /api/upload
Content-Type: multipart/form-data

# Process OCR
POST /api/ocr/process
{
  "fileId": "uuid",
  "language": "fra+eng",
  "roi": [{"x": 0, "y": 0, "width": 100, "height": 50}]
}

# Batch processing
POST /api/batch/process
{
  "fileIds": ["uuid1", "uuid2"],
  "config": {...}
}
```

## 📊 Monitoring

### Métriques importantes

- **Frontend** : Core Web Vitals, temps de chargement
- **Backend** : Temps de réponse, taux d'erreur, usage CPU/mémoire
- **Base de données** : Connexions actives, requêtes lentes

### Logs

- **Vercel** : Functions logs dans le dashboard
- **Railway** : Logs en temps réel dans le dashboard
- **Supabase** : Logs API et Auth dans le dashboard

## 🔍 Résolution de problèmes

### Erreurs courantes

1. **CORS Error** : Vérifiez la configuration `CORS_ORIGINS`
2. **Auth Failed** : Vérifiez les clés Supabase et JWT_SECRET
3. **Upload Failed** : Vérifiez les limites de taille et formats
4. **OCR Failed** : Vérifiez la configuration OCR et les ressources

### Debugging

1. Vérifiez les logs dans chaque plateforme
2. Testez les API endpoints individuellement
3. Vérifiez les variables d'environnement
4. Consultez les métriques de performance

## 📝 Développement Local

### Setup local complet

```bash
# 1. Clone et install
git clone <repo>
cd formsocr
npm install

# 2. Backend local
cd railway-backend
npm install
npm run dev

# 3. Frontend local
cd ../
npm run dev
```

### Variables locales

Créez `.env.local` avec toutes les variables listées ci-dessus.

### Base de données locale (optionnel)

```bash
# Avec Docker
docker run -p 5432:5432 -e POSTGRES_PASSWORD=password postgres:15

# Ou utilisez Supabase local
npx supabase start
```

## 📚 Documentation API

La documentation complète de l'API est disponible à :
`https://votre-backend.railway.app/docs`

## 🤝 Support

- **Issues** : Créez une issue sur GitHub
- **Documentation** : Consultez ce README
- **Contact** : support@formsocr.com

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**© 2025 FormsOCR - Plateforme d'OCR Intelligente**