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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.h0twa5bal {
  d: path("M17.9109 17.9109C17.7081 18.3189 17.1589 18.7089 16.2633 19.3449L14.5253 20.5791C12.9813 21.6755 12.2093 22.2238 11.6047 21.9144C11 21.605 11 20.6618 11 18.7754V12L14.4498 14.4498");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.oagpnabue {
  d: path("M11 12L6 15.5");
}

.oe-k8ktaf {
  d: path("M11 12L6 8.5");
}

.q2ayqkbvu {
  d: path("M11 7.54438V5.22458C11 3.33818 11 2.39498 11.6047 2.08558C12.2093 1.77628 12.9813 2.32448 14.5253 3.42088L16.2633 4.65508C17.4211 5.47728 18 5.88838 18 6.45868C18 7.02908 17.4211 7.44018 16.2633 8.26238L13.6054 10.1498");
}
</style><g class="hntgybcog"><path class="q2ayqkbvu"/><path class="h0twa5bal"/><path class="oagpnabue"/><path class="oe-k8ktaf"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:bluetooth-off-linear",
	});
}

export default Component;
