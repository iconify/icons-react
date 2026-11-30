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

.b1v2snmdp {
  d: path("M6.22098 9.08779L3.50098 7.99979");
}

.baqhfftfl {
  d: path("M14.29 3.6257L16.9996 2");
}

.cfb4shbiq {
  d: path("M9.71048 3.6257L7.00098 2");
}

.f7-vzobgk {
  d: path("M17.7998 18.9202L19.6672 19.6672");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.o7kl-vbyi {
  d: path("M18.2181 18.2181C17.0529 20.4649 14.7057 22 12 22C8.134 22 5 18.866 5 15V11.9375C5 10.0534 6.3233 8.47839 8.0912 8.09119");
}

.p44zvobxz {
  d: path("M5 14H2");
}

.r_rqp_btv {
  d: path("M6.1998 18.9203L3.5 20.0002");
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

.x5axn80ig {
  d: path("M17.7803 9.08789L20.5004 7.99979");
}
</style><g class="hntgybcog"><path class="atooaxytb"/><path class="o7kl-vbyi"/><path class="vev6m9b8f"/><path class="wre8oac1k"/><path class="v2njeqw1d"/><path class="p44zvobxz"/><path class="baqhfftfl"/><path class="cfb4shbiq"/><path class="f7-vzobgk"/><path class="x5axn80ig"/><path class="r_rqp_btv"/><path class="a-4dztb1w"/><path class="b1v2snmdp"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:bug-off-linear",
	});
}

export default Component;
