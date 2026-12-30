// 기상청 초단기예보(앞으로 6시간)를 받아 홈 날씨 효과가 읽을 작은 파일을 만듦: node weather/fetch.mjs out/weather.json
// 인증키는 환경 변수 KMA_KEY (공공데이터포털 "기상청_단기예보 조회서비스")
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const GRID = { nx: 66, ny: 104 }; // 세종특별자치시 집현동 (본사)

// 예보는 매시 30분에 만들어지고 45분쯤부터 받을 수 있음
export function baseTime(now) {
  const t = new Date(now + (9 * 60 - 45) * 60e3).toISOString();
  return { base_date: t.slice(0, 10).replaceAll("-", ""), base_time: t.slice(11, 13) + "30" };
}

// SKY 하늘(1 맑음, 3 구름많음, 4 흐림), PTY 강수(1 비, 2 비/눈, 3 눈, 5 빗방울, 6 빗방울눈날림, 7 눈날림), LGT 낙뢰(0보다 크면 침)
export function toKind({ SKY, PTY, LGT }) {
  if (Number(LGT) > 0) return "storm";
  if (["3", "7"].includes(PTY)) return "snow";
  if (["1", "2", "5", "6"].includes(PTY)) return "rain";
  return { 1: "clear", 3: "cloud", 4: "cloud" }[SKY];
}

export function toHours(items) {
  const at = {};
  for (const { fcstDate: d, fcstTime: h, category, fcstValue } of items) {
    const key = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}T${h.slice(0, 2)}`;
    (at[key] ??= {})[category] = String(fcstValue);
  }
  return Object.fromEntries(Object.entries(at).map(([k, v]) => [k, toKind(v)]).filter(([, v]) => v));
}

async function hoursLeft() {
  try {
    const old = await (await fetch(`https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/weather/weather.json`)).json();
    const last = Math.max(...Object.keys(old.hours).map((k) => Date.parse(`${k}:00:00+09:00`)));
    return Math.floor((last - Date.now()) / 3600e3);
  } catch {
    return 0;
  }
}

async function main(file) {
  const key = process.env.KMA_KEY.trim();
  // 이 저장소의 로그는 누구나 볼 수 있으므로, 키가 어떤 모양으로 나와도 가림
  const forms = [key, encodeURIComponent(key)];
  try { forms.push(decodeURIComponent(key)); } catch { /* % 가 없는 키 */ }
  const hide = (t) => forms.reduce((x, k) => x.replaceAll(k, "***"), String(t));
  for (const k of forms) if (process.env.GITHUB_ACTIONS) console.log(`::add-mask::${k}`);
  const query = new URLSearchParams({ pageNo: 1, numOfRows: 100, dataType: "JSON", ...baseTime(Date.now()), ...GRID });
  // 포털은 키를 두 가지(Encoding, Decoding)로 줌. 어느 쪽을 넣어도 되게 함
  const url = `https://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getUltraSrtFcst?serviceKey=${key.includes("%") ? key : encodeURIComponent(key)}&${query}`;
  for (let n = 1; ; n++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20e3) });
      const text = await res.text();
      let body;
      try { body = JSON.parse(text).response; } catch { throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`); }
      if (body?.header?.resultCode !== "00") throw new Error(`기상청 응답 ${body?.header?.resultCode} ${body?.header?.resultMsg}`);
      const hours = toHours(body.body.items.item);
      if (!Object.keys(hours).length) throw new Error("예보가 비어 있음");
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, JSON.stringify({ source: "기상청", updated: new Date().toISOString(), hours }));
      console.log(hours);
      return;
    } catch (e) {
      console.log(`${n}번째 시도 실패: ${hide(e.message)} ${e.cause?.code ?? ""}`); // 주소에 키가 있으므로 주소는 적지 않음
      if (n === 6) {
        // GitHub 서버에 따라 기상청에 연결되지 않을 때가 있음. 앞서 받은 예보가 두 시간 넘게 남았으면 다음 차례에 다시 받음
        const left = await hoursLeft();
        console.log(`앞서 받은 예보가 ${left}시간 남음`);
        process.exit(left >= 2 ? 0 : 1);
      }
      await new Promise((r) => setTimeout(r, n * 8e3));
    }
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv[2]);
