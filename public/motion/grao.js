export function initGrain() {
  const canvas = document.createElement('canvas');
  canvas.width = 180; canvas.height = 180;
  const context = canvas.getContext('2d');
  if (!context) return;
  const paint = () => {
    const image = context.createImageData(180, 180);
    for (let index = 0; index < image.data.length; index += 4) {
      const tone = Math.random() * 255;
      image.data[index] = tone; image.data[index + 1] = tone; image.data[index + 2] = tone; image.data[index + 3] = Math.random() * 38;
    }
    context.putImageData(image, 0, 0);
    let layer = document.querySelector('.grain-layer');
    if (!layer) { layer = document.createElement('div'); layer.className = 'grain-layer'; layer.setAttribute('aria-hidden', 'true'); document.body.append(layer); }
    layer.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`;
    layer.style.transform = `translate3d(${Math.round(Math.random() * 4)}px, ${Math.round(Math.random() * 4)}px, 0)`;
  };
  paint();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.setInterval(paint, 100);
}
