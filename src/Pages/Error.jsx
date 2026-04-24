import { Link } from "react-router-dom";
export function Error() {
  return (
    <div>
      <h1
        style={{ color: "red", justifyContent: "center", height: "30vh" }}
        className="header__banner"
      >
        Ошибка 404 Введите корректный URL - адресс
      </h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingBottom: "20px",
        }}
      >
        <p
          style={{
            color: "red",
            justifyContent: "center",
            paddingBottom: "20px",
          }}
        >
          Нажмите на кнопку чтобы перейти на главную страницу
        </p>
        <Link
          to="/"
          style={{
            alignItems: "center",
            background: "grey",
            color: "red",
            cursor: "pointer",
            padding: "10px",
            border: "1px red solid",
            borderRadius: "8px",
          }}
        >
          Нажать
        </Link>
      </div>
    </div>
  );
}
