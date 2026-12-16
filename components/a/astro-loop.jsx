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
		"content": `<style>.k0tck3bcr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.166 2.495L10.3 45.505l13.783-9.133L37.7 45.506z");
}

.qblf2s3df {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.1 4.438c10.08 1.532 17.53 10.2 17.53 20.396a20.63 20.63 0 0 1-6.41 14.946m-28.375.063A20.63 20.63 0 0 1 3.37 24.836c0-10.341 7.656-19.085 17.906-20.45m10.271 39.649a20.63 20.63 0 0 1-15.018.03");
}

.td94l6b8u {
  cx: 24px;
  cy: 21.089px;
  r: 1.767px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.uu1wyhblu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.207 25.43L24 13.646L19.793 25.43z");
}
</style><path class="qblf2s3df"/><circle class="td94l6b8u"/><path class="uu1wyhblu"/><path class="k0tck3bcr"/>`,
		"fallback": "arcticons:astro-loop",
	});
}

export default Component;
