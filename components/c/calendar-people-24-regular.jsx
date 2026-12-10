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
		"content": `<style>.srpcsfbds {
  fill: currentColor;
  d: path("M17 18a2 2 0 0 1 2 2c0 1.48-.933 3-3.5 3S12 21.48 12 20a2 2 0 0 1 2-2zm4.4 0a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4q-.26 0-.493-.023A4.1 4.1 0 0 0 20 20c0-.768-.289-1.47-.764-2zM17.75 3A3.25 3.25 0 0 1 21 6.25v6.8a2.5 2.5 0 0 0-1.5.159V8.5h-15v9.25c0 .966.784 1.75 1.75 1.75h4.793q-.042.245-.043.5c0 .328.037.666.117 1H6.25A3.25 3.25 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zM15.5 13a2 2 0 1 1 0 4a2 2 0 0 1 0-4m5 1a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3M6.25 4.5A1.75 1.75 0 0 0 4.5 6.25V7h15v-.75a1.75 1.75 0 0 0-1.75-1.75z");
}
</style><path class="srpcsfbds"/>`,
		"fallback": "fluent:calendar-people-24-regular",
	});
}

export default Component;
