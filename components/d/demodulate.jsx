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
		"content": `<style>.ng_bzjbrr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 25.904a3.69 3.69 0 0 0 3.692-3.692l-.064-7.321a3.692 3.692 0 1 1 7.383 0v23.962a3.692 3.692 0 0 0 7.384 0l.146-29.706a3.692 3.692 0 0 1 7.384 0v24.14a3.692 3.692 0 1 0 7.383 0v-7.399a3.69 3.69 0 0 1 3.692-3.692");
}
</style><path class="ng_bzjbrr"/>`,
		"fallback": "arcticons:demodulate",
	});
}

export default Component;
