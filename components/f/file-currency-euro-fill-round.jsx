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
		"content": `<style>.ucx3gzbdu {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Zm-3.697 7H9a1 1 0 0 0 0 2h.303a3.832 3.832 0 0 0 6.404 1.707a.999.999 0 1 0-1.414-1.414A1.828 1.828 0 0 1 11.468 16H12a1 1 0 0 0 0-2h-.532a1.832 1.832 0 0 1 2.825-.293a.999.999 0 1 0 1.414-1.414A3.82 3.82 0 0 0 13 11.172A3.83 3.83 0 0 0 9.303 14");
}
</style><path class="ucx3gzbdu"/>`,
		"fallback": "coolicons:file-currency-euro-fill-round",
	});
}

export default Component;
