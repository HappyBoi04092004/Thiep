import React from "react";
import kisses from "../kisses.gif";

/**
 * Success component displaying a sweet message and a love letter upon acceptance.
 *
 * @returns {JSX.Element} JSX element representing the Success component.
 */
const Success = () => {
  // Format current date dynamically
  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(
    today.getMonth() + 1
  ).padStart(2, '0')}/${today.getFullYear()}`;

  return (
    <div className="App-success">
      {/* Displaying a cute kisses gif */}
      <img className="App-gif" src={kisses} alt="Kisses" />
      
      {/* Elegant Letter Container */}
      <div className="love-letter-container">
        <div className="love-letter">
          <div className="love-letter-header">
            <h3>Gửi bạn nhỏ có tên Diệu Linh ❤️</h3>
          </div>
          <div className="love-letter-body">
            <p>
              Tình hình là anh thích em lắm ròiiii. Hiện tại cũng muốn tiến xa hơn với em.
            </p>
            <p>
              Anh sẽ luôn ở bên cạnh, lắng nghe, chăm sóc và cùng em trong tương lai.
              Nếu sau này anh có làm em giận thì đừng có bỏ đi. Có gì chúng ta có thể
              ngồi lại với nhau để giải quyết vấn đề. Mặc dù lắm lúc anh hơi vụng về
              trong cách ăn nói, mong em hiểu vì thực sự anh rất iu em.
            </p>
            <p className="love-letter-signature">Anh yêu emm❤️</p>
          </div>
        </div>
      </div>

      {/* Displaying the date of the special moment */}
      <p className="App-text-date">{formattedDate}</p>
    </div>
  );
};

export default Success;
