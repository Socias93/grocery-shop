interface Props {
  isFavored: boolean;
  setFavored(): void;
}

function Favorite({ isFavored, setFavored }: Props) {
  let classes = "clickable fa-heart fa-";

  classes += isFavored ? "solid" : "regular";

  return (
    <>
      <td>
        <i onClick={setFavored} className={classes}></i>
      </td>
    </>
  );
}

export default Favorite;
