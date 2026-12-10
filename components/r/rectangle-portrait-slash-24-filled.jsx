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
		"content": `<style>.vago6nrju {
  fill: currentColor;
  d: path("M19.544 3.59c.29.486.456 1.053.456 1.66v13.5A3.25 3.25 0 0 1 16.75 22h-9.5c-.64 0-1.237-.186-1.74-.506zM16.75 2c.64 0 1.236.186 1.74.505L4.454 20.409A3.24 3.24 0 0 1 4 18.75V5.25A3.25 3.25 0 0 1 7.25 2z");
}
</style><path class="vago6nrju"/>`,
		"fallback": "fluent:rectangle-portrait-slash-24-filled",
	});
}

export default Component;
