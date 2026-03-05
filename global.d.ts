declare module "*.css" {
  const content: { [className: string]: string } | undefined;
  export default content;
}
