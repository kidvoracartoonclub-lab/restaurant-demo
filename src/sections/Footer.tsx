export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-[#2A2A2A] py-8">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 text-center">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
          <span className="text-[12px] font-medium tracking-wider text-[#666] font-body">
            &copy; 2025 ByteBurst. All rights reserved.
          </span>
          <span className="hidden sm:inline text-[#2A2A2A]">|</span>
          <div className="flex gap-4">
            <button className="text-[12px] font-medium tracking-wider text-[#9A9A9A] hover:text-white transition-colors font-body">
              Privacy Policy
            </button>
            <button className="text-[12px] font-medium tracking-wider text-[#9A9A9A] hover:text-white transition-colors font-body">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
