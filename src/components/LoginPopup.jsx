export default function LoginPopup({ show, onClose, onLogin }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-1000">
      <div className="bg-white rounded-xl shadow-lg w-80 p-6 text-center">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">
          Please Login to Continue
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          You need to log in before performing this action.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            Cancel
          </button>
          <button
            onClick={onLogin}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
