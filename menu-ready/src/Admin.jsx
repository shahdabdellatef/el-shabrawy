import { useEffect, useState } from "react";
import { supabase, usePrices } from "./supabase";
import { menuData } from "./menuData";
import "./Admin.css";

export default function Admin() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <main className="admin" dir="rtl">
      <h1>تعديل الأسعار</h1>
      {session ? <Prices /> : <Login />}
    </main>
  );
}

function Login() {
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.get("email"),
      password: form.get("password"),
    });
    if (error) setError("الدخول فشل، راجع الإيميل والباسورد");
  }

  return (
    <form className="login" onSubmit={submit}>
      <input name="email" type="email" placeholder="الإيميل" required />
      <input name="password" type="password" placeholder="الباسورد" required />
      <button>دخول</button>
      <p role="alert">{error}</p>
    </form>
  );
}

function Prices() {
  const { rows, failed } = usePrices();
  const [search, setSearch] = useState("");

  if (failed) return <p>مقدرتش أحمّل الأسعار، حدّث الصفحة</p>;
  if (!rows) return <p>بيحمّل…</p>;

  return (
    <>
      <button onClick={() => supabase.auth.signOut()}>خروج</button>
      <input type="search" placeholder="دوّر على صنف" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      {menuData
        .filter((item) => rows.has(item.id))
        .map((item) => (
          <div key={item.id} hidden={!item.name.includes(search.trim())}>
            <Row item={item} row={rows.get(item.id)} />
          </div>
        ))}
    </>
  );
}

function Row({ item, row }) {
  const two = item.balady !== undefined;
  const [values, setValues] = useState({
    price: row.price ?? "",
    price2: row.price2 ?? "",
    note: row.note ?? "",
  });
  const [status, setStatus] = useState("");

  const field = (key, label, type = "number") => (
    <label>
      {label}
      <input type={type} min="0" step="0.01" value={values[key]}
        onChange={(e) => {
          setValues({ ...values, [key]: e.target.value });
          setStatus("");
        }} />
    </label>
  );

  async function save(e) {
    e.preventDefault();
    const num = (v) => (v === "" ? null : Number(v));
    setStatus("بيحفظ…");
    const { data, error } = await supabase
      .from("items")
      .update({
        price: num(values.price),
        price2: num(values.price2),
        note: values.note || null,
      })
      .eq("id", item.id)
      .select();
    setStatus(error || !data.length ? "متحفظش" : "اتحفظ");
  }

  return (
    <form className="row" onSubmit={save}>
      <strong>{item.name}</strong>
      {field("price", two ? "بلدي" : "السعر")}
      {two && field("price2", "شامي")}
      {row.note !== null && field("note", "الأحجام", "text")}
      <button>حفظ</button>
      <span role="status">{status}</span>
    </form>
  );
}
