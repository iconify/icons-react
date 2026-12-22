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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.wvkcq03_s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 12h-3.985A4 4 0 0 0 12 16.019V20a4 4 0 0 0 .106.944A8.94 8.94 0 0 1 8 20l-5 1l1-5a8.945 8.945 0 1 1 16.944-3.894A4 4 0 0 0 20 12");
}

.yxlm7zd0p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 20.944A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.944-4M16 16l4 4m0-4l-4 4");
}
</style><g class="ft5dv1b6b"><path class="wvkcq03_s"/><path class="yxlm7zd0p"/></g>`,
		"fallback": "coolicons:chat-circle-close-corner-duotone-sharp",
	});
}

export default Component;
