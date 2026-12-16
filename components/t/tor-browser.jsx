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
		"content": `<style>.b_vg2tjck {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 13.72c5.678.002 10.278 4.606 10.276 10.284C34.274 29.678 29.675 34.278 24 34.28");
}

.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.egz9d68be {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 7.88c8.903 0 16.12 7.217 16.12 16.12S32.903 40.12 24 40.12");
}

.njn15msyv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 19a5 5 0 0 1 0 10");
}
</style><circle class="cpk0fnbgt"/><path class="njn15msyv"/><path class="b_vg2tjck"/><path class="egz9d68be"/>`,
		"fallback": "arcticons:tor-browser",
	});
}

export default Component;
