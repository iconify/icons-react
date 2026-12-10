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
		"content": `<style>.h7fcw-8gw {
  fill: currentColor;
  d: path("M12.258 2a5.5 5.5 0 0 0-.881 1.5H6.25a.75.75 0 0 0-.75.75v15.5c0 .414.336.75.75.75h11.5a.75.75 0 0 0 .75-.75v-9.128q.23-.088.45-.196L20 11.475v8.275A2.25 2.25 0 0 1 17.75 22H6.25A2.25 2.25 0 0 1 4 19.75V4.25A2.25 2.25 0 0 1 6.25 2zM8.5 10.25a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3m8-9.25a4.5 4.5 0 0 1 3.668 7.107l2.612 2.613a.75.75 0 1 1-1.06 1.06l-2.613-2.612A4.5 4.5 0 1 1 16.5 1m0 1.5a3 3 0 1 0 0 6a3 3 0 0 0 0-6");
}
</style><path class="h7fcw-8gw"/>`,
		"fallback": "fluent:door-search-24-regular",
	});
}

export default Component;
