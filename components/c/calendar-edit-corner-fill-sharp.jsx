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
		"content": `<style>.u86lfekzx {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1h3a1 1 0 0 1 1 1v3H3V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 2 0m11.5 7a.5.5 0 0 1 0 1H18a3 3 0 0 0-2.126.876l-3.999 3.999A3 3 0 0 0 11 17.998V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10ZM13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="u86lfekzx"/>`,
		"fallback": "coolicons:calendar-edit-corner-fill-sharp",
	});
}

export default Component;
