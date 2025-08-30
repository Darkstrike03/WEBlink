# WebLink Mesh Networking Guide

## Overview
WebLink uses a combination of Bluetooth, WiFi Direct, and other protocols to create a mesh network for offline communication. This document explains how to use the mesh networking services.

## Services Available

### 1. MeshNetworkService
The main service for managing device discovery and communication.

**Features:**
- Device discovery and management
- Message broadcasting
- Network status monitoring
- Simulated mesh networking (for development)

**Usage:**
```javascript
import MeshNetworkService from './services/MeshNetworkService';

const meshService = new MeshNetworkService();

// Initialize the service
await meshService.initialize();

// Set callbacks
meshService.setDeviceFoundCallback((device) => {
  console.log('New device found:', device);
});

meshService.setMessageReceivedCallback((message) => {
  console.log('Message received:', message);
});

// Start device discovery
await meshService.startDeviceDiscovery();

// Send broadcast message
await meshService.broadcastMessage('Hello, mesh network!');
```

### 2. BluetoothService
Handles Bluetooth device discovery and communication.

**Features:**
- Bluetooth device scanning
- Device connection management
- Data transmission
- Signal strength monitoring

**Usage:**
```javascript
import BluetoothService from './services/BluetoothService';

const bluetoothService = new BluetoothService();

// Check if Bluetooth is supported
if (bluetoothService.isBluetoothSupported()) {
  // Request permissions
  await bluetoothService.requestPermissions();
  
  // Start scanning
  await bluetoothService.startScanning();
  
  // Set device found callback
  bluetoothService.setDeviceFoundCallback((device) => {
    console.log('Bluetooth device found:', device);
  });
}
```

## Integration with Components

### Chats Component
The Chats component can use these services to:
- Discover nearby users
- Establish connections
- Send/receive messages

### SOS Component
The SOS component can use these services to:
- Broadcast emergency messages
- Find nearby devices
- Send urgent communications

### About Component
The About component can use these services to:
- Display network status
- Show connected devices
- Display signal strength

## Development vs Production

### Development Mode
- Uses simulated device discovery
- Mock Bluetooth devices
- Simulated message delivery
- No actual hardware communication

### Production Mode
- Real Bluetooth scanning
- Actual WiFi Direct connections
- Real-time message delivery
- Hardware-specific optimizations

## Future Enhancements

1. **Real Bluetooth Implementation**
   - Web Bluetooth API integration
   - Native Bluetooth libraries
   - Low-energy Bluetooth support

2. **WiFi Direct Integration**
   - Direct WiFi connections
   - Mesh network formation
   - Automatic routing

3. **Advanced Mesh Protocols**
   - Multi-hop routing
   - Load balancing
   - Network optimization

4. **Security Features**
   - End-to-end encryption
   - Device authentication
   - Message verification

## Troubleshooting

### Common Issues

1. **Bluetooth not working**
   - Check device permissions
   - Ensure Bluetooth is enabled
   - Verify device compatibility

2. **No devices found**
   - Check if scanning is active
   - Verify network permissions
   - Ensure devices are in range

3. **Messages not delivered**
   - Check device connection status
   - Verify network connectivity
   - Check message format

### Debug Mode
Enable debug logging by setting:
```javascript
localStorage.setItem('weblink_debug', 'true');
```

## API Reference

### MeshNetworkService Methods
- `initialize()` - Initialize the service
- `startDeviceDiscovery()` - Start finding devices
- `stopDeviceDiscovery()` - Stop device discovery
- `sendMessage(deviceId, message)` - Send to specific device
- `broadcastMessage(message)` - Send to all devices
- `getDevices()` - Get all discovered devices
- `getOnlineDevices()` - Get online devices only

### BluetoothService Methods
- `isBluetoothSupported()` - Check compatibility
- `requestPermissions()` - Request Bluetooth access
- `startScanning()` - Start device discovery
- `connectToDevice(deviceId)` - Connect to device
- `sendData(deviceId, data)` - Send data
- `getDevices()` - Get discovered devices
- `getConnectedDevices()` - Get connected devices

## Next Steps

1. **Test the current implementation** in development mode
2. **Integrate services** with your React components
3. **Test on real devices** with Android Studio
4. **Implement real Bluetooth** functionality
5. **Add WiFi Direct** support
6. **Implement security** features

For more information, check the Capacitor documentation and Web Bluetooth API specifications.

