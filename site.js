(function () {
  const SUPABASE_URL = 'https://hmjxyenbwmlppzhlnjao.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_eeebNygIBP3N8ZS80XMAFQ_yj0Lbu92';
  const authActionRoutes = ['password-reset', 'email-change'];
  let passwordRecoveryVerified = false;

  function getAuthActionFromLocation() {
    const queryAction = new URLSearchParams(window.location.search).get('authAction');
    if (authActionRoutes.indexOf(queryAction) !== -1) return queryAction;

    const hashParameters = new URLSearchParams(window.location.hash.slice(1));
    const type = hashParameters.get('type');
    if (type === 'recovery') return 'password-reset';
    if (type === 'email_change') return 'email-change';
    return null;
  }

  let pendingAuthAction = getAuthActionFromLocation();

  function getAuthRedirectUrl(action) {
    if (window.location.protocol === 'file:') return null;
    const redirectUrl = new URL(window.location.href);
    redirectUrl.search = '';
    redirectUrl.searchParams.set('authAction', action);
    redirectUrl.hash = '';
    return redirectUrl.toString();
  }

  const supabaseSdk = window.supabase;
  const authClient = supabaseSdk && supabaseSdk.createClient
    ? supabaseSdk.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
    : null;

  const translations = {
    en: {
      nav: {
        games: 'GAMES',
        news: 'NEWS',
        videos: 'VIDEOS',
        getLauncher: 'Get Launcher',
      },
      searchUi: {
        buttonLabel: 'Search users or games',
        searchLabel: 'Search',
        submitLabel: 'Run search',
        filterLabel: 'Search in',
        users: 'Users',
        games: 'Games',
        usersPlaceholder: 'Search users by nickname',
        gamesPlaceholder: 'Search games',
        searchRequired: 'Enter a search term.',
        searching: 'Searching…',
        searchError: 'Search failed.',
        noGames: 'No games are available to search yet.',
      },
      profile: {
        myProfile: 'My profile',
        searchRequired: 'Enter a nickname to search.',
        noResults: 'No profiles found.',
        searchError: 'Could not search profiles.',
        profileNotFound: 'This profile could not be found.',
        profileLoadError: 'Could not load this profile.',
        profileRequired: 'Sign in to search profiles.',
        publicProfile: 'Dicky Launcher profile',
        backToSearch: 'Back to search',
        editProfile: 'Edit profile',
        nicknameRequired: 'Set a nickname in Account settings to make your profile discoverable.',
      },
      news: {
        title: 'News',
        empty: 'No news yet.',
      },
      countdown: {
        title: 'Pațani Theft And Crime Balți City Cover Reveal',
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
        watch: 'Watch',
      },
      auth: {
        signIn: 'Sign in',
        signInTitle: 'Sign in to your account',
        signInSubtitle: 'Enter your details below to continue.',
        createTitle: 'Create your account',
        createSubtitle: 'Create an account to get started.',
        noAccount: "Don't have an account?",
        alreadyAccount: 'Already have an account?',
        createOne: 'Create one',
        createAccount: 'Create account',
        unavailable: 'Could not load Supabase authentication. Check your internet connection and reload this page.',
        passwordLength: 'Password must be between 8 and 128 characters.',
        passwordMismatch: 'The passwords do not match.',
        signupConfirmation: 'Account created. Check your email for a confirmation link before signing in.',
        passwordResetTitle: 'Choose a new password',
        passwordResetSubtitle: 'Use this page after opening the password change link in your email.',
        passwordResetSuccess: 'Your password has been updated. You can now sign in with the new password.',
        passwordResetExpired: 'This password link is invalid or has expired. Request a new link and try again.',
        passwordResetWaiting: 'Open this page from a valid password-change link in your email. If you do not have one, request a new link from your account.',
        emailChangeTitle: 'Confirm your email change',
        emailChangeSuccess: 'This confirmation link was processed. If you also received a link at your previous email address, open it to finish the change.',
        emailChangeError: 'This email link is invalid or has expired. Return to your account and request a new link.',
        backToSignIn: 'Back to sign in',
      },
      account: {
        title: 'Account',
        signOut: 'Sign out',
        userMenu: 'User account',
        back: 'Back to launcher',
        eyebrow: 'ACCOUNT SETTINGS',
        close: 'Close account settings',
        description: 'Manage your profile, sign-in details, language, and account.',
        profile: 'Profile',
        security: 'Security',
        regional: 'Regional',
        navigation: 'Account settings',
        profileDetails: 'Profile Details',
        securityDetails: 'Security',
        regionalDetails: 'Regional Details',
        help: 'Account profile settings',
        notSet: 'Not set',
        password: 'Password',
        passwordHidden: 'Password is hidden',
        editEmail: 'Edit email',
        editPassword: 'Edit password',
        editNickname: 'Edit nickname',
        profilePicture: 'Profile picture',
        chooseProfilePicture: 'Choose an image',
        profilePictures: 'Profile pictures',
        avatarSaved: 'Profile picture saved.',
        avatarSaveError: 'Could not save this profile picture.',
        nickname: 'Nickname',
        saveNickname: 'Save nickname',
        nicknameSaved: 'Nickname saved.',
        nicknameTooLong: 'Nickname must be 32 characters or fewer.',
        email: 'Email address',
        emailPlaceholder: 'you@example.com',
        newEmail: 'New email address',
        changeEmail: 'Change email',
        emailConfirmation: 'Check your email inboxes to confirm the address change. Your current email stays active until confirmation is complete.',
        emailChanged: 'Your email address has been changed.',
        passwordLinkDescription: 'We’ll email a secure link to your current address so you can set a new password.',
        sendPasswordResetLink: 'Email me a password change link',
        passwordResetSent: 'A password change link was sent to your current email address.',
        changePassword: 'Change password',
        currentPassword: 'Current password',
        newPassword: 'New password',
        confirmPassword: 'Confirm password',
        passwordPlaceholder: 'Enter your password',
        confirmPasswordPlaceholder: 'Enter your password again',
        updatePassword: 'Save new password',
        passwordSaved: 'Password updated.',
        language: 'Language',
        saveLanguage: 'Save language',
        languageSaved: 'Language preference saved.',
        deleteTitle: 'Delete account',
        deleteWarning: 'This permanently deletes your account. This action cannot be undone.',
        deleteConfirmation: 'Type DELETE to confirm',
        deleteButton: 'Permanently delete account',
        deleteConfirmationError: 'Enter DELETE exactly to confirm account deletion.',
        deletePasswordError: 'Enter your current password to confirm account deletion.',
        invalidPassword: 'The current password is incorrect.',
        sessionExpired: 'Your session has expired. Sign in again and retry.',
        deletionSuccess: 'Your account has been permanently deleted.',
        deletionError: 'Could not delete the account. Check your password and try again.',
        localSignOutError: 'The account was deleted, but this browser could not clear the local session. Please sign out manually.',
        storageDeletionError: 'Could not delete the account because it still owns uploaded files. Contact support.',
      },
      language: {
        english: 'English',
        hungarian: 'Hungarian',
        romanian: 'Romanian',
      },
      download: {
        tagline: 'Find and launch your games from one place.',
        button: 'Download for Windows',
        features: 'Launcher features',
        updates: 'Launcher updates',
        unavailable: 'The Windows launcher download is not available yet.',
      },
    },
    hu: {
      nav: {
        games: 'JÁTÉKOK',
        news: 'HÍREK',
        videos: 'VIDEÓK',
        getLauncher: 'Launcher letöltése',
      },
      searchUi: {
        buttonLabel: 'Felhasználók vagy játékok keresése',
        searchLabel: 'Keresés',
        submitLabel: 'Keresés indítása',
        filterLabel: 'Keresés itt',
        users: 'Felhasználók',
        games: 'Játékok',
        usersPlaceholder: 'Felhasználók keresése becenév alapján',
        gamesPlaceholder: 'Játékok keresése',
        searchRequired: 'Adj meg egy keresési kifejezést.',
        searching: 'Keresés…',
        searchError: 'A keresés nem sikerült.',
        noGames: 'Még nem érhetők el kereshető játékok.',
      },
      profile: {
        myProfile: 'Saját profil',
        searchRequired: 'Adj meg egy becenevet a kereséshez.',
        noResults: 'Nem található profil.',
        searchError: 'A profilok keresése nem sikerült.',
        profileNotFound: 'Ez a profil nem található.',
        profileLoadError: 'A profil betöltése nem sikerült.',
        profileRequired: 'A profilkereséshez jelentkezz be.',
        publicProfile: 'Dicky Launcher-profil',
        backToSearch: 'Vissza a kereséshez',
        editProfile: 'Profil szerkesztése',
        nicknameRequired: 'A profil láthatóságához állíts be becenevet a fiókbeállításokban.',
      },
      news: {
        title: 'Hírek',
        empty: 'Még nincsenek hírek.',
      },
      countdown: {
        title: 'Pațani Theft And Crime Balți City Cover Reveal',
        days: 'Nap',
        hours: 'Óra',
        minutes: 'Perc',
        seconds: 'Másodperc',
        watch: 'Megtekintés',
      },
      auth: {
        signIn: 'Bejelentkezés',
        signInTitle: 'Jelentkezz be a fiókodba',
        signInSubtitle: 'A folytatáshoz add meg az adataidat.',
        createTitle: 'Fiók létrehozása',
        createSubtitle: 'Hozd létre a fiókodat a kezdéshez.',
        noAccount: 'Még nincs fiókod?',
        alreadyAccount: 'Már van fiókod?',
        createOne: 'Fiók létrehozása',
        createAccount: 'Fiók létrehozása',
        unavailable: 'A Supabase-hitelesítés nem tölthető be. Ellenőrizd az internetkapcsolatot, majd töltsd újra az oldalt.',
        passwordLength: 'A jelszónak 8 és 128 karakter között kell lennie.',
        passwordMismatch: 'A jelszavak nem egyeznek.',
        signupConfirmation: 'A fiók létrejött. Bejelentkezés előtt erősítsd meg az e-mail-címedet.',
        passwordResetTitle: 'Új jelszó beállítása',
        passwordResetSubtitle: 'Ezt az oldalt az e-mailben kapott jelszómódosító hivatkozás megnyitása után használd.',
        passwordResetSuccess: 'A jelszó frissült. Most már bejelentkezhetsz az új jelszóval.',
        passwordResetExpired: 'A jelszóhivatkozás érvénytelen vagy lejárt. Kérj új hivatkozást, majd próbáld újra.',
        passwordResetWaiting: 'Ezt az oldalt az e-mailben kapott érvényes jelszómódosító hivatkozásból nyisd meg. Ha nincs ilyen hivatkozásod, kérj újat a fiókodból.',
        emailChangeTitle: 'E-mail-cím módosításának megerősítése',
        emailChangeSuccess: 'A megerősítő hivatkozás feldolgozása megtörtént. Ha a régi e-mail-címedre is kaptál hivatkozást, nyisd meg a módosítás befejezéséhez.',
        emailChangeError: 'Az e-mail-hivatkozás érvénytelen vagy lejárt. Kérj új hivatkozást a fiókodból.',
        backToSignIn: 'Vissza a bejelentkezéshez',
      },
      account: {
        title: 'Fiók',
        signOut: 'Kijelentkezés',
        userMenu: 'Felhasználói fiók',
        back: 'Vissza a launcherhez',
        eyebrow: 'FIÓKBEÁLLÍTÁSOK',
        close: 'Fiókbeállítások bezárása',
        description: 'Kezeld a profilodat, a bejelentkezési adataidat, a nyelvet és a fiókodat.',
        profile: 'Profil',
        security: 'Biztonság',
        regional: 'Területi beállítások',
        navigation: 'Fiókbeállítások',
        profileDetails: 'Profil adatai',
        securityDetails: 'Biztonság',
        regionalDetails: 'Területi adatok',
        help: 'Profilbeállítások',
        notSet: 'Nincs megadva',
        password: 'Jelszó',
        passwordHidden: 'A jelszó rejtett',
        editEmail: 'E-mail-cím szerkesztése',
        editPassword: 'Jelszó szerkesztése',
        editNickname: 'Becenév szerkesztése',
        profilePicture: 'Profilkép',
        chooseProfilePicture: 'Válassz képet',
        profilePictures: 'Profilképek',
        avatarSaved: 'A profilkép mentve.',
        avatarSaveError: 'A profilképet nem sikerült menteni.',
        nickname: 'Becenév',
        saveNickname: 'Becenév mentése',
        nicknameSaved: 'A becenév mentve.',
        nicknameTooLong: 'A becenév legfeljebb 32 karakter lehet.',
        email: 'E-mail-cím',
        emailPlaceholder: 'te@pelda.hu',
        newEmail: 'Új e-mail-cím',
        changeEmail: 'E-mail-cím módosítása',
        emailConfirmation: 'A módosítás megerősítéséhez ellenőrizd az e-mail-fiókjaidat. A jelenlegi e-mail-címed az ellenőrzésig aktív marad.',
        emailChanged: 'Az e-mail-címed módosult.',
        passwordLinkDescription: 'Biztonságos hivatkozást küldünk a jelenlegi e-mail-címedre, ahol új jelszót állíthatsz be.',
        sendPasswordResetLink: 'Jelszómódosító hivatkozás küldése',
        passwordResetSent: 'Elküldtük a jelszómódosító hivatkozást a jelenlegi e-mail-címedre.',
        changePassword: 'Jelszó módosítása',
        currentPassword: 'Jelenlegi jelszó',
        newPassword: 'Új jelszó',
        confirmPassword: 'Jelszó megerősítése',
        passwordPlaceholder: 'Add meg a jelszavadat',
        confirmPasswordPlaceholder: 'Add meg újra a jelszavadat',
        updatePassword: 'Új jelszó mentése',
        passwordSaved: 'A jelszó frissítve.',
        language: 'Nyelv',
        saveLanguage: 'Nyelv mentése',
        languageSaved: 'A nyelvi beállítás mentve.',
        deleteTitle: 'Fiók törlése',
        deleteWarning: 'A fiók véglegesen törlődik. Ez a művelet nem vonható vissza.',
        deleteConfirmation: 'A megerősítéshez írd be: DELETE',
        deleteButton: 'Fiók végleges törlése',
        deleteConfirmationError: 'A fiók törlésének megerősítéséhez pontosan írd be: DELETE.',
        deletePasswordError: 'A fiók törlésének megerősítéséhez add meg a jelenlegi jelszavadat.',
        invalidPassword: 'A jelenlegi jelszó helytelen.',
        sessionExpired: 'A munkamenet lejárt. Jelentkezz be újra, majd próbáld meg ismét.',
        deletionSuccess: 'A fiók véglegesen törölve lett.',
        deletionError: 'A fiók nem törölhető. Ellenőrizd a jelszavadat, majd próbáld újra.',
        localSignOutError: 'A fiók törölve lett, de a böngésző nem tudta törölni a helyi munkamenetet. Jelentkezz ki manuálisan.',
        storageDeletionError: 'A fiók nem törölhető, mert feltöltött fájlok tartoznak hozzá. Vedd fel a kapcsolatot az ügyfélszolgálattal.',
      },
      language: {
        english: 'Angol',
        hungarian: 'Magyar',
        romanian: 'Román',
      },
      download: {
        tagline: 'Keresd meg és indítsd el a játékaidat egy helyről.',
        button: 'Letöltés Windowsra',
        features: 'Launcher funkciói',
        updates: 'Launcher-frissítések',
        unavailable: 'A Windows launcher letöltése még nem érhető el.',
      },
    },
    ro: {
      nav: {
        games: 'JOCURI',
        news: 'ȘTIRI',
        videos: 'VIDEO',
        getLauncher: 'Descarcă launcherul',
      },
      searchUi: {
        buttonLabel: 'Caută utilizatori sau jocuri',
        searchLabel: 'Caută',
        submitLabel: 'Pornește căutarea',
        filterLabel: 'Caută în',
        users: 'Utilizatori',
        games: 'Jocuri',
        usersPlaceholder: 'Caută utilizatori după poreclă',
        gamesPlaceholder: 'Caută jocuri',
        searchRequired: 'Introdu un termen de căutare.',
        searching: 'Se caută…',
        searchError: 'Căutarea nu a reușit.',
        noGames: 'Nu există încă jocuri disponibile pentru căutare.',
      },
      profile: {
        myProfile: 'Profilul meu',
        searchRequired: 'Introdu o poreclă pentru căutare.',
        noResults: 'Nu a fost găsit niciun profil.',
        searchError: 'Profilurile nu au putut fi căutate.',
        profileNotFound: 'Acest profil nu a fost găsit.',
        profileLoadError: 'Profilul nu a putut fi încărcat.',
        profileRequired: 'Autentifică-te pentru a căuta profiluri.',
        publicProfile: 'Profil Dicky Launcher',
        backToSearch: 'Înapoi la căutare',
        editProfile: 'Editează profilul',
        nicknameRequired: 'Setează o poreclă în setările contului pentru ca profilul să poată fi găsit.',
      },
      news: {
        title: 'Știri',
        empty: 'Nu există știri momentan.',
      },
      countdown: {
        title: 'Pațani Theft And Crime Balți City Cover Reveal',
        days: 'Zile',
        hours: 'Ore',
        minutes: 'Minute',
        seconds: 'Secunde',
        watch: 'Urmărește',
      },
      auth: {
        signIn: 'Autentificare',
        signInTitle: 'Autentifică-te în cont',
        signInSubtitle: 'Introdu datele de mai jos pentru a continua.',
        createTitle: 'Creează-ți contul',
        createSubtitle: 'Creează un cont pentru a începe.',
        noAccount: 'Nu ai un cont?',
        alreadyAccount: 'Ai deja un cont?',
        createOne: 'Creează un cont',
        createAccount: 'Creează contul',
        unavailable: 'Autentificarea Supabase nu s-a putut încărca. Verifică conexiunea la internet și reîncarcă pagina.',
        passwordLength: 'Parola trebuie să aibă între 8 și 128 de caractere.',
        passwordMismatch: 'Parolele nu se potrivesc.',
        signupConfirmation: 'Contul a fost creat. Confirmă adresa de e-mail înainte de autentificare.',
        passwordResetTitle: 'Alege o parolă nouă',
        passwordResetSubtitle: 'Folosește această pagină după ce deschizi linkul de schimbare a parolei primit prin e-mail.',
        passwordResetSuccess: 'Parola a fost actualizată. Te poți autentifica acum cu noua parolă.',
        passwordResetExpired: 'Linkul pentru parolă este invalid sau a expirat. Solicită un link nou și încearcă din nou.',
        passwordResetWaiting: 'Deschide această pagină dintr-un link valid de schimbare a parolei primit prin e-mail. Dacă nu ai un link, solicită unul nou din cont.',
        emailChangeTitle: 'Confirmă schimbarea adresei de e-mail',
        emailChangeSuccess: 'Linkul de confirmare a fost procesat. Dacă ai primit un link și la adresa veche, deschide-l pentru a finaliza schimbarea.',
        emailChangeError: 'Linkul de e-mail este invalid sau a expirat. Solicită un link nou din contul tău.',
        backToSignIn: 'Înapoi la autentificare',
      },
      account: {
        title: 'Cont',
        signOut: 'Deconectare',
        userMenu: 'Contul utilizatorului',
        back: 'Înapoi la launcher',
        eyebrow: 'SETĂRILE CONTULUI',
        close: 'Închide setările contului',
        description: 'Gestionează-ți profilul, datele de autentificare, limba și contul.',
        profile: 'Profil',
        security: 'Securitate',
        regional: 'Regional',
        navigation: 'Setările contului',
        profileDetails: 'Detalii profil',
        securityDetails: 'Securitate',
        regionalDetails: 'Detalii regionale',
        help: 'Setările profilului contului',
        notSet: 'Nesetat',
        password: 'Parolă',
        passwordHidden: 'Parola este ascunsă',
        editEmail: 'Editează adresa de e-mail',
        editPassword: 'Editează parola',
        editNickname: 'Editează porecla',
        profilePicture: 'Poză de profil',
        chooseProfilePicture: 'Alege o imagine',
        profilePictures: 'Poze de profil',
        avatarSaved: 'Poza de profil a fost salvată.',
        avatarSaveError: 'Poza de profil nu a putut fi salvată.',
        nickname: 'Poreclă',
        saveNickname: 'Salvează porecla',
        nicknameSaved: 'Porecla a fost salvată.',
        nicknameTooLong: 'Porecla poate avea cel mult 32 de caractere.',
        email: 'Adresă de e-mail',
        emailPlaceholder: 'tu@exemplu.ro',
        newEmail: 'Adresă de e-mail nouă',
        changeEmail: 'Schimbă adresa de e-mail',
        emailConfirmation: 'Verifică adresele de e-mail pentru a confirma schimbarea. Adresa actuală rămâne activă până la confirmare.',
        emailChanged: 'Adresa de e-mail a fost schimbată.',
        passwordLinkDescription: 'Îți vom trimite un link securizat la adresa actuală pentru a seta o parolă nouă.',
        sendPasswordResetLink: 'Trimite-mi linkul de schimbare a parolei',
        passwordResetSent: 'Linkul de schimbare a parolei a fost trimis la adresa actuală.',
        changePassword: 'Schimbă parola',
        currentPassword: 'Parola actuală',
        newPassword: 'Parolă nouă',
        confirmPassword: 'Confirmă parola',
        passwordPlaceholder: 'Introdu parola',
        confirmPasswordPlaceholder: 'Introdu parola din nou',
        updatePassword: 'Salvează parola nouă',
        passwordSaved: 'Parola a fost actualizată.',
        language: 'Limbă',
        saveLanguage: 'Salvează limba',
        languageSaved: 'Preferința de limbă a fost salvată.',
        deleteTitle: 'Șterge contul',
        deleteWarning: 'Contul va fi șters definitiv. Această acțiune nu poate fi anulată.',
        deleteConfirmation: 'Tastează DELETE pentru confirmare',
        deleteButton: 'Șterge definitiv contul',
        deleteConfirmationError: 'Tastează exact DELETE pentru a confirma ștergerea contului.',
        deletePasswordError: 'Introdu parola actuală pentru a confirma ștergerea contului.',
        invalidPassword: 'Parola actuală este incorectă.',
        sessionExpired: 'Sesiunea a expirat. Autentifică-te din nou și încearcă iar.',
        deletionSuccess: 'Contul a fost șters definitiv.',
        deletionError: 'Contul nu a putut fi șters. Verifică parola și încearcă din nou.',
        localSignOutError: 'Contul a fost șters, dar browserul nu a putut șterge sesiunea locală. Deconectează-te manual.',
        storageDeletionError: 'Contul nu poate fi șters deoarece deține fișiere încărcate. Contactează serviciul de asistență.',
      },
      language: {
        english: 'Engleză',
        hungarian: 'Maghiară',
        romanian: 'Română',
      },
      download: {
        tagline: 'Găsește și pornește jocurile tale dintr-un singur loc.',
        button: 'Descarcă pentru Windows',
        features: 'Funcțiile launcherului',
        updates: 'Actualizări launcher',
        unavailable: 'Descărcarea launcherului pentru Windows nu este disponibilă încă.',
      },
    },
  };
  const supportedLanguages = ['en', 'hu', 'ro'];
  const countdownStorageKey = 'bastostudios-home-countdown-end-v1';
  const profileAvatarFiles = new Set([
    'bsimage.png',
    'bsimageb.png',
    'bsimagew.png',
    'ptcbcimage.png',
    'ptcbcimageb.png',
    'ptcbcimagew.png',
  ]);

  const pages = new Map([
    ['home', document.getElementById('page-home')],
    ['news', document.getElementById('page-news')],
    ['videos', document.getElementById('page-videos')],
    ['profile', document.getElementById('page-profile')],
    ['signin', document.getElementById('page-signin')],
    ['launcher', document.getElementById('page-launcher')],
    ['account', document.getElementById('page-account')],
    ['password-reset', document.getElementById('page-password-reset')],
    ['email-change', document.getElementById('page-email-change')],
  ]);
  const gamesToggle = document.getElementById('games-toggle');
  const gamesPanel = document.getElementById('games-panel');
  const searchToggle = document.getElementById('search-toggle');
  const searchPanel = document.getElementById('search-panel');
  const globalSearchForm = document.getElementById('global-search-form');
  const globalSearchInput = document.getElementById('global-search-input');
  const globalSearchFilter = document.getElementById('global-search-filter');
  const globalSearchStatus = document.getElementById('global-search-status');
  const globalSearchResults = document.getElementById('global-search-results');
  const signInLink = document.getElementById('sign-in-link');
  const userAccount = document.getElementById('user-account');
  const accountSettingsButton = document.getElementById('account-settings');
  const myProfileButton = document.getElementById('my-profile-button');
  const accountButton = document.getElementById('account-button');
  const accountAvatarImage = document.getElementById('account-avatar-image');
  const accountAvatarFallback = accountButton.querySelector('.account-icon');
  const accountMenu = document.getElementById('account-menu');
  const accountName = document.getElementById('account-name');
  const accountEmail = document.getElementById('account-email');
  const accountEmailValue = document.getElementById('account-email-value');
  const accountNicknameValue = document.getElementById('account-nickname-value');
  const accountNotice = document.getElementById('account-notice');
  const signOutButton = document.getElementById('sign-out');
  const accountForm = document.getElementById('account-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');
  const confirmPasswordField = document.getElementById('confirm-password-field');
  const authNotice = document.getElementById('auth-notice');
  const downloadNotice = document.getElementById('download-notice');
  let authMode = 'login';
  let activeLanguage = 'en';
  let activeAccountTab = 'profile';
  let activeRoute = 'home';
  let profileReturnRoute = '#home';
  const panelCloseTimers = new WeakMap();

  function translate(key) {
    const parts = key.split('.');
    let value = translations[activeLanguage];
    let fallback = translations.en;
    for (let index = 0; index < parts.length; index += 1) {
      value = value && value[parts[index]];
      fallback = fallback && fallback[parts[index]];
    }
    return typeof value === 'string' ? value : fallback || key;
  }

  function updateDocumentTitle(route) {
    const titles = {
      news: translate('news.title'),
      videos: translate('nav.videos'),
      profile: translate('profile.publicProfile'),
      signin: translate('auth.signIn'),
      launcher: translate('nav.getLauncher'),
      account: translate('account.title'),
      'password-reset': translate('auth.passwordResetTitle'),
      'email-change': translate('auth.emailChangeTitle'),
    };
    document.title = titles[route]
      ? titles[route] + ' | BastoStudios Games'
      : 'BastoStudios Games';
  }

  function applyLanguage(language) {
    activeLanguage = supportedLanguages.indexOf(language) === -1 ? 'en' : language;
    document.documentElement.lang = activeLanguage;
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
      element.placeholder = translate(element.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
      element.setAttribute('aria-label', translate(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (element) {
      element.title = translate(element.dataset.i18nTitle);
    });
    const languageChoice = document.getElementById('language-choice');
    if (languageChoice) languageChoice.value = activeLanguage;
    renderAuthMode();
    renderAccountTab(activeAccountTab);
    updateSearchFilter();
    updateDocumentTitle(activeRoute);
  }

  function startHomeCountdown() {
    const countdownValues = {
      days: document.getElementById('countdown-days'),
      hours: document.getElementById('countdown-hours'),
      minutes: document.getElementById('countdown-minutes'),
      seconds: document.getElementById('countdown-seconds'),
    };
    const watchButton = document.getElementById('watch-button');
    if (
      !watchButton ||
      Object.values(countdownValues).some(function (element) { return !element; })
    ) return;

    const savedDeadline = Number(window.localStorage.getItem(countdownStorageKey));
    let deadline = Number.isFinite(savedDeadline) && savedDeadline > 0
      ? savedDeadline
      : Date.now() + 24 * 60 * 60 * 1000;
    if (!(Number.isFinite(savedDeadline) && savedDeadline > 0)) {
      window.localStorage.setItem(countdownStorageKey, String(deadline));
    }

    let interval;
    function updateCountdown() {
      const remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      countdownValues.days.textContent = String(Math.floor(remainingSeconds / 86400)).padStart(2, '0');
      countdownValues.hours.textContent = String(Math.floor((remainingSeconds % 86400) / 3600)).padStart(2, '0');
      countdownValues.minutes.textContent = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
      countdownValues.seconds.textContent = String(remainingSeconds % 60).padStart(2, '0');
      if (remainingSeconds === 0) {
        watchButton.removeAttribute('aria-disabled');
        watchButton.removeAttribute('tabindex');
        window.clearInterval(interval);
      }
    }

    window.addEventListener('storage', function (event) {
      if (event.key !== countdownStorageKey || event.newValue === null) return;
      const sharedDeadline = Number(event.newValue);
      if (!Number.isFinite(sharedDeadline) || sharedDeadline <= 0) return;
      deadline = sharedDeadline;
      updateCountdown();
    });

    watchButton.addEventListener('click', function (event) {
      if (watchButton.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
      }
    });
    updateCountdown();
    interval = window.setInterval(updateCountdown, 1000);
  }

  function renderAccountTab(tab) {
    const titles = {
      profile: 'account.profileDetails',
      security: 'account.securityDetails',
      regional: 'account.regionalDetails',
    };
    activeAccountTab = titles[tab] ? tab : 'profile';
    document.querySelectorAll('[data-account-tab]').forEach(function (button) {
      const selected = button.dataset.accountTab === activeAccountTab;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    document.querySelectorAll('.account-tab-panel').forEach(function (panel) {
      panel.hidden = panel.id !== 'account-' + activeAccountTab;
    });
    document.getElementById('account-page-title').textContent =
      translate(titles[activeAccountTab]);
  }

  function showAuthNotice(message, isError) {
    authNotice.textContent = message;
    authNotice.classList.toggle('error', Boolean(isError));
    authNotice.hidden = !message;
  }

  function setAccountMenuOpen(isOpen) {
    accountMenu.hidden = !isOpen;
    accountButton.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      accountNotice.textContent = '';
      accountNotice.hidden = true;
    }
  }

  function updateAccountUI(session) {
    signInLink.hidden = Boolean(session);
    userAccount.hidden = !session;
    const user = session && session.user ? session.user : null;
    const metadata = user && user.user_metadata ? user.user_metadata : {};
    accountName.textContent = metadata.nickname || '';
    accountName.hidden = !accountName.textContent;
    accountEmail.textContent = session && session.user && session.user.email
      ? session.user.email
      : '';
    accountEmailValue.textContent = accountEmail.textContent;
    applyLanguage(metadata.language);
    accountNicknameValue.textContent = metadata.nickname || translate('account.notSet');
    setAvatarSelection(metadata.avatar);
    setSettingsStatus(document.getElementById('profile-avatar-status'), '');
    setAccountAvatar(metadata.avatar);
    if (!session) setAccountMenuOpen(false);
  }

  function getProfileAvatarUrl(filename) {
    return profileAvatarFiles.has(filename) ? './profileimages/' + filename : '';
  }

  function setAccountAvatar(filename) {
    const avatarUrl = getProfileAvatarUrl(filename);
    accountAvatarImage.hidden = !avatarUrl;
    accountAvatarFallback.hidden = Boolean(avatarUrl);
    if (avatarUrl) accountAvatarImage.src = avatarUrl;
    else accountAvatarImage.removeAttribute('src');
  }

  function setAvatarSelection(filename) {
    document.querySelectorAll('.profile-avatar-option').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.avatar === filename));
    });
  }

  async function ensurePublicProfile(user) {
    const metadata = user.user_metadata || {};
    const nickname = typeof metadata.nickname === 'string' ? metadata.nickname.trim() : '';
    if (nickname.length > 32) throw new Error(translate('account.nicknameTooLong'));
    const avatar = profileAvatarFiles.has(metadata.avatar) ? metadata.avatar : null;
    const result = await authClient
      .from('profiles')
      .upsert({
        id: user.id,
        nickname: nickname || null,
        avatar: avatar,
      }, { onConflict: 'id' })
      .select('id,nickname,avatar')
      .single();
    if (result.error) throw result.error;
    return result.data;
  }

  function setProfileStatus(element, message, isError) {
    element.textContent = message;
    element.classList.toggle('error', Boolean(isError));
    element.hidden = !message;
  }

  function renderProfileResults(profiles) {
    const results = globalSearchResults;
    while (results.firstChild) results.removeChild(results.firstChild);
    profiles.forEach(function (profile) {
      const button = document.createElement('button');
      button.className = 'profile-result';
      button.type = 'button';
      button.setAttribute('aria-label', profile.nickname);
      const avatarUrl = getProfileAvatarUrl(profile.avatar);
      if (avatarUrl) {
        const image = document.createElement('img');
        image.src = avatarUrl;
        image.alt = '';
        button.appendChild(image);
      } else {
        const fallback = document.createElement('span');
        fallback.className = 'profile-result-fallback material-symbols-outlined';
        fallback.setAttribute('aria-hidden', 'true');
        fallback.textContent = 'person';
        button.appendChild(fallback);
      }
      const name = document.createElement('span');
      name.className = 'profile-result-name';
      name.textContent = profile.nickname;
      button.appendChild(name);
      button.addEventListener('click', function () {
        profileReturnRoute = window.location.hash || '#home';
        closeSearchPanel();
        window.location.hash = '#profile/' + encodeURIComponent(profile.id);
      });
      results.appendChild(button);
    });
  }

  async function searchProfiles(query) {
    if (!query || query.length > 32) throw new Error(translate('profile.searchRequired'));
    const user = await getAuthenticatedUser();
    await ensurePublicProfile(user);
    const escapedQuery = query.replace(/[\\%_]/g, '\\$&');
    const result = await authClient
      .from('profiles')
      .select('id,nickname,avatar')
      .not('nickname', 'is', null)
      .ilike('nickname', escapedQuery + '%')
      .order('nickname', { ascending: true })
      .limit(20);
    if (result.error) throw result.error;
    return result.data;
  }

  function getSearchableGames(query) {
    const normalizedQuery = query.toLocaleLowerCase();
    return Array.from(document.querySelectorAll('[data-game-title]'))
      .map(function (element) {
        return {
          element: element,
          title: (element.dataset.gameTitle || '').trim(),
        };
      })
      .filter(function (game) {
        return game.title && game.title.toLocaleLowerCase().includes(normalizedQuery);
      });
  }

  function renderGameResults(games) {
    while (globalSearchResults.firstChild) globalSearchResults.removeChild(globalSearchResults.firstChild);
    games.forEach(function (game) {
      const button = document.createElement('button');
      button.className = 'profile-result game-result';
      button.type = 'button';
      button.setAttribute('aria-label', game.title);
      const icon = document.createElement('span');
      icon.className = 'profile-result-fallback material-symbols-outlined';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = 'sports_esports';
      button.appendChild(icon);
      const name = document.createElement('span');
      name.className = 'profile-result-name';
      name.textContent = game.title;
      button.appendChild(name);
      button.addEventListener('click', function () {
        closeSearchPanel();
        game.element.click();
      });
      globalSearchResults.appendChild(button);
    });
  }

  function updateSearchFilter() {
    const searchingUsers = globalSearchFilter.value === 'users';
    globalSearchInput.placeholder = translate(
      searchingUsers ? 'searchUi.usersPlaceholder' : 'searchUi.gamesPlaceholder',
    );
    globalSearchInput.maxLength = searchingUsers ? 32 : 128;
    if (searchingUsers && globalSearchInput.value.length > 32) {
      globalSearchInput.value = globalSearchInput.value.slice(0, 32);
    }
    globalSearchStatus.textContent = '';
    globalSearchStatus.hidden = true;
    while (globalSearchResults.firstChild) globalSearchResults.removeChild(globalSearchResults.firstChild);
  }

  async function loadProfilePage(profileRef) {
    const status = document.getElementById('profile-view-status');
    const nicknameElement = document.getElementById('view-profile-nickname');
    const avatarImage = document.getElementById('view-profile-avatar');
    const avatarFallback = document.getElementById('view-profile-avatar-fallback');
    const settingsButton = document.getElementById('profile-settings-button');
    setProfileStatus(status, '', false);
    nicknameElement.textContent = '';
    avatarImage.hidden = true;
    avatarImage.removeAttribute('src');
    avatarFallback.hidden = false;
    settingsButton.hidden = profileRef !== 'me';

    try {
      let profile;
      if (profileRef === 'me') {
        profile = await ensurePublicProfile(await getAuthenticatedUser());
      } else {
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(profileRef)) {
          setProfileStatus(status, translate('profile.profileNotFound'), true);
          return;
        }
        await getAuthenticatedUser();
        const result = await authClient
          .from('profiles')
          .select('id,nickname,avatar')
          .eq('id', profileRef)
          .maybeSingle();
        if (result.error) throw result.error;
        profile = result.data;
        if (!profile) {
          setProfileStatus(status, translate('profile.profileNotFound'), true);
          return;
        }
      }

      nicknameElement.textContent = profile.nickname || translate('account.notSet');
      const avatarUrl = getProfileAvatarUrl(profile.avatar);
      if (avatarUrl) {
        avatarImage.src = avatarUrl;
        avatarImage.hidden = false;
        avatarFallback.hidden = true;
      }
    } catch (error) {
      setProfileStatus(
        status,
        error.message || translate('profile.profileLoadError'),
        true,
      );
    }
  }

  function closeGamesPanel() {
    setExpandablePanel(gamesPanel, gamesToggle, false);
  }

  function closeSearchPanel() {
    setExpandablePanel(searchPanel, searchToggle, false);
  }

  function setExpandablePanel(panel, toggle, isOpen) {
    const closeTimer = panelCloseTimers.get(panel);
    if (closeTimer) window.clearTimeout(closeTimer);
    panelCloseTimers.delete(panel);

    toggle.setAttribute('aria-expanded', String(isOpen));
    panel.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      panel.hidden = false;
      window.requestAnimationFrame(function () {
        if (toggle.getAttribute('aria-expanded') === 'true') {
          panel.classList.add('is-open');
        }
      });
      return;
    }

    panel.classList.remove('is-open');
    if (panel.contains(document.activeElement)) toggle.focus();
    if (panel.hidden) return;
    const reducedMotion = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      panel.hidden = true;
      return;
    }
    const timer = window.setTimeout(function () {
      if (toggle.getAttribute('aria-expanded') === 'false') panel.hidden = true;
      panelCloseTimers.delete(panel);
    }, 180);
    panelCloseTimers.set(panel, timer);
  }

  function openSearchPanel() {
    closeGamesPanel();
    setExpandablePanel(searchPanel, searchToggle, true);
    globalSearchInput.focus();
  }

  function hasAuthActionError() {
    const queryParameters = new URLSearchParams(window.location.search);
    const hashParameters = new URLSearchParams(window.location.hash.slice(1));
    return ['error', 'error_code', 'error_description'].some(function (key) {
      return queryParameters.has(key) || hashParameters.has(key);
    });
  }

  function preserveAuthActionRoute(action) {
    pendingAuthAction = action;
    const redirectUrl = new URL(window.location.href);
    redirectUrl.searchParams.set('authAction', action);
    redirectUrl.hash = '';
    window.history.replaceState(null, '', redirectUrl.toString());
    renderRoute();
  }

  function renderRoute() {
    const hashRoute = window.location.hash.slice(1);
    const profileMatch = hashRoute.match(/^profile\/(.+)$/);
    const queryAction = new URLSearchParams(window.location.search).get('authAction');
    const route = pages.has(hashRoute)
      ? hashRoute
      : profileMatch
        ? 'profile'
      : pages.has(queryAction)
        ? queryAction
        : pages.has(pendingAuthAction)
          ? pendingAuthAction
          : 'home';
    activeRoute = route;
    updateDocumentTitle(route);

    pages.forEach((page, name) => {
      page.hidden = name !== route;
    });
    if (route !== 'password-reset' && route !== 'email-change') {
      pendingAuthAction = null;
    }
    document.querySelectorAll('[data-route]').forEach((link) => {
      const active = link.dataset.route === route;
      link.classList.toggle('active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    closeGamesPanel();
    closeSearchPanel();
    if (route === 'signin') renderAuthMode();
    if (route === 'account') {
      loadAccountPage().catch(function (error) {
        if (window.location.hash !== '#account') return;
        showAuthNotice(error.message || translate('account.sessionExpired'), true);
        window.location.hash = '#signin';
      });
    }
    if (route === 'profile' && profileMatch) {
      loadProfilePage(profileMatch[1]);
    }
    if (route === 'password-reset') {
      const hasError = hasAuthActionError();
      const form = document.getElementById('password-reset-form');
      form.hidden = hasError || !passwordRecoveryVerified;
      setSettingsStatus(
        document.getElementById('password-reset-status'),
        hasError
          ? translate('auth.passwordResetExpired')
          : passwordRecoveryVerified
            ? ''
            : translate('auth.passwordResetWaiting'),
        hasError,
      );
    }
    if (route === 'email-change') {
      const hasError = hasAuthActionError();
      setSettingsStatus(
        document.getElementById('email-change-status'),
        translate(hasError ? 'auth.emailChangeError' : 'auth.emailChangeSuccess'),
        hasError,
      );
    }
  }

  function renderAuthMode() {
    const signingUp = authMode === 'signup';
    document.getElementById('login-title').textContent = signingUp
      ? translate('auth.createTitle')
      : translate('auth.signInTitle');
    document.getElementById('login-subtitle').textContent = signingUp
      ? translate('auth.createSubtitle')
      : translate('auth.signInSubtitle');
    document.getElementById('submit-account').textContent = signingUp
      ? translate('auth.createAccount')
      : translate('auth.signIn');
    document.getElementById('mode-prompt-label').textContent = signingUp
      ? translate('auth.alreadyAccount')
      : translate('auth.noAccount');
    document.getElementById('toggle-mode').textContent = signingUp
      ? translate('auth.signIn')
      : translate('auth.createOne');
    confirmPasswordField.hidden = !signingUp;
    confirmPasswordInput.required = signingUp;
    passwordInput.autocomplete = signingUp ? 'new-password' : 'current-password';
  }

  document.getElementById('toggle-mode').addEventListener('click', function () {
    authMode = authMode === 'login' ? 'signup' : 'login';
    renderAuthMode();
    showAuthNotice('');
  });

  accountForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    showAuthNotice('');
    const submitButton = document.getElementById('submit-account');
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!authClient) {
      showAuthNotice(translate('auth.unavailable'), true);
      return;
    }
    if (password.length < 8 || password.length > 128) {
      showAuthNotice(translate('auth.passwordLength'), true);
      return;
    }
    if (authMode === 'signup' && password !== confirmPasswordInput.value) {
      showAuthNotice(translate('auth.passwordMismatch'), true);
      return;
    }

    submitButton.disabled = true;
    try {
      if (authMode === 'signup') {
        const result = await authClient.auth.signUp({ email: email, password: password });
        if (result.error) throw result.error;
        if (!result.data.session) {
          showAuthNotice(translate('auth.signupConfirmation'));
          return;
        }
        updateAccountUI(result.data.session);
      } else {
        const result = await authClient.auth.signInWithPassword({
          email: email,
          password: password,
        });
        if (result.error) throw result.error;
        updateAccountUI(result.data.session);
      }
      showAuthNotice('');
      window.location.hash = '#home';
    } catch (error) {
      showAuthNotice(error.message || translate('auth.unavailable'), true);
    } finally {
      submitButton.disabled = false;
    }
  });

  accountButton.addEventListener('click', function () {
    setAccountMenuOpen(accountMenu.hidden);
  });

  function setSettingsStatus(element, message, isError) {
    element.textContent = message;
    element.classList.toggle('error', Boolean(isError));
    element.hidden = !message;
  }

  function clearSettingsStatus() {
    [
      document.getElementById('nickname-status'),
      document.getElementById('email-settings-status'),
      document.getElementById('password-settings-status'),
      document.getElementById('language-settings-status'),
      document.getElementById('delete-account-status'),
      document.getElementById('profile-avatar-status'),
    ].forEach(function (element) {
      setSettingsStatus(element, '');
    });
  }

  async function getAuthenticatedUser() {
    if (!authClient) throw new Error(translate('auth.unavailable'));
    const sessionResult = await authClient.auth.getSession();
    if (sessionResult.error) throw sessionResult.error;
    if (!sessionResult.data.session) throw new Error(translate('account.sessionExpired'));
    const result = await authClient.auth.getUser();
    if (result.error) throw result.error;
    if (!result.data.user) throw new Error(translate('account.sessionExpired'));
    return result.data.user;
  }

  async function loadAccountPage() {
    const user = await getAuthenticatedUser();
    if (window.location.hash !== '#account') return;
    const metadata = user.user_metadata || {};
    renderAccountTab('profile');
    document.querySelectorAll('.account-inline-form').forEach(function (form) {
      form.hidden = true;
    });
    document.querySelectorAll('[data-edit-target]').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
    document.getElementById('nickname-input').value = metadata.nickname || '';
    document.getElementById('account-email-input').value = user.email || '';
    accountEmailValue.textContent = user.email || '';
    accountNicknameValue.textContent = metadata.nickname || translate('account.notSet');
    document.getElementById('language-choice').value = supportedLanguages.indexOf(metadata.language) === -1
      ? 'en'
      : metadata.language;
    document.getElementById('delete-password-input').value = '';
    document.getElementById('delete-confirmation-input').value = '';
    clearSettingsStatus();
  }

  document.querySelectorAll('[data-account-tab]').forEach(function (button) {
    button.addEventListener('click', function () {
      renderAccountTab(button.dataset.accountTab);
    });
  });

  document.querySelector('.account-tabs').addEventListener('keydown', function (event) {
    const buttons = Array.from(document.querySelectorAll('[data-account-tab]'));
    const currentIndex = buttons.indexOf(document.activeElement);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % buttons.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    if (nextIndex !== currentIndex) {
      event.preventDefault();
      buttons[nextIndex].focus();
      renderAccountTab(buttons[nextIndex].dataset.accountTab);
    }
  });

  document.querySelectorAll('[data-edit-target]').forEach(function (button) {
    button.addEventListener('click', function () {
      const form = document.getElementById(button.dataset.editTarget);
      form.hidden = !form.hidden;
      button.setAttribute('aria-expanded', String(!form.hidden));
      if (!form.hidden) {
        const input = form.querySelector('input');
        if (input) input.focus();
      }
    });
  });

  accountSettingsButton.addEventListener('click', function () {
    setAccountMenuOpen(false);
    window.location.hash = '#account';
  });

  myProfileButton.addEventListener('click', function () {
    setAccountMenuOpen(false);
    profileReturnRoute = window.location.hash || '#home';
    window.location.hash = '#profile/me';
  });

  document.getElementById('profile-back-button').addEventListener('click', function () {
    window.history.replaceState(null, '', profileReturnRoute || '#home');
    renderRoute();
    openSearchPanel();
  });

  document.getElementById('profile-settings-button').addEventListener('click', function () {
    window.location.hash = '#account';
  });

  globalSearchForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const query = globalSearchInput.value.trim();
    const searchingUsers = globalSearchFilter.value === 'users';
    button.disabled = true;
    setProfileStatus(globalSearchStatus, translate('searchUi.searching'), false);
    while (globalSearchResults.firstChild) globalSearchResults.removeChild(globalSearchResults.firstChild);
    if (!query) {
      setProfileStatus(globalSearchStatus, translate('searchUi.searchRequired'), true);
      button.disabled = false;
      return;
    }
    try {
      const results = searchingUsers
        ? await searchProfiles(query)
        : getSearchableGames(query);
      setProfileStatus(
        globalSearchStatus,
        results.length ? '' : translate(searchingUsers ? 'profile.noResults' : 'searchUi.noGames'),
        false,
      );
      if (searchingUsers) renderProfileResults(results);
      else renderGameResults(results);
    } catch (error) {
      setProfileStatus(
        globalSearchStatus,
        error.message || translate(searchingUsers ? 'profile.searchError' : 'searchUi.searchError'),
        true,
      );
    } finally {
      button.disabled = false;
    }
  });
  globalSearchFilter.addEventListener('change', updateSearchFilter);

  document.querySelectorAll('.profile-avatar-option').forEach(function (button) {
    button.addEventListener('click', async function () {
      const status = document.getElementById('profile-avatar-status');
      const filename = button.dataset.avatar;
      const buttons = Array.from(document.querySelectorAll('.profile-avatar-option'));
      buttons.forEach(function (option) {
        option.disabled = true;
      });
      setSettingsStatus(status, '');
      try {
        const user = await getAuthenticatedUser();
        const result = await authClient.auth.updateUser({
          data: Object.assign({}, user.user_metadata || {}, { avatar: filename }),
        });
        if (result.error) throw result.error;
        updateAccountUI({ user: result.data.user });
        setAvatarSelection(filename);
        await ensurePublicProfile(result.data.user);
        setSettingsStatus(status, translate('account.avatarSaved'));
      } catch (error) {
        setSettingsStatus(
          status,
          error.message || translate('account.avatarSaveError'),
          true,
        );
      } finally {
        buttons.forEach(function (option) {
          option.disabled = false;
        });
      }
    });
  });

  document.getElementById('account-back-button').addEventListener('click', function () {
    window.location.hash = '#home';
  });

  document.getElementById('nickname-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('nickname-status');
    const nickname = document.getElementById('nickname-input').value.trim();
    button.disabled = true;
    setSettingsStatus(status, '');
    try {
      const user = await getAuthenticatedUser();
      const result = await authClient.auth.updateUser({
        data: Object.assign({}, user.user_metadata || {}, { nickname: nickname }),
      });
      if (result.error) throw result.error;
      await ensurePublicProfile(result.data.user);
      updateAccountUI({ user: result.data.user });
      setSettingsStatus(status, translate('account.nicknameSaved'));
    } catch (error) {
      setSettingsStatus(status, error.message || translate('account.sessionExpired'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('email-settings-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('email-settings-status');
    const email = document.getElementById('account-email-input').value.trim();
    button.disabled = true;
    setSettingsStatus(status, '');
    try {
      const emailRedirectTo = getAuthRedirectUrl('email-change');
      const result = await authClient.auth.updateUser(
        { email: email },
        emailRedirectTo ? { emailRedirectTo: emailRedirectTo } : {},
      );
      if (result.error) throw result.error;
      if (result.data.user) updateAccountUI({ user: result.data.user });
      setSettingsStatus(
        status,
        result.data.user && result.data.user.email === email
          ? translate('account.emailChanged')
          : translate('account.emailConfirmation'),
      );
    } catch (error) {
      setSettingsStatus(status, error.message || translate('account.sessionExpired'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('password-settings-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('password-settings-status');
    setSettingsStatus(status, '');
    button.disabled = true;
    try {
      const user = await getAuthenticatedUser();
      if (!user.email) throw new Error(translate('account.sessionExpired'));
      const redirectTo = getAuthRedirectUrl('password-reset');
      const result = await authClient.auth.resetPasswordForEmail(user.email, redirectTo
        ? { redirectTo: redirectTo }
        : {});
      if (result.error) throw result.error;
      setSettingsStatus(status, translate('account.passwordResetSent'));
    } catch (error) {
      setSettingsStatus(status, error.message || translate('account.sessionExpired'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('password-reset-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = document.getElementById('password-reset-submit');
    const status = document.getElementById('password-reset-status');
    const password = document.getElementById('reset-password').value;
    const confirmPassword = document.getElementById('reset-confirm-password').value;
    setSettingsStatus(status, '');

    if (!passwordRecoveryVerified) {
      setSettingsStatus(status, translate('auth.passwordResetExpired'), true);
      return;
    }
    if (password.length < 8 || password.length > 128) {
      setSettingsStatus(status, translate('auth.passwordLength'), true);
      return;
    }
    if (password !== confirmPassword) {
      setSettingsStatus(status, translate('auth.passwordMismatch'), true);
      return;
    }

    button.disabled = true;
    try {
      const sessionResult = await authClient.auth.getSession();
      if (sessionResult.error) throw sessionResult.error;
      if (!sessionResult.data.session) {
        throw new Error(translate('auth.passwordResetExpired'));
      }

      const result = await authClient.auth.updateUser({ password: password });
      if (result.error) throw result.error;
      passwordRecoveryVerified = false;
      form.hidden = true;
      setSettingsStatus(status, translate('auth.passwordResetSuccess'));
      const cleanUrl = new URL(window.location.href);
      cleanUrl.hash = '';
      window.history.replaceState(null, '', cleanUrl.toString());
    } catch (error) {
      setSettingsStatus(status, error.message || translate('auth.passwordResetExpired'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('language-settings-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('language-settings-status');
    const language = document.getElementById('language-choice').value;
    button.disabled = true;
    setSettingsStatus(status, '');
    try {
      const user = await getAuthenticatedUser();
      const result = await authClient.auth.updateUser({
        data: Object.assign({}, user.user_metadata || {}, { language: language }),
      });
      if (result.error) throw result.error;
      updateAccountUI({ user: result.data.user });
      setSettingsStatus(status, translate('account.languageSaved'));
    } catch (error) {
      setSettingsStatus(status, error.message || translate('account.sessionExpired'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('delete-account-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.getElementById('delete-account-status');
    const password = document.getElementById('delete-password-input').value;
    const confirmation = document.getElementById('delete-confirmation-input').value;
    setSettingsStatus(status, '');
    if (confirmation !== 'DELETE') {
      setSettingsStatus(status, translate('account.deleteConfirmationError'), true);
      return;
    }
    if (!password) {
      setSettingsStatus(status, translate('account.deletePasswordError'), true);
      return;
    }
    button.disabled = true;
    try {
      const result = await authClient.functions.invoke('delete-account', {
        body: { password: password },
      });
      if (result.error) {
        let errorMessage = result.error.message || translate('account.deletionError');
        const response = result.error.context;
        if (response && typeof response.clone === 'function') {
          try {
            const responseBody = await response.clone().json();
            if (responseBody && responseBody.error === 'invalid_password') {
              errorMessage = translate('account.invalidPassword');
            } else if (responseBody && responseBody.error === 'storage_objects') {
              errorMessage = translate('account.storageDeletionError');
            } else if (responseBody && responseBody.error === 'invalid_authorization') {
              errorMessage = translate('account.sessionExpired');
            } else if (responseBody && responseBody.error) {
              errorMessage = translate('account.deletionError');
            }
          } catch (parseError) {
            console.error('Could not read the account deletion error response:', parseError);
          }
        }
        throw new Error(errorMessage);
      }
      if (!result.data || result.data.success !== true) {
        throw new Error(translate('account.deletionError'));
      }
      const languageBeforeDeletion = activeLanguage;
      const signOutResult = await authClient.auth.signOut({ scope: 'local' });
      updateAccountUI(null);
      applyLanguage(languageBeforeDeletion);
      window.location.hash = '#signin';
      showAuthNotice(
        signOutResult.error
          ? translate('account.localSignOutError')
          : translate('account.deletionSuccess'),
        Boolean(signOutResult.error),
      );
    } catch (error) {
      setSettingsStatus(status, error.message || translate('account.deletionError'), true);
    } finally {
      button.disabled = false;
    }
  });

  document.addEventListener('click', function (event) {
    if (!accountMenu.contains(event.target) && !accountButton.contains(event.target)) {
      setAccountMenuOpen(false);
    }
    if (!gamesPanel.contains(event.target) && !gamesToggle.contains(event.target)) {
      closeGamesPanel();
    }
    if (!searchPanel.contains(event.target) && !searchToggle.contains(event.target)) {
      closeSearchPanel();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      setAccountMenuOpen(false);
      closeGamesPanel();
      closeSearchPanel();
    }
  });

  gamesToggle.addEventListener('click', function () {
    closeSearchPanel();
    if (window.location.hash !== '#home') {
      window.history.replaceState(null, '', '#home');
      renderRoute();
    }
    const opening = gamesToggle.getAttribute('aria-expanded') !== 'true';
    setExpandablePanel(gamesPanel, gamesToggle, opening);
  });

  searchToggle.addEventListener('click', function () {
    const opening = searchToggle.getAttribute('aria-expanded') !== 'true';
    if (opening) openSearchPanel();
    else closeSearchPanel();
  });

  signOutButton.addEventListener('click', async function () {
    if (!authClient) return;
    signOutButton.disabled = true;
    try {
      const result = await authClient.auth.signOut();
      if (result.error) throw result.error;
      updateAccountUI(null);
      renderProfileResults([]);
      setProfileStatus(globalSearchStatus, '');
      document.getElementById('view-profile-nickname').textContent = '';
      setProfileStatus(document.getElementById('profile-view-status'), '');
      if (window.location.hash.indexOf('#profile/') === 0) {
        window.location.hash = '#home';
      }
    } catch (error) {
      accountNotice.textContent = error.message || 'Could not sign out.';
      accountNotice.hidden = false;
    } finally {
      signOutButton.disabled = false;
    }
  });

  document.getElementById('download-button').addEventListener('click', function () {
    downloadNotice.textContent = translate('download.unavailable');
  });

  applyLanguage('en');
  startHomeCountdown();
  window.addEventListener('hashchange', renderRoute);
  renderRoute();

  if (authClient) {
    authClient.auth.getSession().then(function (result) {
      if (result.error) {
        showAuthNotice(result.error.message, true);
        return;
      }
      updateAccountUI(result.data.session);
    }).catch(function (error) {
      showAuthNotice(error.message || 'Could not restore your sign-in session.', true);
    });

    authClient.auth.onAuthStateChange(function (event, session) {
      updateAccountUI(session);
      if (event === 'PASSWORD_RECOVERY') {
        passwordRecoveryVerified = true;
        preserveAuthActionRoute('password-reset');
      } else if (event === 'SIGNED_OUT') {
        passwordRecoveryVerified = false;
      } else if (event === 'USER_UPDATED' && pendingAuthAction === 'email-change') {
        preserveAuthActionRoute('email-change');
      }
    });
  }
}());
