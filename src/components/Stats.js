
function Stats(props) {
  const totalItems = props.items.length;

  const packedItems = props.items.filter(function (item) {
    return item.packed;
  }).length;

  let percentage = 0;

  if (totalItems > 0) {
    percentage = Math.round((packedItems / totalItems) * 100);
  }

  return (
    <footer className="stats">
      <em>
        {totalItems === 0
          ? "Start adding some items to your packing list!"
          : percentage === 100
          ? "You got everything!"
          : `You have ${totalItems} items in the list. You already packed ${packedItems} (${percentage}%).`}
      </em>
    </footer>
  );
}

export default Stats;
