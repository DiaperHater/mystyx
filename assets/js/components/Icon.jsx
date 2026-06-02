export default function Icon({
  name,
  className = "",
  size = 24,
  style = null,
  clickHandler
}) {
  if (!THEME_DATA) {
    return null;
  }
  const width = size?.width || size;
  const height = size?.height || size;

  return (
    <svg onClick={clickHandler} className={className} width={width} height={height} style={style}>
      <use href={`${THEME_DATA.spriteUrl}#icon-${name}`} />
    </svg>
  );
}
