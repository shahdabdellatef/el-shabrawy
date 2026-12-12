import { useMemo, useState, useEffect } from "react";
import "./styles.css";
import logo from "./assets/logo.png";
import { menuData } from "./menuData";
import { usePrices, applyPrices } from "./supabase";

// =====================================================
// الفروع
// =====================================================

const branches = [
  { text: "6 أكتوبر — 1004 الممشى السياحي، محور جمال عبد الناصر، داخل الجامعة الكندية" },
  { text: "مدينة نصر — 12 عمارات راموسيتي ستار، داخل نادي الزهور" },
  { text: "التجمع — داخل نادي الزهور" },
  { text: "المعادي — رينج مول، بجوار نادي الصيد" },
  { text: "مدينتي — كرافت زون، محل G25" },
  { text: "شيراتون — داخل الأكاديمية البحرية" },
  { text: "السعودية — أبها" },
  {
    text: "مودرن أكاديمي — زهراء المعادي",
    opensMenu: true,
  },
];

// =====================================================
// MAIN CATEGORIES
// =====================================================

const mainCategories = [
  { id: "all", name: "الكل" },
  { id: "sandwiches", name: "سندوتشات" },
  { id: "meat-sandwiches", name: "سندوتشات لحوم" },
  { id: "syrian", name: "س رول سوري" },
  { id: "crepe", name: "كريب" },
  { id: "meals", name: "وجبات" },
  { id: "dishes", name: "أطباق" },
  { id: "falafel-disks", name: "أقراص الطعمية" },
  { id: "boxes", name: "علب" },
  { id: "drinks", name: "مشروبات" },
];

// =====================================================
// SUB CATEGORIES
// =====================================================

const subCategories = {
  sandwiches: [
    { id: "all", name: "الكل" },
    { id: "foul", name: "فول" },
    { id: "falafel", name: "طعمية" },
    { id: "eggs", name: "بيض" },
    { id: "fried-cheese", name: "جبنة مقلية" },
    { id: "potatoes", name: "بطاطس" },
    { id: "variety", name: "سندوتشات متنوعة" },
    { id: "eastern-additions", name: "إضافات شرقي" },
    { id: "salads", name: "السلطات" },
  ],

  dishes: [
    { id: "all", name: "الكل" },
    { id: "dishes", name: "الأطباق" },
    { id: "salads", name: "السلطات" },
  ],

  meals: [
    { id: "all", name: "الكل" },
    { id: "meals", name: "الوجبات" },
    { id: "salads", name: "السلطات" },
  ],

  "falafel-disks": [
    { id: "all", name: "الكل" },
    { id: "falafel-disks", name: "أقراص الطعمية" },
    { id: "salads", name: "السلطات" },
  ],

  crepe: [
    { id: "all", name: "الكل" },
    { id: "crepe", name: "الكريب" },
    { id: "salads", name: "السلطات" },
  ],

  boxes: [
    { id: "all", name: "الكل" },
    { id: "boxes", name: "العلب" },
    { id: "salads", name: "السلطات" },
  ],

  syrian: [
    { id: "all", name: "الكل" },
    { id: "syrian-roll", name: "س رول سوري" },
    { id: "salads", name: "السلطات" },
  ],

  drinks: [
    { id: "all", name: "الكل" },
    { id: "drinks", name: "المشروبات" },
    { id: "salads", name: "السلطات" },
  ],
};

// =====================================================
// HOME
// =====================================================

