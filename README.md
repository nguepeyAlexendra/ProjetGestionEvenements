# Guide de Test - Event App

## Comment tester la fonctionnalité d'inscription des participants

### Étape 1 : Créer un événement de test
1. Ouvrez `index.html` dans votre navigateur
2. Cliquez sur le bouton **"Créer un Événement"** (bouton vert en haut de la page ou dans la section hero)
3. Remplissez le formulaire :
   - Titre : "Conférence TypeScript"
   - Description : "Une conférence sur TypeScript"
   - Date : Choisissez une date future (ex: dans 1 semaine)
   - Lieu : "Paris"
   - Catégorie : "Conférence"
   - Capacité : "50"
4. Cliquez sur **"Créer l'événement"**
5. Vous serez redirigé vers la page d'accueil

### Étape 2 : Accéder au formulaire d'inscription
1. Sur la page d'accueil, vous verrez votre événement dans une carte
2. Cliquez sur le bouton **"Voir les détails"** en bas de la carte d'événement
3. Une modal s'ouvre avec :
   - Les détails complets de l'événement
   - **Un formulaire d'inscription en bas** avec :
     - Champ "Nom complet"
     - Champ "Email institutionnel"
     - Bouton "S'inscrire"

### Étape 3 : Tester l'inscription
1. Remplissez le formulaire :
   - Nom : "Jean Dupont"
   - Email : "jean.dupont@univ.fr"
2. Cliquez sur **"S'inscrire"**
3. Vous devriez voir un message de succès "Inscription réussie"
4. Le compteur d'inscrits dans la modal se met à jour automatiquement

### Étape 4 : Tester les validations
Testez les cas suivants pour vérifier que les validations fonctionnent :

#### Test 1 : Inscription doublée
- Essayez de vous inscrire à nouveau avec le même email
- **Résultat attendu** : Message d'erreur "Vous êtes déjà inscrit à cet événement"

#### Test 2 : Événement complet
- Créez un événement avec une capacité de 1
- Inscrivez-vous une fois
- Essayez de vous inscrire à nouveau
- **Résultat attendu** : Message "Cet événement est complet" et le formulaire est masqué

#### Test 3 : Événement passé
- Créez un événement avec une date passée (ex: hier)
- Ouvrez les détails
- **Résultat attendu** : Message "Cet événement est déjà terminé" et le formulaire est masqué

#### Test 4 : Validation du format email
- Essayez de vous inscrire avec un email invalide (ex: "test")
- **Résultat attendu** : Message d'erreur "Veuillez entrer une adresse email valide"

### Où se trouve le formulaire ?
Le formulaire d'inscription est intégré dans la **modal de détails d'événement**. Il n'y a pas de page séparée pour les participants - tout est géré depuis la modal des détails.

### Navigation rapide
- **Page d'accueil** : ![alt text](<Screenshot 2025-12-30 174351.png>)
- **Créer un événement** : ![alt text](<Screenshot 2025-12-30 174646.png>) (accessible via le bouton "Créer un Événement")
- **Formulaire d'inscription** :![alt text](<Screenshot 2025-12-30 180412.png>)  (accessible via "Voir les détails" sur chaque carte d'événement)

