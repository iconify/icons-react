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
		"content": `<style>.j-l5prgzt {
  cx: 35.955px;
  cy: 10.895px;
  r: 1.945px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.j7kbglwgb {
  cx: 24px;
  cy: 25.15px;
  r: 6.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.k2nwyjbnu {
  cx: 24px;
  cy: 25.15px;
  r: 10.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.xvwkd45pw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M36.122 4.353a6.5 6.5 0 0 0-3.399.853c-1.802 1.029-3.891 1.444-5.966 1.444H14.059A8.56 8.56 0 0 0 5.5 15.209V35.09a8.56 8.56 0 0 0 8.56 8.56h19.88a8.56 8.56 0 0 0 8.56-8.56V11.13c0-3.59-2.79-6.687-6.378-6.776");
}
</style><circle class="j-l5prgzt"/><path class="xvwkd45pw"/><circle class="j7kbglwgb"/><circle class="k2nwyjbnu"/>`,
		"fallback": "arcticons:piwigo",
	});
}

export default Component;