function Home({ onMenu }) {
  return (
    <main className="home" dir="rtl">
      <div className="orange-glow glow-1"></div>
      <div className="orange-glow glow-2"></div>

      <section className="home-content">
        <div className="logo-wrapper">
            <img
            src={logo}
            alt="الشبراوي - ملوك الفول والطعمية"
            className="main-logo"
          />
        </div>

        <button className="menu-btn" onClick={onMenu}>
          <span>المنيو</span>
          <span className="arrow">←</span>
        </button>

        <div className="hotline-box">
          <span className="hotline-title">
            HOT LINE
          </span>

          <a
            href="tel:16842"
            className="hotline-number"
          >
            16842
          </a>
        </div>
      </section>

      <section className="branches-section">
        <div className="section-heading">
          <span></span>
          <h2>فروعنا</h2>
          <span></span>
        </div>

        <p className="branches-subtitle">
          تلاقينا في أقرب فرع ليك
        </p>

      <div className="branches-grid">
        {branches.map((branch, index) => {
          const content = (
            <>
              <span className="branch-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{branch.text}</p>
            </>
          );

          return branch.opensMenu ? (
            <button
              className="branch-card branch-link"
              key={index}
              onClick={onMenu}
            >
              {content}
            </button>
          ) : (
            <div className="branch-card" key={index}>
              {content}
            </div>
          );
        })}
      </div>
      </section>

      <footer className="home-footer">
        <span>الشبراوي</span>
        <b>•</b>
        <span>ملوك الفول والطعمية</span>
      </footer>
    </main>
  );
}

// =====================================================
// THEME TOGGLE
// =====================================================

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      className={`advanced-theme-toggle ${
        darkMode ? "dark" : "light"
      }`}
      onClick={onToggle}
      aria-label="تغيير الوضع"
      title={
        darkMode
          ? "التبديل للوضع الفاتح"
          : "التبديل للوضع الداكن"
      }
    >
      <span className="theme-track">
        <span className="theme-icon moon">
          ☾
        </span>

        <span className="theme-icon sun">
          ☀
        </span>

        <span className="theme-thumb">
          {darkMode ? "☾" : "☀"}
        </span>
      </span>
    </button>
  );
}

// =====================================================
// MENU
// =====================================================

