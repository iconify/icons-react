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
		"content": `<style>.d1zfw9cuc {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 14h12a3 3 0 1 1 -3 3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.iem1pyb4w {
  d: path("M16 2v8m-4 0 8 -8");
}

.me6k632rv {
  d: path("M4 20h10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.v_33wotju {
  d: path("M3 14h12a3 3 0 1 1 -3 3");
}

.wvw5gccnj {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M4 20h10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.zjq99wbht {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M16 2v8m-4 0 8 -8");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="nrj6p8qat"><path class="zjq99wbht"/><path class="d1zfw9cuc"/><path class="wvw5gccnj"/><path class="iem1pyb4w"/><path class="v_33wotju"/><path class="me6k632rv"/></g>`,
		"fallback": "iconmind:wind-chill-duotone-regular",
	});
}

export default Component;
