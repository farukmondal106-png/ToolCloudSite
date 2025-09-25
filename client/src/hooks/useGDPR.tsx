import { useState, useEffect } from "react";

export interface GDPRConsent {
  essential: boolean;
  analytics: boolean;
  advertising: boolean;
}

const defaultConsent: GDPRConsent = {
  essential: true,
  analytics: false,
  advertising: false,
};

export function useGDPR() {
  const [consent, setConsent] = useState<GDPRConsent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("toolcloud-gdpr-consent");
    if (saved) {
      try {
        setConsent(JSON.parse(saved));
      } catch {
        setConsent(null);
        setShowBanner(true);
      }
    } else {
      setShowBanner(true);
    }
  }, []);

  const saveConsent = (newConsent: GDPRConsent) => {
    setConsent(newConsent);
    localStorage.setItem("toolcloud-gdpr-consent", JSON.stringify(newConsent));
    setShowBanner(false);
    setShowModal(false);
  };

  const acceptAll = () => {
    saveConsent({
      essential: true,
      analytics: true,
      advertising: true,
    });
  };

  const rejectAll = () => {
    saveConsent(defaultConsent);
  };

  const openPreferences = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return {
    consent,
    showBanner,
    showModal,
    acceptAll,
    rejectAll,
    openPreferences,
    closeModal,
    saveConsent,
  };
}
