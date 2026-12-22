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
		"content": `<style>.ixdym0rau {
  fill: currentColor;
  d: path("M16 22H8a5 5 0 0 1-5-5v-5.185a5 5 0 0 1 1.707-3.763l4-3.5a5 5 0 0 1 6.586 0l4 3.5A5 5 0 0 1 21 11.815V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22m-8-7v2a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293L15 14.414a2 2 0 0 0 0-2.828L14.414 11a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 15");
}
</style><path class="ixdym0rau"/>`,
		"fallback": "coolicons:house-edit-fill-round",
	});
}

export default Component;
