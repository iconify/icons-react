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
		"content": `<style>.aems1hbgm {
  cx: 34.465px;
  cy: 16.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.eohjgsb7x {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M19.39 13.102a7.854 7.854 0 0 0-7.855 7.854c0 6.15 6 13.566 7.566 15.378a.48.48 0 0 0 .726 0c1.53-1.8 7.416-9.228 7.416-15.378a7.854 7.854 0 0 0-7.854-7.854m0 10.8a2.94 2.94 0 1 1 2.933-2.946v.006a2.934 2.934 0 0 1-2.934 2.934z");
}

.euuqnpaoy {
  cx: 19.465px;
  cy: 40.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.k872-nbrf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.465 14.5L21.276 8.346M34.465 31.5l-13.286 7.971M34.465 27.5v-9");
}

.l521w-x-l {
  cx: 19.465px;
  cy: 7.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.oz82f6pcf {
  cx: 34.465px;
  cy: 29.5px;
  r: 2px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="eohjgsb7x"/><circle class="euuqnpaoy"/><circle class="oz82f6pcf"/><circle class="aems1hbgm"/><circle class="l521w-x-l"/><path class="k872-nbrf"/>`,
		"fallback": "arcticons:dawarich",
	});
}

export default Component;
