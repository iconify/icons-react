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
		"content": `<style>.ed_vk1bec {
  d: path("M12 14L12 18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.m-rom16pb {
  stroke-opacity: 0.4;
  d: path("M3 9L3 3L9 3M15 3L21 3L21 9M21 15L21 21L15 21M9 21L3 21L3 15");
}

.sk118jk2s {
  fill: currentColor;
  d: path("M8.4645 13.5355C9.3682 14.4392 10.6196 15 12 15C14.7614 15 17 12.7614 17 10L17 7C17 6.4477 16.5523 6 16 6C15.7183 6 15.4496 6.1189 15.2601 6.3273L14 7.7134L12.7399 6.3273C12.5504 6.1189 12.2817 6 12 6C11.7183 6 11.4496 6.1189 11.2601 6.3273L10 7.7134L8.7399 6.3273C8.5504 6.1189 8.2817 6 8 6C7.4477 6 7 6.4477 7 7L7 10C7 11.3804 7.5608 12.6318 8.4645 13.5355Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="m-rom16pb"/><path class="sk118jk2s"/><path class="ed_vk1bec"/></g>`,
		"fallback": "keyline-icons:scan-flower-sharp-duotone",
	});
}

export default Component;
