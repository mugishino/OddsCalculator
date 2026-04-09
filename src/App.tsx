import { useState } from "react"

const formatter = new Intl.NumberFormat("ja-JP");
export function formatNumber(value: number) {
    return formatter.format(value);
}

export function KVInput(props: {
    title: string,
    value: number,
    step?: number,
    min?: number,
    max?: number,
    onChange: (value: number) => void
}) {
    const [isFocus, setIsFocus] = useState(false);

    // 入力時や入力エリアの文字が全て消された場合の処理
    const fixedValue = (() => {
        if (!isFocus) return formatNumber(props.value);
        if (isNaN(props.value)) return "";
        return props.value;
    })();

    return (
        <KVForm title={props.title}>
            <input
                className="text-2xl"
                type={isFocus ? "number" : "text"}
                value={fixedValue}
                step={props.step ?? 1}
                min={props.min ?? 0}
                max={props.max ?? Infinity}
                onChange={v => props.onChange(v.currentTarget.valueAsNumber)}
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
            />
        </KVForm>
    );
}

export function KVForm(props: {title: string, children: React.ReactNode}) {
    return (
        <div className="flex flex-row items-center justify-between gap-4 w-full">
            <div className="text-2xl">{props.title}</div>
            <div className="w-1/2">{props.children}</div>
        </div>
    );
}

/**
 * @param value NaNの可能性がある値
 * @param fallback NaN場合に返す値
 * @param callback NaNでなかった場合に実行するコールバック
 * @returns コールバックの返り値またはfallback
 */
export function nanOrDefault<F, C>(value: number, fallback: F, callback: (value: number) => C|number): F|C|number {
    return isNaN(value) ? fallback : callback(value);
}

export default function App() {
    const [w, setW] = useState<number>(0);
    const [d, setD] = useState<number>(0);
    const [p, setP] = useState(1);
    const [r, setR] = useState(80);

    const rp = r/100;
    const odds = (w+d/p)*rp/w;

    return (
        <div className="flex flex-col h-full w-lg m-auto justify-center items-center gap-2">
            <KVInput title="的中票売上"     min={0} value={w} onChange={v => setW(v)}/>
            <KVInput title="不的中票総売上" min={0} value={d} onChange={v => setD(v)}/>
            <KVForm title="払戻対象数">
                <div className="flex flex-row gap-2">
                    <button className={p == 1 ? "bg-slate-700" : "text-slate-500"} onClick={() => setP(1)}>単勝(1)</button>
                    <button className={p == 3 ? "bg-slate-700" : "text-slate-500"} onClick={() => setP(3)}>複勝(3)</button>
                </div>
            </KVForm>
            <KVInput title="払戻率%" value={r} onChange={v => setR(v)}/>
            <div className="border-b border-border w-full my-2"></div>
            <KVForm title="オッズ">
                <span className="text-2xl w-full text-right inline-block">{nanOrDefault(odds, "---", v => Math.trunc(v*100)/100)}倍</span>
            </KVForm>
        </div>
    )
}
