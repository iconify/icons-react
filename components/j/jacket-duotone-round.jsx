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

.pen6c9bio {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 3L5.69 4.54a2 2 0 0 0-.852 1.272l-1.651 8.253a1 1 0 0 0 .738 1.166L7 16v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3l3.075-.769a1 1 0 0 0 .738-1.166l-1.65-8.253a2 2 0 0 0-.852-1.272L16 3M7 13v3m10-3v3M8 3l4 6l4-6Zm4 6v12");
}

.w5mlzibkh {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 3h8l2.311 1.54c.441.295.747.752.851 1.272l1.651 8.253a1 1 0 0 1-.738 1.166L17 16v3a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-3l-3.075-.769a1 1 0 0 1-.738-1.166l1.651-8.253c.104-.52.41-.977.851-1.272Z");
}
</style><g class="ft5dv1b6b"><path class="w5mlzibkh"/><path class="pen6c9bio"/></g>`,
		"fallback": "coolicons:jacket-duotone-round",
	});
}

export default Component;