function Menu({ onBack }) {
  const [activeMain, setActiveMain] =
    useState("all");

  const [activeSub, setActiveSub] =
    useState("all");

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] =
    useState(false);

  // ===================================================
  // THEME
  // ===================================================

  useEffect(() => {
    document.body.classList.toggle(
      "light-mode",
      !darkMode
    );

    return () => {
      document.body.classList.remove(
        "light-mode"
      );
    };
  }, [darkMode]);

  // الأسعار من الداتابيز
  const { rows, failed } = usePrices();
  const products = useMemo(() => applyPrices(menuData, rows, failed), [rows, failed]);

  // ===================================================
  // FILTER
  // ===================================================

  const filteredProducts = useMemo(() => {
    const searchValue = search
      .trim()
      .toLowerCase();

    return products.filter((item) => {
      // -----------------------------------------------
      // لو اختارنا السلطات:
      // تظهر السلطات مهما كان الـ Main Category
      // -----------------------------------------------

      if (activeSub === "salads") {
        const matchesSearch =
          !searchValue ||
          item.name
            .toLowerCase()
            .includes(searchValue) ||
          item.description
            ?.toLowerCase()
            .includes(searchValue);

        return (
          item.subCategory === "salads" &&
          matchesSearch
        );
      }

      // -----------------------------------------------
      // Main Category
      // -----------------------------------------------

      const matchesMain =
        activeMain === "all" ||
        item.mainCategory === activeMain;

      // -----------------------------------------------
      // Sub Category
      // -----------------------------------------------

      const matchesSub =
        activeSub === "all" ||
        item.subCategory === activeSub;

      // -----------------------------------------------
      // Search
      // -----------------------------------------------

      const matchesSearch =
        !searchValue ||
        item.name
          .toLowerCase()
          .includes(searchValue) ||
        item.description
          ?.toLowerCase()
          .includes(searchValue);

      return (
        matchesMain &&
        matchesSub &&
        matchesSearch
      );
    });
  }, [
    products,
    activeMain,
    activeSub,
    search,
  ]);

  // ===================================================
  // CATEGORY HANDLERS
  // ===================================================

  const handleMainCategory = (category) => {
    setActiveMain(category);
    setActiveSub("all");
  };

  const handleSubCategory = (category) => {
    setActiveSub(category);
  };

  // ===================================================
  // RETURN
  // ===================================================

  return (
    <main
      className="menu-page"
      dir="rtl"
    >
      {/* HEADER */}

      <header className="menu-header">
        <button
          className="back-btn"
          onClick={onBack}
          aria-label="العودة"
        >
          ←
        </button>

        <div className="menu-logo-mark">
          الشبراوي
        </div>

        <h1>المنيو</h1>

        <p>ملوك الفول والطعمية</p>
      </header>

      {/* SEARCH + THEME */}

      <div className="menu-tools">
        <div className="search-box">
          <span className="search-icon">
            ⌕
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="ابحث عن اسم المنتج..."
            dir="rtl"
          />

          {search && (
            <button
              className="clear-search"
              onClick={() =>
                setSearch("")
              }
              aria-label="مسح البحث"
            >
              ×
            </button>
          )}
        </div>

        <ThemeToggle
          darkMode={darkMode}
          onToggle={() =>
            setDarkMode((prev) => !prev)
          }
        />
      </div>

      {/* MAIN CATEGORIES */}

      <nav className="main-categories sticky-categories">
        {mainCategories.map((category) => (
          <button
            key={category.id}
            className={
              activeMain === category.id
                ? "category-btn active"
                : "category-btn"
            }
            onClick={() =>
              handleMainCategory(
                category.id
              )
            }
          >
            {category.name}
          </button>
        ))}
      </nav>

      {/* SUB CATEGORIES */}

      {activeMain !== "all" &&
        subCategories[activeMain] && (
          <nav className="sub-categories sticky-subcategories">
            {subCategories[
              activeMain
            ].map((category) => (
              <button
                key={category.id}
                className={
                  activeSub === category.id
                    ? "sub-category-btn active"
                    : "sub-category-btn"
                }
                onClick={() =>
                  handleSubCategory(
                    category.id
                  )
                }
              >
                {category.name}
              </button>
            ))}
          </nav>
        )}

      {/* PRODUCTS */}

      <section className="products-container">
        {failed && (
          <div className="empty-menu">
            مقدرناش نحدّث الأسعار، ممكن تكون مختلفة
          </div>
        )}

        {filteredProducts.map((item) => (
          <article
            className="menu-item"
            key={item.id}
          >
            <div className="item-info">
              <h2>{item.name}</h2>

      {item.description && (
        <p className={
          item.mainCategory === "meat-sandwiches"
            ? "product-description meat-text"
            : "product-description"
        }>
          {item.description}
        </p>
      )}

      {item.ingredients && (
        <p className={
          item.mainCategory === "meat-sandwiches"
            ? "product-ingredients meat-text"
            : "product-ingredients"
        }>
          المكونات: {item.ingredients}
        </p>
      )}
            </div>

            {/* بلدي / شامي */}

            {item.balady !== undefined ||
            item.shamy !== undefined ? (
              <div className="sandwich-prices">
                <div className="price-column">
                  <span>بلدي</span>

                  <strong>
                    {item.balady === "-"
                      ? "—"
                      : item.balady}
                  </strong>
                </div>

                <div className="price-divider"></div>

                <div className="price-column">
                  <span>شامي</span>

                  <strong>
                    {item.shamy === "-"
                      ? "—"
                      : item.shamy}
                  </strong>
                </div>
              </div>
            ) : (
              <div className="single-price">
                <strong>
                  {item.price}
                </strong>

                <span>جنيه</span>
              </div>
            )}
          </article>
        ))}

        {filteredProducts.length === 0 && (
          <div className="empty-menu">
            مفيش أصناف مطابقة للبحث
          </div>
        )}
      </section>

      {/* HOTLINE */}

      <a
        href="tel:16842"
        className="hotline-mini"
      >
        <span>HOT LINE</span>
        <strong>16842</strong>
      </a>
    </main>
  );
}

// =====================================================
// APP
// =====================================================

export default function App() {
  const [page, setPage] =
    useState("home");

  return (
    <>
      {page === "home" && (
        <Home
          onMenu={() =>
            setPage("menu")
          }
        />
      )}

      {page === "menu" && (
        <Menu
          onBack={() =>
            setPage("home")
          }
        />
      )}
    </>
  );
}