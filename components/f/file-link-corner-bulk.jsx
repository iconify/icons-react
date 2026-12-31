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
		"content": `<style>.cgk0mhbgs {
  d: path("M19 10h-4a3 3 0 0 1-3-3V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-3a1 1 0 0 0 1 1h1.586L14 5.414Zm-.557 14.685a4 4 0 0 1-2.363-4.48A4 4 0 0 1 15 14a1 1 0 0 1 0 2a2 2 0 1 0 0 4a1 1 0 0 1 0 2a4 4 0 0 1-1.557-.315m6.114-7.37a4 4 0 0 1 2.363 4.48A4 4 0 0 1 18 22a1 1 0 0 1 0-2a2 2 0 1 0 0-4a1 1 0 0 1 0-2a4 4 0 0 1 1.557.315M18 17a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.e-gjkshir {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.707 8.293A1 1 0 0 1 20 9v2.065a1 1 0 0 1-1.14.99a5 5 0 0 0-1.055-.05a3 3 0 0 0-.93.209c-.241.097-.51.097-.75 0A3 3 0 0 0 15 12a5.95 5.95 0 0 0-4.201 1.713a5.975 5.975 0 0 0-1.226 6.859A1 1 0 0 1 8.669 22H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 6a2 2 0 0 0 2 2h2l-4-4Z");
}
</style><g class="cuyn6tgcc"><path class="e-gjkshir"/><path class="cgk0mhbgs"/></g>`,
		"fallback": "coolicons:file-link-corner-bulk",
	});
}

export default Component;
