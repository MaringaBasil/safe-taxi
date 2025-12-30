// MQTT Client configuration for real-time location tracking
import mqtt from 'mqtt';

const MQTT_BROKER_URL = process.env.NEXT_PUBLIC_MQTT_BROKER_URL || 'wss://broker.emqx.io:8084/mqtt';

class MQTTClient {
  private client: mqtt.MqttClient | null = null;
  private connected = false;

  connect() {
    if (this.connected) return;

    try {
      this.client = mqtt.connect(MQTT_BROKER_URL, {
        clientId: `safe-taxi-${Math.random().toString(16).slice(2, 10)}`,
        clean: true,
        reconnectPeriod: 1000,
      });

      this.client.on('connect', () => {
        console.log('MQTT connected');
        this.connected = true;
      });

      this.client.on('error', (error) => {
        console.error('MQTT error:', error);
      });

      this.client.on('close', () => {
        console.log('MQTT disconnected');
        this.connected = false;
      });
    } catch (error) {
      console.error('Failed to connect to MQTT broker:', error);
    }
  }

  publish(topic: string, message: string | object) {
    if (!this.client || !this.connected) {
      console.error('MQTT client not connected');
      return;
    }

    const payload = typeof message === 'string' ? message : JSON.stringify(message);
    this.client.publish(topic, payload);
  }

  subscribe(topic: string, callback: (message: string) => void) {
    if (!this.client || !this.connected) {
      console.error('MQTT client not connected');
      return;
    }

    this.client.subscribe(topic);
    this.client.on('message', (receivedTopic, message) => {
      if (receivedTopic === topic) {
        callback(message.toString());
      }
    });
  }

  disconnect() {
    if (this.client) {
      this.client.end();
      this.connected = false;
    }
  }
}

export const mqttClient = new MQTTClient();

