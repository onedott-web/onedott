export function Container({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component className={`site-container ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
