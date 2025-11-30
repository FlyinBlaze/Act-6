import React, { useState, useEffect } from "react";
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonText,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonLoading,
} from "@ionic/react";
import { Device } from "@capacitor/device";
import { Capacitor } from "@capacitor/core";

const Tab1: React.FC = () => {
  const [deviceInfo, setDeviceInfo] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const getDeviceInfo = async () => {
    setLoading(true);
    try {
      if (Capacitor.isNativePlatform()) {
        const info = await Device.getInfo();
        setDeviceInfo(info);
      } else {
        // Fallback for web environment
        const webInfo = {
          platform: "web",
          model: navigator.userAgent,
          operatingSystem: navigator.platform,
          appVersion: "Web Version",
          isVirtual: false,
          webViewVersion: null,
        };
        setDeviceInfo(webInfo);
      }
    } catch (error) {
      console.error("Error getting device info:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDeviceInfo();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Device Info</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle>Device Info</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="ion-padding">
          <IonButton expand="block" onClick={getDeviceInfo} disabled={loading}>
            {loading ? "Loading..." : "Refresh Device Info"}
          </IonButton>

          {deviceInfo && (
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Device Details</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <pre>{JSON.stringify(deviceInfo, null, 2)}</pre>
              </IonCardContent>
            </IonCard>
          )}
        </div>

        <IonLoading isOpen={loading} message="Getting device info..." />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
