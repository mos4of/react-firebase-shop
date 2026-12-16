import { FirebaseError } from 'firebase/app';

const messages: Record<string, string> = {
  'auth/invalid-credential': 'Невірний email або пароль',
  'auth/wrong-password': 'Невірний email або пароль',
  'auth/user-not-found': 'Невірний email або пароль',
  'auth/invalid-email': 'Некоректний email',
  'auth/email-already-in-use': 'Користувач з таким email вже існує',
  'auth/weak-password': 'Пароль має містити щонайменше 6 символів',
  'auth/too-many-requests': 'Забагато спроб. Спробуйте трохи пізніше',
  'auth/popup-closed-by-user': 'Вікно входу було закрито',
  'auth/network-request-failed': 'Проблема з мережею. Перевірте підключення',
};

export function getAuthErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError && messages[error.code]) {
    return messages[error.code];
  }
  return 'Сталася помилка. Спробуйте ще раз';
}
