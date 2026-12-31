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
		"content": `<style>.lfq8vvbxi {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Zm-3.764 4.832a3 3 0 1 0 5.527 2.335a3 3 0 0 0-5.527-2.335M9 20h6a1 1 0 0 0 1-1c0-.257-.075-.506-.209-.725C15.124 17.188 13.099 17 12 17s-3.124.188-3.791 1.275A1.4 1.4 0 0 0 8 19a1 1 0 0 0 1 1");
}
</style><path class="lfq8vvbxi"/>`,
		"fallback": "coolicons:file-user-fill",
	});
}

export default Component;
