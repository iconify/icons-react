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

.iem1pyb4w {
  d: path("M16 2v8m-4 0 8 -8");
}

.m-cxx244e {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M3 14h12a3 3 0 1 1 -3 3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.me6k632rv {
  d: path("M4 20h10");
}

.nro21obgm {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M4 20h10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.v_33wotju {
  d: path("M3 14h12a3 3 0 1 1 -3 3");
}

.wgbyv9z-j {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M16 2v8m-4 0 8 -8");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="hntgybcog"><path class="wgbyv9z-j"/><path class="m-cxx244e"/><path class="nro21obgm"/><path class="iem1pyb4w"/><path class="v_33wotju"/><path class="me6k632rv"/></g>`,
		"fallback": "iconmind:wind-chill-duotone-thin",
	});
}

export default Component;
