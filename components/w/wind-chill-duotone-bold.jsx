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
		"content": `<style>.dv_d_iiwb {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M3 14h12a3 3 0 1 1 -3 3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.iem1pyb4w {
  d: path("M16 2v8m-4 0 8 -8");
}

.jwum2-9_a {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M16 2v8m-4 0 8 -8");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.lkcygn72w {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M4 20h10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.me6k632rv {
  d: path("M4 20h10");
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.v_33wotju {
  d: path("M3 14h12a3 3 0 1 1 -3 3");
}
</style><g class="s0phu2bbs"><path class="jwum2-9_a"/><path class="dv_d_iiwb"/><path class="lkcygn72w"/><path class="iem1pyb4w"/><path class="v_33wotju"/><path class="me6k632rv"/></g>`,
		"fallback": "iconmind:wind-chill-duotone-bold",
	});
}

export default Component;
