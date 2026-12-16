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
		"content": `<style>.bn8j7nb2q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.484 12.017L5.153 33.555A21.6 21.6 0 0 1 3.5 25.23C3.5 13.226 13.226 3.5 25.23 3.5c7.034 0 13.283 3.336 17.254 8.517");
}

.e737suttd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.327 13.266A19.16 19.16 0 0 1 44.5 25.23c0 10.643-8.627 19.27-19.27 19.27c-8.144 0-15.108-5.05-17.93-12.185");
}

.kcxcq9b2j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M33.847 16.995c.14-.01.272-.02.413-.02a5.09 5.09 0 0 1 5.09 5.09c0 2.802-2.278 5.08-5.09 5.08s-5.08-2.278-5.08-5.08c0-1.078.333-2.076.897-2.893");
}

.nek8elbxg {
  cx: 36.779px;
  cy: 22.307px;
  r: 1.144px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.opibydb0g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.962 36.366h-5.004");
}
</style><path class="e737suttd"/><path class="bn8j7nb2q"/><path class="kcxcq9b2j"/><circle class="nek8elbxg"/><path class="opibydb0g"/>`,
		"fallback": "arcticons:graphwar-ii",
	});
}

export default Component;
