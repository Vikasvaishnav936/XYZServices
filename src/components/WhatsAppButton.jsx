import { MessageCircle } from "lucide-react";

function WhatsAppButton() {
  return (
    <a
      className="whatsapp-btn"
      href="https://wa.me/0000000000"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}

export default WhatsAppButton;