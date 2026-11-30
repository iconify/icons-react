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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.pnsqrfbsg {
  d: path("M15.7998 19.8999H19.9998");
}

.tgq61ebpw {
  d: path("M17.8999 17.8V22");
}

.xycyexzzb {
  d: path("M4 6V18C4 20.2091 7.5817 22 12 22C12.4772 22 12.9447 21.9791 13.399 21.939M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6M4 6C4 3.7909 7.5817 2 12 2C16.4183 2 20 3.7909 20 6M20 6V15.4521M19.9999 12C19.9999 13.0171 19.2407 13.9455 17.9902 14.6513M15.6974 15.5481C14.5916 15.8368 13.3339 16 12 16C7.5817 16 4 14.2091 4 12");
  opacity: var(--svg-opacity--0-5, 0.5);
}
</style><g class="hntgybcog"><path class="xycyexzzb"/><path class="pnsqrfbsg"/><path class="tgq61ebpw"/></g>`,
		"fallback": "solar:database-plus-line-duotone",
	});
}

export default Component;
