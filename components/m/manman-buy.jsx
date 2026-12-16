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
		"content": `<style>.eg6eu6btw {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4m9.054 10.64v15.72");
}

.q9305o0tx {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.73 19.691a20.7 20.7 0 0 1-.632 3.902m4.009-4.518c.222.656.5 1.649.595 2.322m2.063-4.639h7.467v3.677h-7.467zm.112 1.838h7.102m-8.214 3.72h9.466v2.567h-9.466zm3.19.074v2.44m3.087-2.44v2.44m-6.784 1.966h9.349c-2.015 3.163-6.766 4.528-9.607 4.863");
}

.v95d2bsul {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.599 31.599c-2.83-.26-7.381-2.199-8.952-4.724");
}
</style><path class="eg6eu6btw"/><path class="q9305o0tx"/><path class="v95d2bsul"/>`,
		"fallback": "arcticons:manman-buy",
	});
}

export default Component;
