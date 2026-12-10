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

.f69ieebxq {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M3 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.g7c6_g9qq {
  d: path("M9 12v3");
}

.h1h08f6go {
  d: path("M15 12v3");
}

.oyxwnbbqv {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M15 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.qq15w8b8k {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M21 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.s9426ibpt {
  d: path("M3 7v10");
}

.v79iaqbup {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M3 12h18");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.yckoxcbzu {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M9 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.zb-4rhbsf {
  d: path("M21 7v10");
}
</style><g class="s0phu2bbs"><path class="v79iaqbup"/><path class="f69ieebxq"/><path class="yckoxcbzu"/><path class="oyxwnbbqv"/><path class="qq15w8b8k"/><path class="ae-e09b3w"/><path class="s9426ibpt"/><path class="g7c6_g9qq"/><path class="h1h08f6go"/><path class="zb-4rhbsf"/></g>`,
		"fallback": "iconmind:map-scale-duotone-bold",
	});
}

export default Component;
