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
		"content": `<style>.c0r2dobhw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5 26.28L21.72 9.56l4.56 4.56L9.56 30.84zm22.8-10.64L11.08 32.36l4.56 4.56L32.36 20.2zm6.08 6.08L17.16 38.44L21.72 43l16.72-16.72zM27.8 5c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04S26.12 5 27.8 5m6.08 6.08c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04s1.36-3.04 3.04-3.04m6.08 6.08c1.68 0 3.04 1.36 3.04 3.04s-1.36 3.04-3.04 3.04s-3.04-1.36-3.04-3.04s1.36-3.04 3.04-3.04");
}
</style><path class="c0r2dobhw"/>`,
		"fallback": "arcticons:ecinet",
	});
}

export default Component;
