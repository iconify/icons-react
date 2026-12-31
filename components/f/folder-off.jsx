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
		"content": `<style>.v-gfcz3uc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h7a2 2 0 0 1 2 2v8m-2 4H5a2 2 0 0 1-2-2V6c0-.552.224-1.052.586-1.414M9 4h1l2 2M2 3l19 19");
}
</style><path class="v-gfcz3uc"/>`,
		"fallback": "coolicons:folder-off",
	});
}

export default Component;
