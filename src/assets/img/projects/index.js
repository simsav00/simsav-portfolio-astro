const images = Object.fromEntries(
  Object.entries(
    import.meta.glob("./*.{png,jpg,jpeg,svg,webp}", {
      eager: true,
      import: "default",
    })
  ).map(([path, image]) => [
    path.match(/\.\/(.+)\.[^.]+$/)[1],
    image,
  ])
);

export default images;