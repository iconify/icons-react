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
		"content": `<style>.a-4dztb1w {
  d: path("M12 22V15");
}

.atooaxytb {
  d: path("M11.4561 8H15.063C17.2376 8 19.0005 9.7629 19.0005 11.9375V15C19.0005 15.1766 18.994 15.3517 18.9811 15.525");
}

.ayo73pbzj {
  d: path("M2 2L22 22");
}

.h6z00tbde {
  d: path("M14.291 3.6257L17.0005 2");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jv2gfdbcn {
  d: path("M17.8008 18.9202L19.6664 19.6664");
}

.mjbl-tbcw {
  d: path("M18.2181 18.2181C17.8964 18.8384 17.4846 19.4045 17 19.899");
}

.mt1f3h82i {
  d: path("M17.7793 9.08789L20.4994 7.99979");
}

.ny--19fgg {
  d: path("M6.19882 18.9202L3.49902 20.0001");
}

.p-g03twaz {
  d: path("M9.70852 3.6257L6.99902 2");
}

.p44zvobxz {
  d: path("M5 14H2");
}

.p8uotxb3o {
  d: path("M6.22098 9.08791L3.50098 7.99991");
}

.p9jimjvpz {
  d: path("M14 21.7101C13.3663 21.8987 12.695 22 12 22C8.134 22 5 18.866 5 15V11.9375C5 10.0534 6.3233 8.47839 8.0912 8.09119");
}

.v2njeqw1d {
  d: path("M19 14H22");
}

.vev6m9b8f {
  d: path("M16.5002 8.2706V7.5C16.5002 5.0147 14.4855 3 12.0002 3C10.491 3 9.15527 3.743 8.33887 4.8831");
}

.wre8oac1k {
  d: path("M7.5 7.5V8.2706");
}
</style><g class="hntgybcog"><path class="p9jimjvpz"/><path class="atooaxytb"/><path class="mjbl-tbcw"/><path class="vev6m9b8f"/><path class="wre8oac1k"/><path class="v2njeqw1d"/><path class="p44zvobxz"/><path class="h6z00tbde"/><path class="p-g03twaz"/><path class="jv2gfdbcn"/><path class="mt1f3h82i"/><path class="ny--19fgg"/><path class="a-4dztb1w"/><path class="p8uotxb3o"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:bug-off-broken",
	});
}

export default Component;
