import { useState } from "react";

function Favorite() {
  const [isFavored, setFavored] = useState(false);

  let classes = "fa-heart fa-";

  classes += isFavored ? "solid" : "regular";

  return (
    <>
      <td>
        <i className={classes}> </i>
      </td>
    </>
  );
}

export default Favorite;
