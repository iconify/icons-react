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
		"content": `<style>.lvz5eccvb {
  fill: currentColor;
  d: path("M12.258 2a5.5 5.5 0 0 0-.656 1H6.25C5.56 3 5 3.56 5 4.25v15.5c0 .69.56 1.25 1.25 1.25h11.5c.69 0 1.25-.56 1.25-1.25v-9.352l.115-.062l.066-.034l.819.82v8.628A2.25 2.25 0 0 1 17.75 22H6.25A2.25 2.25 0 0 1 4 19.75V4.25A2.25 2.25 0 0 1 6.25 2zM8.5 10a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3m8-9a4.5 4.5 0 0 1 3.515 7.308l2.839 2.839a.5.5 0 1 1-.707.707l-2.84-2.84A4.5 4.5 0 1 1 16.5 1m0 1a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7");
}
</style><path class="lvz5eccvb"/>`,
		"fallback": "fluent:door-search-24-light",
	});
}

export default Component;
