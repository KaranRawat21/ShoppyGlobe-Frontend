const isTokenExpired = (token) => {
  if (!token) return true; // no token = expired/invalid

  const payloadBase64 = token.split('.')[1];
  const decodedPayload = JSON.parse(atob(payloadBase64));

  // exp is in seconds, convert to ms
  const expiryTime = decodedPayload.exp * 1000;
  const currentTime = Date.now();

  return currentTime > expiryTime;
};

export default isTokenExpired;
