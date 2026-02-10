import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTiktok,
} from "@tabler/icons-react";

export const Footer = () => {
  return (
    <footer className="mt-10 font-mono text-xs text-gray-600 flex-1 flex flex-col items-center justify-end pb-5">
      <div className="mb-4 flex gap-4">
        <a
          href="https://www.tiktok.com/@ledbeey?is_from_webapp=1&sender_device=pc"
          target="_blank"
        >
          <IconBrandTiktok className="hover:text-white duration-200 transition-all cursor-pointer" />
        </a>
        <a href="https://www.instagram.com/ledbeey" target="_blank">
          <IconBrandInstagram className="hover:text-pink-400 duration-200 transition-all cursor-pointer" />
        </a>
        <a href="https://www.facebook.com/ledbeey" target="_blank">
          <IconBrandFacebook className="hover:text-blue-500 duration-200 transition-all cursor-pointer" />
        </a>
      </div>
      © 2026 Ledbeey
    </footer>
  );
};
