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
		"content": `<style>.l6panvboi {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0Zm-6 6h18v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Zm11.001 10a.998.998 0 0 0 .985-1.164l-.248-1.493l1.302-1.303a.999.999 0 0 0-.565-1.697l-1.815-.259l-.766-1.531a.998.998 0 0 0-1.788 0l-.766 1.531l-1.815.259a1.001 1.001 0 0 0-.565 1.697l1.302 1.303l-.248 1.493a1 1 0 0 0 .392.968a1 1 0 0 0 1.041.09L12 19.118l1.553.776c.138.07.291.106.446.106Z");
}
</style><path class="l6panvboi"/>`,
		"fallback": "coolicons:calendar-star-fill",
	});
}

export default Component;
