import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.phq87qh_x {
  fill: currentColor;
  d: path("M13 2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM5.788 16.588c.337.257.756.412 1.212.412h6a2 2 0 0 0 2-2V5c0-.271-.055-.53-.153-.766zM7 3a2 2 0 0 0-2 2v10c0 .27.054.528.151.764L14.21 3.41A2 2 0 0 0 13 3z");
}
</style><path class="phq87qh_x"/>`,
		"fallback": "fluent:rectangle-portrait-slash-20-regular",
	});
}

export default Component;
