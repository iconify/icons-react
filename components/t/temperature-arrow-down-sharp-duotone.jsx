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
		"content": `<style>.em5ciyb5d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 6C3 3.2386 5.2386 1 8 1C10.7614 1 13 3.2386 13 6L13 11.101C14.282 12.4094 15 14.1682 15 16C15 19.866 11.866 23 8 23C4.134 23 1 19.866 1 16C1 14.1682 1.718 12.4094 3 11.101Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qj_hjsb6x {
  fill: currentColor;
  d: path("M9.5 16C9.5 16.8285 8.8285 17.5 8 17.5C7.1716 17.5 6.5 16.8285 6.5 16C6.5 15.1716 7.1716 14.5 8 14.5C8.8285 14.5 9.5 15.1716 9.5 16Z");
  stroke: none;
}

.td--3ll-x {
  d: path("M8 16L8 10M19 1L19 8M15.7071 4.7071L19 8L22.2929 4.7071");
}
</style><g class="gp_8x1bzb"><path class="em5ciyb5d"/><path class="td--3ll-x"/><path class="qj_hjsb6x"/></g>`,
		"fallback": "keyline-icons:temperature-arrow-down-sharp-duotone",
	});
}

export default Component;
