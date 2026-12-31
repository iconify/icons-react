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
		"content": `<style>.rw2rlsbsr {
  fill: currentColor;
  d: path("m13.094 11.45l7.318 3.903A3 3 0 0 1 19 21H5a3 3 0 0 1-1.412-5.647l7.463-3.98c.145-.857.592-1.536 1.212-2.121c.191-.182.394-.351.597-.52c.304-.253.627-.508.86-.832c.189-.263.28-.578.28-.9a1.998 1.998 0 0 0-2.766-1.847A2 2 0 0 0 10 7a1 1 0 0 1-2 0a4 4 0 0 1 8 0c0 .744-.222 1.464-.657 2.069c-.334.463-.767.836-1.203 1.199c-.39.325-.865.689-1.046 1.182");
}
</style><path class="rw2rlsbsr"/>`,
		"fallback": "coolicons:hanger-fill",
	});
}

export default Component;
