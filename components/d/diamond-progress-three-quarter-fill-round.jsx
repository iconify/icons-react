import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ufmc7ublq {
  fill: currentColor;
  d: path("M15.707 20.707a5.243 5.243 0 0 1-7.414 0l-5-5a5.243 5.243 0 0 1 0-7.414l5-5a5.243 5.243 0 0 1 7.414 0l5 5a5.243 5.243 0 0 1 0 7.414Zm3.586-6.414a3.243 3.243 0 0 0 0-4.586l-5-5a3.243 3.243 0 0 0-4.586 0l-5 5a3.243 3.243 0 0 0 0 4.586l5 5a3.243 3.243 0 0 0 4.586 0ZM11 7a1.002 1.002 0 0 1 1.707-.707l5 5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414 0l-5-5A1 1 0 0 1 7 11h4Z");
}
</style><path class="ufmc7ublq"/>`,
		"fallback": "coolicons:diamond-progress-three-quarter-fill-round",
	});
}

export default Component;
