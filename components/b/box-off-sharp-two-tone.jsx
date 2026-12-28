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
		"content": `<style>.azi4_xmfs {
  d: path("M12 12L12 22M18.735 18.735L12 22L2 17.1523L2 6.8477L5.265 5.265M1.7071 1.7071L22.2929 22.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qzp0p6tqe {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M19.4835 19.4835L12.4362 22.8998C12.3002 22.9657 12.1511 23 12 23C11.8489 23 11.6998 22.9657 11.5638 22.8998L1.5638 18.0521C1.219 17.885 1 17.5355 1 17.1523L1 6.8477C1 6.4645 1.219 6.115 1.5638 5.9479L4.5165 4.5165ZM7.3739 3.1313L11.5638 1.1002C11.6998 1.0342 11.8489 1 12 1C12.1511 1 12.3002 1.0342 12.4362 1.1002L21.9864 5.7298L14.0576 9.8149ZM23 7.4574L23 18.7574L15.5424 11.2998Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="qzp0p6tqe"/><path class="azi4_xmfs"/></g>`,
		"fallback": "keyline-icons:box-off-sharp-two-tone",
	});
}

export default Component;
