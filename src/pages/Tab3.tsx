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
  IonToast,
} from "@ionic/react";
import { Geolocation, Position } from "@capacitor/geolocation";
import { Capacitor } from "@capacitor/core";

const Tab3: React.FC = () => {
  const [position, setPosition] = useState<Position | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);

  const getCurrentPosition = async () => {
    setLoading(true);
    setError(null);

    try {
      if (Capacitor.isNativePlatform()) {
        // Native mobile implementation
        const pos = await Geolocation.getCurrentPosition();
        setPosition(pos);
      } else {
        // Web fallback
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setPosition({
                coords: pos.coords,
                timestamp: pos.timestamp,
              });
            },
            (err) => {
              const errorMsg = `Error: ${err.message}`;
              setError(errorMsg);
              setShowToast(true);
            }
          );
        } else {
          const errorMsg = "Geolocation is not supported by this browser.";
          setError(errorMsg);
          setShowToast(true);
        }
      }
    } catch (err) {
      console.error("Geolocation error:", err);
      const errorMsg = "Failed to get location. Please check your permissions.";
      setError(errorMsg);
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCurrentPosition();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Geolocation</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle>Geolocation</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="ion-padding">
          <IonButton
            expand="block"
            onClick={getCurrentPosition}
            disabled={loading}
          >
            Get Current Location
          </IonButton>

          {error && (
            <IonText color="danger">
              <p>{error}</p>
            </IonText>
          )}

          {position && (
            <IonCard>
              <IonCardHeader>
                <IonCardTitle>Location Details</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <p>
                  <strong>Latitude:</strong> {position.coords.latitude}
                </p>
                <p>
                  <strong>Longitude:</strong> {position.coords.longitude}
                </p>
                <p>
                  <strong>Accuracy:</strong> {position.coords.accuracy} meters
                </p>
                <p>
                  <strong>Timestamp:</strong>{" "}
                  {new Date(position.timestamp).toLocaleString()}
                </p>
              </IonCardContent>
            </IonCard>
          )}
        </div>

        <IonLoading isOpen={loading} message="Getting location..." />
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={error || "An error occurred"}
          duration={3000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
