import { createContext, useState } from 'react';

export const ProtocolContext = createContext(null);

export function ProtocolProvider({ children }) {
  const [participants, setParticipants] = useState({ A: null, B: null });
  const [damage, setDamage] = useState(null);

  function setParticipant(key, data) {
    setParticipants(prev => ({ ...prev, [key]: data }));
  }

  function setDamageInfo(info) {
    setDamage(info);
  }

  function resetProtocol() {
    setParticipants({ A: null, B: null });
    setDamage(null);
  }

  return (
    <ProtocolContext.Provider value={{ participants, damage, setParticipant, setDamageInfo, resetProtocol }}>
      {children}
    </ProtocolContext.Provider>
  );
}

export default ProtocolContext;
