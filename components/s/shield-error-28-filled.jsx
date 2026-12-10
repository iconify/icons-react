import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":28,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.hnl77ccqn {
  fill: currentColor;
  d: path("M13.61 2.11c.24-.15.54-.15.78 0c5.24 3.2 9.39 3.64 9.43 3.64c.38.04.68.36.68.75V14c0 8.68-9.86 11.84-10.28 11.97a.83.83 0 0 1-.44 0C13.36 25.84 3.5 22.68 3.5 14V6.5c0-.39.29-.71.68-.75c.04 0 4.19-.44 9.43-3.64M14 18.75a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5M14 7a.75.75 0 0 0-.75.75v8.5a.75.75 0 0 0 1.5 0v-8.5A.75.75 0 0 0 14 7");
}
</style><path class="hnl77ccqn"/>`,
		"fallback": "fluent:shield-error-28-filled",
	});
}

export default Component;
