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

.f3cebcb9d {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 3v18h18V3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.giq5qlbej {
  d: path("M15 14v7");
}

.gpxnhxg6y {
  d: path("M7 5v7");
}

.i-1606sla {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M15 14v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.j0h368bpl {
  d: path("M3 3v18h18V3");
}

.l_agrx4vc {
  d: path("M10 5v7");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uobmn7udv {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 12h18");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.uw6h7m3cq {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M7 5v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.xpwqby-1h {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M10 5v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="nrj6p8qat"><path class="f3cebcb9d"/><path class="uobmn7udv"/><path class="uw6h7m3cq"/><path class="xpwqby-1h"/><path class="i-1606sla"/><path class="j0h368bpl"/><path class="ae-e09b3w"/><path class="gpxnhxg6y"/><path class="l_agrx4vc"/><path class="giq5qlbej"/></g>`,
		"fallback": "iconmind:bookshelf-duotone-regular",
	});
}

export default Component;
