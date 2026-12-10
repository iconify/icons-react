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
		"content": `<style>.uatprsr6a {
  fill: currentColor;
  d: path("M13.61 2.11c.24-.15.54-.15.78 0c5.24 3.2 9.39 3.64 9.43 3.64c.38.04.68.36.68.75V14c0 8.68-9.86 11.84-10.28 11.97a.83.83 0 0 1-.44 0C13.36 25.84 3.5 22.68 3.5 14V6.5c0-.39.29-.71.68-.75c.04 0 4.19-.44 9.43-3.64M14 3.63C9.83 6.1 6.4 6.9 5 7.15V14c0 6.9 7.59 9.95 9 10.46c1.41-.51 9-3.55 9-10.46V7.15c-1.4-.24-4.83-1.05-9-3.52m4.47 6.59a.75.75 0 0 1 1.06 1.06l-6.5 6.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l2.97 2.97z");
}
</style><path class="uatprsr6a"/>`,
		"fallback": "fluent:shield-task-28-regular",
	});
}

export default Component;
