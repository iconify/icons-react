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
		"content": `<style>.b1lwu4-hi {
  fill: currentColor;
  d: path("M19.063 15.344a2 2 0 0 0 2.899 0l.844-.887a6.2 6.2 0 0 1 1.753 1.1l-.326 1.098a2 2 0 0 0 1.45 2.511l.978.235a6.8 6.8 0 0 1 .008 2.152l-1.025.254a2 2 0 0 0-1.442 2.496l.335 1.16a6.2 6.2 0 0 1-1.752 1.089l-.85-.894a2 2 0 0 0-2.898 0l-.843.886a6.2 6.2 0 0 1-1.754-1.1l.325-1.098a2 2 0 0 0-1.45-2.511l-.976-.235a6.8 6.8 0 0 1-.008-2.152l1.024-.254a2 2 0 0 0 1.44-2.496l-.333-1.159a6.2 6.2 0 0 1 1.75-1.09zM13.61 2.109c.24-.15.54-.15.78 0c5.24 3.2 9.39 3.641 9.43 3.641c.38.04.68.36.68.75V14q0 .078-.003.155A7.5 7.5 0 0 0 23 13.428V7.149c-1.4-.24-4.83-1.05-9-3.52C9.83 6.1 6.4 6.9 5 7.15V14c0 6.9 7.59 9.95 9 10.46l.105-.041q.415.674.957 1.244a14 14 0 0 1-.842.307a.83.83 0 0 1-.44 0C13.36 25.84 3.5 22.68 3.5 14V6.5c0-.39.29-.71.68-.75c.04 0 4.19-.44 9.43-3.64M20.5 19a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="b1lwu4-hi"/>`,
		"fallback": "fluent:shield-settings-28-regular",
	});
}

export default Component;
