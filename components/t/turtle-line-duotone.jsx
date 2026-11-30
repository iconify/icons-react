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

.i3tt_abar {
  d: path("M19.4004 12.25H19.4005");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.kz9f1tb-k {
  d: path("M12.2002 13.95L12.3002 17.05C12.3002 17.65 12.7002 18.15 13.3002 18.15H14.7002C15.3002 18.15 15.8002 17.65 15.7002 17.05L15.3002 13.95");
}

.nj_n4ubzg {
  d: path("M3.89961 13.95L2.09961 15.05");
}

.oed4rfh7v {
  d: path("M8.09961 13.95L8.89961 10.45M8.89961 10.45H12.0996M8.89961 10.45L6.96484 6.96826M12.0996 10.45L12.8996 13.95M12.0996 10.45L13.9984 7.03217");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.w10duabyr {
  d: path("M3.90039 13.95C3.90039 8.84998 6.90039 5.84998 10.5004 5.84998C14.1004 5.84998 16.7004 8.84998 16.7004 13.95H3.90039Z");
}

.xtqo9pbbj {
  d: path("M16.4219 11.243L18.6999 10.45C20.2999 9.85005 21.8999 10.85 21.8999 12.45C21.8999 14.05 20.4999 14.85 18.6999 14.55L16.6999 13.95");
}

.y0anp-3qv {
  d: path("M5.69991 13.95L5.29991 17.05C5.19991 17.65 5.69991 18.15 6.29991 18.15H7.69991C8.29991 18.15 8.69991 17.65 8.69991 17.05L8.79991 13.95");
}
</style><g class="hntgybcog"><path class="w10duabyr"/><path class="xtqo9pbbj"/><path class="nj_n4ubzg"/><path class="y0anp-3qv"/><path class="kz9f1tb-k"/><path class="i3tt_abar"/><path class="oed4rfh7v"/></g>`,
		"fallback": "solar:turtle-line-duotone",
	});
}

export default Component;
