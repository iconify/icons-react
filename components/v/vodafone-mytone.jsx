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
		"content": `<style>.agobv66_w {
  cx: 28.5px;
  cy: 25.5px;
  r: 3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.mrpigpbjb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21 39.5h6m-4.5-14V16l9-3v12.5");
}

.q7sip3boa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.5 39.5c0 2.216-1.784 4-4 4h-15c-2.216 0-4-1.784-4-4v-31c0-2.216 1.784-4 4-4h19z");
}

.u4s6-9f0u {
  cx: 19.5px;
  cy: 25.5px;
  r: 3px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="q7sip3boa"/><circle class="u4s6-9f0u"/><circle class="agobv66_w"/><path class="mrpigpbjb"/>`,
		"fallback": "arcticons:vodafone-mytone",
	});
}

export default Component;
