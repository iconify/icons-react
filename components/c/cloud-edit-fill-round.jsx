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
		"content": `<style>.n6_a_kbaf {
  fill: currentColor;
  d: path("M6.26 8.045C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.246 3.217 3.547 3.415 5.951A5.002 5.002 0 0 1 18 20H7a6 6 0 0 1-.74-11.955M8 14v2a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 13.414a2 2 0 0 0 0-2.828L14.414 10a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 14");
}
</style><path class="n6_a_kbaf"/>`,
		"fallback": "coolicons:cloud-edit-fill-round",
	});
}

export default Component;
