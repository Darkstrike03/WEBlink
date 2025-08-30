import { Network } from '@capacitor/network';
import { Device } from '@capacitor/device';

class MeshNetworkService {
  constructor() {
    this.devices = new Map();
    this.isScanning = false;
    this.onDeviceFound = null;
    this.onMessageReceived = null;
  }

  // Initialize the mesh network service
  async initialize() {
    try {
      // Get device info
      const deviceInfo = await Device.getInfo();
      console.log('Device info:', deviceInfo);
      
      // Start network monitoring
      await this.startNetworkMonitoring();
      
      return true;
    } catch (error) {
      console.error('Failed to initialize mesh network:', error);
      return false;
    }
  }

  // Start monitoring network changes
  async startNetworkMonitoring() {
    Network.addListener('networkStatusChange', (status) => {
      console.log('Network status changed:', status);
      this.handleNetworkChange(status);
    });
  }

  // Handle network status changes
  handleNetworkChange(status) {
    if (status.connected) {
      console.log('Network connected, starting device discovery...');
      this.startDeviceDiscovery();
    } else {
      console.log('Network disconnected, stopping device discovery...');
      this.stopDeviceDiscovery();
    }
  }

  // Start discovering nearby devices
  async startDeviceDiscovery() {
    if (this.isScanning) return;
    
    this.isScanning = true;
    console.log('Starting device discovery...');
    
    // Simulate device discovery (in a real app, this would use Bluetooth/WiFi APIs)
    this.simulateDeviceDiscovery();
  }

  // Stop device discovery
  stopDeviceDiscovery() {
    this.isScanning = false;
    console.log('Device discovery stopped');
  }

  // Simulate finding nearby devices
  simulateDeviceDiscovery() {
    const mockDevices = [
      { id: 'device_1', name: 'John\'s Phone', type: 'mobile', distance: '5m' },
      { id: 'device_2', name: 'Jane\'s Laptop', type: 'laptop', distance: '8m' },
      { id: 'device_3', name: 'Emergency Beacon', type: 'beacon', distance: '12m' }
    ];

    mockDevices.forEach((device, index) => {
      setTimeout(() => {
        this.addDevice(device);
        if (this.onDeviceFound) {
          this.onDeviceFound(device);
        }
      }, index * 1000);
    });
  }

  // Add a device to the network
  addDevice(device) {
    this.devices.set(device.id, {
      ...device,
      lastSeen: new Date(),
      isOnline: true
    });
    console.log('Device added:', device);
  }

  // Remove a device from the network
  removeDevice(deviceId) {
    const device = this.devices.get(deviceId);
    if (device) {
      device.isOnline = false;
      device.lastSeen = new Date();
      console.log('Device removed:', device);
    }
  }

  // Send a message to a specific device
  async sendMessage(deviceId, message) {
    const device = this.devices.get(deviceId);
    if (!device || !device.isOnline) {
      throw new Error('Device not available');
    }

    const messageData = {
      id: Date.now().toString(),
      from: 'this_device',
      to: deviceId,
      content: message,
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    console.log('Sending message:', messageData);
    
    // Simulate message delivery
    setTimeout(() => {
      if (this.onMessageReceived) {
        this.onMessageReceived({
          ...messageData,
          from: deviceId,
          to: 'this_device'
        });
      }
    }, 1000);

    return messageData;
  }

  // Broadcast a message to all nearby devices
  async broadcastMessage(message) {
    const onlineDevices = Array.from(this.devices.values()).filter(d => d.isOnline);
    
    if (onlineDevices.length === 0) {
      throw new Error('No devices available for broadcast');
    }

    const messageData = {
      id: Date.now().toString(),
      from: 'this_device',
      to: 'broadcast',
      content: message,
      timestamp: new Date().toISOString(),
      type: 'broadcast'
    };

    console.log('Broadcasting message to', onlineDevices.length, 'devices:', messageData);
    
    // Simulate broadcast delivery
    onlineDevices.forEach((device, index) => {
      setTimeout(() => {
        if (this.onMessageReceived) {
          this.onMessageReceived({
            ...messageData,
            from: device.id,
            to: 'this_device'
          });
        }
      }, index * 500);
    });

    return messageData;
  }

  // Get all available devices
  getDevices() {
    return Array.from(this.devices.values());
  }

  // Get online devices only
  getOnlineDevices() {
    return Array.from(this.devices.values()).filter(d => d.isOnline);
  }

  // Check if a device is online
  isDeviceOnline(deviceId) {
    const device = this.devices.get(deviceId);
    return device && device.isOnline;
  }

  // Set callback for when new devices are found
  setDeviceFoundCallback(callback) {
    this.onDeviceFound = callback;
  }

  // Set callback for when messages are received
  setMessageReceivedCallback(callback) {
    this.onMessageReceived = callback;
  }

  // Cleanup
  destroy() {
    this.stopDeviceDiscovery();
    this.devices.clear();
    this.onDeviceFound = null;
    this.onMessageReceived = null;
  }
}

export default MeshNetworkService;

