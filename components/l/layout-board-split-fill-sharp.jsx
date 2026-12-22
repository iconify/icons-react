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
		"content": `<style>.x8kfz_bch {
  fill: currentColor;
  d: path("M11 3v8H3V4a1 1 0 0 1 1-1Zm2 5V3h7a1 1 0 0 1 1 1v4Zm0 6v-4h8v4Zm-2-1v8H4a1 1 0 0 1-1-1v-7Zm2 3h8v4a1 1 0 0 1-1 1h-7Z");
}
</style><path class="x8kfz_bch"/>`,
		"fallback": "coolicons:layout-board-split-fill-sharp",
	});
}

export default Component;
