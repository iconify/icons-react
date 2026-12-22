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
		"content": `<style>.iu0ai4exc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h5l2 2h4l2-2h5v8H3zm2-6l-2 6m16-6l2 6m-6-7l-3-3l-3 3m3-3v8");
}
</style><path class="iu0ai4exc"/>`,
		"fallback": "coolicons:inbox-upload-sharp",
	});
}

export default Component;
