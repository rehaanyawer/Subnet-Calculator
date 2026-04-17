import { useState } from "react";

function ipToInt(ip) {
  return ip.split(".").reduce((acc, octet) => (acc << 8) + parseInt(octet), 0) >>> 0;
}

function intToIp(int) {
  return [
    (int >>> 24) & 255,
    (int >>> 16) & 255,
    (int >>> 8) & 255,
    int & 255,
  ].join(".");
}

function calculateSubnet(ip, cidr) {
  const ipInt = ipToInt(ip);
  const mask = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;

  const network = ipInt & mask;
  const broadcast = network | (~mask >>> 0);

  const firstHost = cidr >= 31 ? network : network + 1;
  const lastHost = cidr >= 31 ? broadcast : broadcast - 1;

  const usableHosts = cidr >= 31 ? 0 : Math.pow(2, 32 - cidr) - 2;

  return {
    network: intToIp(network),
    broadcast: intToIp(broadcast),
    firstHost: intToIp(firstHost),
    lastHost: intToIp(lastHost),
    usableHosts,
  };
}

export default function App() {
  const [ip, setIp] = useState("");
  const [cidr, setCidr] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    try {
      const res = calculateSubnet(ip, parseInt(cidr));
      setResult(res);
    } catch {
      alert("Invalid input");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>IP Subnet Calculator</h1>

      <input
        placeholder="IP Address (e.g. 192.168.1.1)"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="CIDR (e.g. 24)"
        value={cidr}
        onChange={(e) => setCidr(e.target.value)}
      />
      <br /><br />

      <button onClick={handleCalculate}>Calculate</button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p><b>Network Address:</b> {result.network}</p>
          <p><b>Broadcast Address:</b> {result.broadcast}</p>
          <p><b>First Host:</b> {result.firstHost}</p>
          <p><b>Last Host:</b> {result.lastHost}</p>
          <p><b>Usable Hosts:</b> {result.usableHosts}</p>
        </div>
      )}
    </div>
  );
}
