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

.ecphaeb1l {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M15 14v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.giq5qlbej {
  d: path("M15 14v7");
}

.gpxnhxg6y {
  d: path("M7 5v7");
}

.j0h368bpl {
  d: path("M3 3v18h18V3");
}

.l_agrx4vc {
  d: path("M10 5v7");
}

.otdaw7b7h {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M10 5v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.rkw5arbmk {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M7 5v7");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.s0phu2bbs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.v79iaqbup {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M3 12h18");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.xrlw61b6l {
  stroke-width: var(--svg-stroke-width--5-5px, 5.5px);
  d: path("M3 3v18h18V3");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="s0phu2bbs"><path class="xrlw61b6l"/><path class="v79iaqbup"/><path class="rkw5arbmk"/><path class="otdaw7b7h"/><path class="ecphaeb1l"/><path class="j0h368bpl"/><path class="ae-e09b3w"/><path class="gpxnhxg6y"/><path class="l_agrx4vc"/><path class="giq5qlbej"/></g>`,
		"fallback": "iconmind:bookshelf-duotone-bold",
	});
}

export default Component;
