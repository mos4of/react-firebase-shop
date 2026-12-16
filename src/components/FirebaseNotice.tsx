export default function FirebaseNotice() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
      <p className="font-semibold">Firebase ще не налаштовано</p>
      <p className="mt-1">
        Щоб увімкнути вхід, синхронізацію кошика та замовлення, створіть файл{' '}
        <code className="rounded bg-amber-100 px-1">.env.local</code> з ключами Firebase (див.
        README).
      </p>
    </div>
  );
}
