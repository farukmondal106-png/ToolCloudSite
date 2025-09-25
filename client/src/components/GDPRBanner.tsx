import React from "react";
import { useGDPR } from "@/hooks/useGDPR";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Cookie } from "lucide-react";

export function GDPRBanner() {
  const {
    showBanner,
    showModal,
    acceptAll,
    rejectAll,
    openPreferences,
    closeModal,
    saveConsent,
    consent,
  } = useGDPR();

  const [preferences, setPreferences] = React.useState({
    essential: true,
    analytics: false,
    advertising: false,
  });

  React.useEffect(() => {
    if (consent) {
      setPreferences(consent);
    }
  }, [consent]);

  const handleSavePreferences = () => {
    saveConsent(preferences);
  };

  if (!showBanner) return null;

  return (
    <>
      {/* GDPR Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 gdpr-banner p-4 text-center text-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center text-left">
            <Cookie className="mr-2 h-5 w-5 text-cyan-400" />
            <p className="text-white">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={acceptAll}
              className="bg-cyan-500 hover:bg-cyan-600 text-white"
              data-testid="accept-all"
            >
              Accept All
            </Button>
            <Button
              onClick={rejectAll}
              variant="secondary"
              className="bg-gray-600 hover:bg-gray-700 text-white"
              data-testid="reject-all"
            >
              Reject All
            </Button>
            <Button
              onClick={openPreferences}
              variant="outline"
              className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white"
              data-testid="manage-preferences"
            >
              Manage Preferences
            </Button>
          </div>
        </div>
      </div>

      {/* GDPR Preferences Modal */}
      <Dialog open={showModal} onOpenChange={closeModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Cookie Preferences</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Essential Cookies</p>
                <p className="text-sm text-muted-foreground">Required for website functionality</p>
              </div>
              <Checkbox checked={true} disabled />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Analytics Cookies</p>
                <p className="text-sm text-muted-foreground">Help us improve our website</p>
              </div>
              <Checkbox
                checked={preferences.analytics}
                onCheckedChange={(checked) =>
                  setPreferences(prev => ({ ...prev, analytics: !!checked }))
                }
                data-testid="analytics-cookies"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Advertising Cookies</p>
                <p className="text-sm text-muted-foreground">Personalized ads and content</p>
              </div>
              <Checkbox
                checked={preferences.advertising}
                onCheckedChange={(checked) =>
                  setPreferences(prev => ({ ...prev, advertising: !!checked }))
                }
                data-testid="advertising-cookies"
              />
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            <Button
              onClick={handleSavePreferences}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="save-preferences"
            >
              Save Preferences
            </Button>
            <Button
              onClick={closeModal}
              variant="outline"
              data-testid="close-modal"
            >
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
