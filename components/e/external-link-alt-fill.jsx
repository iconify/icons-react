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
		"content": `<style>.oom3_lc5f {
  fill: currentColor;
  d: path("M12 18.414V15a3 3 0 0 0-3-3H5.586l-1.293-1.293A1 1 0 0 1 4 10V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-3a1 1 0 0 1-.707-.293ZM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-2 0v-2.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H4a1 1 0 0 1 0-2");
}
</style><path class="oom3_lc5f"/>`,
		"fallback": "coolicons:external-link-alt-fill",
	});
}

export default Component;
