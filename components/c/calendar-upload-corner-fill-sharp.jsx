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
		"content": `<style>.pkbq-5bex {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1h3a1 1 0 0 1 1 1v3H3V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 2 0Zm9.018 8h-.03a3 3 0 0 0-2.113.875l-3 3a3.006 3.006 0 0 0 0 4.25l.168.168A1 1 0 0 1 12.336 22H4a1 1 0 0 1-1-1V10h18v1.529a1 1 0 0 1-1.499.867A2.9 2.9 0 0 0 18.018 12m2.275 6.707L19 17.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><path class="pkbq-5bex"/>`,
		"fallback": "coolicons:calendar-upload-corner-fill-sharp",
	});
}

export default Component;
