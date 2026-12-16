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
		"content": `<style>.c7w7p_bpq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.5 5.5v18m-29-18v18m8-18v18m29-18v18m-8 0a10.5 10.5 0 0 1-21 0");
}

.kvtojcw6n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 24a18.5 18.5 0 0 1-37 0m0-18.5h8m21 0h8M5.5 13h8m21 0h8");
}
</style><path class="c7w7p_bpq"/><path class="kvtojcw6n"/>`,
		"fallback": "arcticons:bitmagnet",
	});
}

export default Component;
