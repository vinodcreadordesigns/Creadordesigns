import { motion, AnimatePresence } from "framer-motion";

export default function CookiesPopup({ open, onAccept, onDecline }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 120, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-[70] w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-cream/10 bg-ink p-6 text-cream shadow-2xl"
        >
          <div className="flex flex-col items-start gap-4">
            <p className="text-sm text-cream/80">
              We use cookies to improve your browsing experience and analyze
              site traffic. By continuing, you agree to our use of cookies.
            </p>
            <div className="flex w-full shrink-0 gap-3">
              <button
                onClick={onDecline}
                className="flex-1 rounded-full border border-cream/30 px-5 py-2 text-sm transition-colors hover:bg-cream/10"
              >
                Decline
              </button>
              <button
                onClick={onAccept}
                className="flex-1 rounded-full bg-cream px-6 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}