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
		"content": `<style>.bwhc0gb6l {
  d: path("M12 5V12H18M17 15V23M21 15V23");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.timm9qv-m {
  stroke-opacity: 0.4;
  d: path("M2.4508 8.8672L2.2352 9.8437C2.0789 10.5518 2 11.2748 2 12C2 17.5228 6.4772 22 12 22H13M22 13V12C22 6.4772 17.5228 2 12 2C9.241 2 6.6046 3.1399 4.7147 5.1499L4.2582 5.6354M3.4346 1.4564L4.0714 5.9149L8.5301 5.2781");
}
</style><g class="gp_8x1bzb"><path class="timm9qv-m"/><path class="bwhc0gb6l"/></g>`,
		"fallback": "keyline-icons:history-pause-sharp-two-tone",
	});
}

export default Component;
