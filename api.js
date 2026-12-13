/**
 * 参加登録システム Ver.0.7
 * GASとの外部通信処理
 */

const GAS_URL = "https://script.google.com/macros/s/AKfycbzwE__G5ASicP-d8gYEbWgkBSaiysHWo2uhzvtWZgHcrp2rE95oQrtJAhlLnxXQ24es9g/exec";

/**
 * GASへの共通通信処理
 */
async function requestGas(action, params = {}) {

  const url = new URL(GAS_URL);

  url.searchParams.set("action", action);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error("通信エラー：" + response.status);
  }

  return await response.json();
}

/**
 * 通信接続試験
 */
async function pingGas() {
  return await requestGas("ping");
}

/**
 * 参加者コード・予約状況の照合
 */
async function checkParticipantGas(scheduleId, participantCode) {

  return await requestGas("checkParticipant", {
    scheduleId: scheduleId,
    participantCode: participantCode
  });

}
