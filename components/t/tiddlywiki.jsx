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
		"content": `<style>.bl4l3_r4w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.647 24.879A25.6 25.6 0 0 0 25 27.107c2.911 0 5.43.112 8.033.112a8 8 0 0 0 2.687-1.176c1.288-.896 2.463-3.639 2.463-3.639c.98.54 2.141.678 3.618-.836c1.608-1.648.916-5.265.916-5.937c.17-.938.432-1.857.784-2.743a7.84 7.84 0 0 1-4.198 1.567c-2.103-.17-3.471-2.35-4.143-2.35s-1.527 2.815-1.303 5.502a67 67 0 0 0-7.821-.409c-1.52.075-3.75-1.287-6.438-1.287s-6.101 1.343-6.101 5.374a3.82 3.82 0 0 0 2.151 3.594a8.1 8.1 0 0 0-1.256 5.083c0 1.65 2.435 4.282 3.051 4.282h1.064");
}

.w74ngabpo {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.595 12.44c-.392 2.743.224 6.942 5.766 6.942c2.855 0 3.688-.592 3.688-.592");
}

.yl857hvrh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.528 26.26a8.7 8.7 0 0 0-.938 4.066c0 1.231 1.903 3.527 3.134 4.058c1.04.205 1.866.299 1.866.299m8.127-7.473a46 46 0 0 0-.047 4.768a15.2 15.2 0 0 0 2.957 3.665c.33.17.694.256 1.064.252m-5.907-8.719a15.2 15.2 0 0 0-.95 4c.083.504 1.057 3.506 1.59 3.786c.385.173.81.243 1.23.205");
}
</style><path class="w74ngabpo"/><path class="bl4l3_r4w"/><path class="yl857hvrh"/>`,
		"fallback": "arcticons:tiddlywiki",
	});
}

export default Component;
