
function Item(props) {
  let textStyle = {};

  if (props.item.packed) {
    textStyle.textDecoration = "line-through";
  }

  return (
    <li>
      <input
        type="checkbox"
        checked={props.item.packed}
        onChange={function () {
          props.onUpdateItem(props.item.id);
        }}
      />

      <span style={textStyle}>
        {props.item.quantity} {props.item.description}
      </span>

      <button
        type="button"
        onClick={function () {
          props.onDeleteItem(props.item.id);
        }}
      >
        ❌
      </button>
    </li>
  );
}

function PackingList(props) {
  return (
    <div className="list">
      <ul>
        {props.items.map(function (item) {
          return (
            <Item
              item={item}
              onUpdateItem={props.onUpdateItem}
              onDeleteItem={props.onDeleteItem}
              key={item.id}
            />
          );
        })}
      </ul>
    </div>
  );
}

export default PackingList;
