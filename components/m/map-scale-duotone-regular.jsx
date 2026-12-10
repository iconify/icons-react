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
		"content": `<style>.ae-e09b3w {
  d: path("M3 12h18");
}

.g7c6_g9qq {
  d: path("M9 12v3");
}

.h1h08f6go {
  d: path("M15 12v3");
}

.jqp4d5bbv {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M15 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.lrdyfab4u {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.mezup7btv {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M9 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o43ikbc_w {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M21 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.s9426ibpt {
  d: path("M3 7v10");
}

.uobmn7udv {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 12h18");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.zb-4rhbsf {
  d: path("M21 7v10");
}
</style><g class="nrj6p8qat"><path class="uobmn7udv"/><path class="lrdyfab4u"/><path class="mezup7btv"/><path class="jqp4d5bbv"/><path class="o43ikbc_w"/><path class="ae-e09b3w"/><path class="s9426ibpt"/><path class="g7c6_g9qq"/><path class="h1h08f6go"/><path class="zb-4rhbsf"/></g>`,
		"fallback": "iconmind:map-scale-duotone-regular",
	});
}

export default Component;
