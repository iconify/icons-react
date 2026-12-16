import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.d59uosb-f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.566 16.661c1.69.203 5.16-2.58 5.16-2.58s3.59-2.63 3.83-4.32c-4.81-2.88-7.69-5.29-10.1-3.85c-2.02 1.95-.44 5.36 1.1 10.7z");
}

.piegqqqdj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.316 32.861c-3.36 2.4-5.8 3.28-9.17-.856m15.57-2.944c5.77-3.36-1.11-8.41-5.43-5.52c-3.85 2.88-.335 9.37 5.43 5.52");
}

.u2p73cb3v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.696 7.811c1.92.096 2.69-.48 3.17-2.21m7.65 4.08c-2.38-.286-8.58 4.16-8.96 6.78m25.46-2.6c1.02-1.74 4.1-.001 4.1 5.22c1.92-7.69 8.27-5.96 3.85-.96c-.673.864-2.98 2.4-2.4 3.56c4.81 10.6-.192 15.8-6.25 18.6c-7.4 3.36-16.2 4.52-21.2-8.17c-1.63-4.23.48-10.6 2.4-11.5c1.92-.962 5.59-.833 13.5.48c2.04.341 5.46 1.87 6.74.962");
}

.wujtf2bgg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.916 13.161l-6.73 1.55v2.2m6.73 1.15l4.81.961");
}

.yhjroacla {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.216 24.861c2.4 4.33 7.21.961 4.74-1.98m-7.54-3.02l-.067-2.25l6.76-.989v3.91m.007-3.871l4.81 1.44v3.35m-.01-3.99v-4.32l4.8 1.07l.022 7.75");
}
</style><path class="d59uosb-f"/><path class="u2p73cb3v"/><path class="piegqqqdj"/><path class="yhjroacla"/><path class="wujtf2bgg"/>`,
		"fallback": "arcticons:diun",
	});
}

export default Component;
