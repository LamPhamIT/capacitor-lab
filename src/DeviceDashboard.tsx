import React, { useEffect, useState } from 'react';
import { Device } from '@capacitor/device';
import { Network } from '@capacitor/network';

const DeviceDashboard: React.FC = () => {
  const [deviceInfo, setDeviceInfo] = useState<unknown>(null);
  const [networkStatus, setNetworkStatus] = useState<unknown>(null);
  const [sessionId] = useState(() => crypto.randomUUID());

  useEffect(() => {
    // Lấy thông tin thiết bị
    const fetchDeviceInfo = async () => {
      const info = await Device.getInfo();
      setDeviceInfo(info);
    };

    // Lấy trạng thái mạng
    const fetchNetworkStatus = async () => {
      const status = await Network.getStatus();
      setNetworkStatus(status);
    };

    fetchDeviceInfo();
    fetchNetworkStatus();

    // Nghe sự kiện đổi mạng
    const handler = (status: unknown) => setNetworkStatus(status);
    Network.addListener('networkStatusChange', handler);

    return () => {
      Network.removeAllListeners();
    };
  }, []);

  if (!deviceInfo || !networkStatus) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Device Dashboard</h2>

      <table className="border w-full">
        <tbody>
          <tr>
            <td className="border px-2 py-1 font-semibold">Model</td>
            <td className="border px-2 py-1">{deviceInfo.model}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">OS</td>
            <td className="border px-2 py-1">{deviceInfo.operatingSystem} {deviceInfo.osVersion}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">App Version</td>
            <td className="border px-2 py-1">{deviceInfo.appVersion}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">Network</td>
            <td className="border px-2 py-1">{networkStatus.connected ? networkStatus.connectionType : 'Offline'}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">Session ID</td>
            <td className="border px-2 py-1">{sessionId}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default DeviceDashboard;
