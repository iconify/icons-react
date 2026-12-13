import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ac9sv3b4g {
  d: path("m20.2 17.75l7.2 4.39l-5.62 3.13l-7.2-4.37z");
}

.edfl8kbhg {
  d: path("m27.39 22.13l-3.12-1.86v-7.51l3.13 1.88z");
}

.frk9ecbze {
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--0-06px, 0.06px);
}

.glmk9qb5s {
  fill: var(--svg-color--16003a, #16003a);
}

.i8__6ibbb {
  stop-color: var(--svg-color--0074bd, #0074bd);
  stop-opacity: 0;
}

.ixpzitbdf {
  fill: var(--svg-color--ea2d2e, #ea2d2e);
  fill-rule: evenodd;
  d: path("M28.37 3.54s1.35 1.36-1.3 3.44c-2.09 1.67-.46 2.63 0 3.71c-1.22-1.12-2.12-2.1-1.51-3c.87-1.35 3.36-2 2.8-4.15");
}

.j85s7_bvm {
  stop-color: var(--svg-color--0074bd, #0074bd);
}

.jmcudktyt {
  stop-color: var(--svg-color--gray, gray);
  stop-opacity: 0;
}

.jxqi2jbpi {
  stroke: var(--svg-color--000, #000);
}

.o0o5j-b3y {
  d: path("m2.07 20.9l7.19 4.37v3.13l-7.19-4.38z");
}

.ot2dv6b9n {
  stroke-width: var(--svg-stroke-width--0-07px, 0.07px);
}

.q_iatac9n {
  stop-color: var(--svg-color--gray, gray);
}

.qydy5fbvc {
  fill: var(--svg-color--fff, #fff);
  stroke-width: var(--svg-stroke-width--0-07px, 0.07px);
  d: path("M9.27 28.4v-3.15l5.63-3.11l.61 3.13l5.64-3.13l.63 3.13l5.63-3.13v-7.5l2.18-1.25v15z");
}

.uw_sv9zfh {
  fill: var(--svg-color--991039, #991039);
}

.w_xp0obtf {
  fill: var(--svg-color--ea2d2e, #ea2d2e);
  fill-rule: evenodd;
  d: path("M27.67 9.77c.63.71-.17 1.38-.17 1.38s1.6-.82.87-1.86c-.7-.96-1.22-1.45 1.63-3.1c0 0-4.46 1.13-2.33 3.58");
}

.wbuaanb9w {
  d: path("m27.4 14.65l2.2-1.27l-3.14-1.87l-2.19 1.26z");
}

.wj3ofuebw {
  stroke-width: var(--svg-stroke-width--0-06px, 0.06px);
}

.wqcr0ub4m {
  fill: var(--svg-color--ffba39, #ffba39);
}

.ytzj6ab3f {
  width: 1.25px;
  height: 1.25px;
  x: 12.4px;
  y: 25.27px;
  ry: 0.31px;
}
</style><defs><linearGradient id="SVGf6h07dlE" x1="24.24" x2="27.43" gradientUnits="userSpaceOnUse"><stop class="j85s7_bvm"/><stop offset="1" class="i8__6ibbb"/></linearGradient><linearGradient id="SVGbYwFwdNU" x1="2.04" x2="9.3" href="#SVGf6h07dlE"/><linearGradient id="SVGKTi4YX4P" x1="24.24" x2="29.62" gradientUnits="userSpaceOnUse"><stop class="q_iatac9n"/><stop offset="1" class="jmcudktyt"/></linearGradient><linearGradient id="SVGiXnHEcxU" x1="-.02" x2="1.03" gradientUnits="objectBoundingBox" href="#SVGKTi4YX4P"/></defs><g class="jxqi2jbpi"><g class="ot2dv6b9n"><g class="glmk9qb5s"><path id="SVGiwjSLbTz" class="ac9sv3b4g"/></g><use x="-6.26" href="#SVGiwjSLbTz" class="wqcr0ub4m"/><use x="-12.5" href="#SVGiwjSLbTz" class="uw_sv9zfh"/></g><g class="wj3ofuebw"><path fill="url(#SVGf6h07dlE)" class="edfl8kbhg"/><path fill="url(#SVGKTi4YX4P)" class="wbuaanb9w"/><path fill="url(#SVGbYwFwdNU)" class="o0o5j-b3y"/></g><path class="qydy5fbvc"/></g><path class="w_xp0obtf"/><path class="ixpzitbdf"/><g fill="url(#SVGiXnHEcxU)" class="frk9ecbze"><rect id="SVGNrifkH3R" class="ytzj6ab3f"/><use x="12.51" href="#SVGNrifkH3R"/><use x="6.25" href="#SVGNrifkH3R"/></g>`,
		"fallback": "vscode-icons:file-type-plantuml",
	});
}

export default Component;
