// 1) Вставьте сюда настройки из Firebase: Project settings → Your apps → Web app → firebaseConfig.
//    Эти данные не секретные — защиту дают правила Firestore (файл firestore.rules).
export const firebaseConfig = {
  apiKey: "ВСТАВЬТЕ_СЮДА",
  authDomain: "ВСТАВЬТЕ_СЮДА.firebaseapp.com",
  projectId: "ВСТАВЬТЕ_СЮДА",
  storageBucket: "ВСТАВЬТЕ_СЮДА.appspot.com",
  messagingSenderId: "ВСТАВЬТЕ_СЮДА",
  appId: "ВСТАВЬТЕ_СЮДА"
};

// 2) Почты администраторов: они видят настройки акции и могут удалять ошибочные записи.
//    Те же почты впишите в firestore.rules.
export const ADMIN_EMAILS = [
  "your.email@example.com"
];
