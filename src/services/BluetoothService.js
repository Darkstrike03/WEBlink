class BluetoothService {
  constructor() {
    this.isSupported = 'bluetooth' in navigator;
    this.isScanning = false;
    this.devices = new Map();
    this.onDeviceFound = null;
  }

  // Check if Bluetooth is supported
  isBluetoothSupported() {
    return this.isSupported;
  }

  // Request Bluetooth permissions
  async requestPermissions() {
    if (!this.isSupported) {
      throw new Error('Bluetooth not supported on this device');
    }

    try {
      // Request Bluetooth permission
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['generic_access']
      });
      
      console.log('Bluetooth permission granted for device:', device.name);
      return true;
    } catch (error) {
      console.error('Bluetooth permission denied:', error);
      return false;
    }
  }

  // Start scanning for Bluetooth devices
  async startScanning() {
    if (!this.isSupported) {
      throw new Error('Bluetooth not supported on this device');
    }

    if (this.isScanning) {
      console.log('Bluetooth scanning already in progress');
      return;
    }

    try {
      this.isScanning = true;
      console.log('Starting Bluetooth device discovery...');
      
      // Simulate finding Bluetooth devices
      this.simulateBluetoothDiscovery();
      
      return true;
    } catch (error) {
      console.error('Failed to start Bluetooth scanning:', error);
      this.isScanning = false;
      return false;
    }
  }

  // Stop scanning for Bluetooth devices
  stopScanning() {
    this.isScanning = false;
    console.log('Bluetooth scanning stopped');
  }

  // Simulate finding Bluetooth devices
  simulateBluetoothDiscovery() {
    const mockBluetoothDevices = [
      { id: 'bt_1', name: 'iPhone 13', address: '00:11:22:33:44:55', rssi: -45, type: 'mobile' },
      { id: 'bt_2', name: 'Samsung Galaxy', address: 'AA:BB:CC:DD:EE:FF', rssi: -52, type: 'mobile' },
      { id: 'bt_3', name: 'MacBook Pro', address: '11:22:33:44:55:66', rssi: -38, type: 'laptop' },
      { id: 'bt_4', name: 'Emergency Beacon', address: 'FF:EE:DD:CC:BB:AA', rssi: -65, type: 'beacon' }
    ];

    mockBluetoothDevices.forEach((device, index) => {
      setTimeout(() => {
        this.addBluetoothDevice(device);
        if (this.onDeviceFound) {
          this.onDeviceFound(device);
        }
      }, index * 1500);
    });
  }

  // Add a Bluetooth device
  addBluetoothDevice(device) {
    this.devices.set(device.id, {
      ...device,
      lastSeen: new Date(),
      isOnline: true,
      connectionStatus: 'disconnected'
    });
    console.log('Bluetooth device found:', device);
  }

  // Connect to a Bluetooth device
  async connectToDevice(deviceId) {
    const device = this.devices.get(deviceId);
    if (!device) {
      throw new Error('Device not found');
    }

    try {
      console.log('Connecting to device:', device.name);
      
      // Simulate connection process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      device.connectionStatus = 'connected';
      device.lastSeen = new Date();
      
      console.log('Connected to device:', device.name);
      return true;
    } catch (error) {
      console.error('Failed to connect to device:', error);
      device.connectionStatus = 'failed';
      return false;
    }
  }

  // Disconnect from a Bluetooth device
  async disconnectFromDevice(deviceId) {
    const device = this.devices.get(deviceId);
    if (!device) {
      throw new Error('Device not found');
    }

    try {
      console.log('Disconnecting from device:', device.name);
      
      // Simulate disconnection process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      device.connectionStatus = 'disconnected';
      device.lastSeen = new Date();
      
      console.log('Disconnected from device:', device.name);
      return true;
    } catch (error) {
      console.error('Failed to disconnect from device:', error);
      return false;
    }
  }

  // Send data to a connected Bluetooth device
  async sendData(deviceId, data) {
    const device = this.devices.get(deviceId);
    if (!device) {
      throw new Error('Device not found');
    }

    if (device.connectionStatus !== 'connected') {
      throw new Error('Device not connected');
    }

    try {
      console.log('Sending data to device:', device.name, data);
      
      // Simulate data transmission
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('Data sent successfully to device:', device.name);
      return true;
    } catch (error) {
      console.error('Failed to send data to device:', error);
      return false;
    }
  }

  // Get all discovered Bluetooth devices
  getDevices() {
    return Array.from(this.devices.values());
  }

  // Get connected Bluetooth devices only
  getConnectedDevices() {
    return Array.from(this.devices.values()).filter(d => d.connectionStatus === 'connected');
  }

  // Check if a device is connected
  isDeviceConnected(deviceId) {
    const device = this.devices.get(deviceId);
    return device && device.connectionStatus === 'connected';
  }

  // Set callback for when new devices are found
  setDeviceFoundCallback(callback) {
    this.onDeviceFound = callback;
  }

  // Get device signal strength (RSSI)
  getDeviceSignalStrength(deviceId) {
    const device = this.devices.get(deviceId);
    return device ? device.rssi : null;
  }

  // Cleanup
  destroy() {
    this.stopScanning();
    this.devices.clear();
    this.onDeviceFound = null;
  }
}

export default BluetoothService;
