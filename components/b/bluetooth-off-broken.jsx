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

.ba8i5jbnc {
  d: path("M14.9739 9.1781L13.6055 10.1498");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.hxkmyn9jf {
  d: path("M17.9109 17.9109C17.7081 18.3189 17.1589 18.7089 16.2634 19.3448L16.2633 19.3449L14.5253 20.5791L14.5247 20.5795C12.9811 21.6756 12.2092 22.2238 11.6047 21.9144C11 21.605 11 20.6618 11 18.7754V12L14.4498 14.4498");
}

.oagpnabue {
  d: path("M11 12L6 15.5");
}

.oe-k8ktaf {
  d: path("M11 12L6 8.5");
}

.xpa6z1s3z {
  d: path("M11 7.54438V5.22458C11 3.33818 11 2.39498 11.6047 2.08558C12.2093 1.77628 12.9813 2.32448 14.5253 3.42088L16.2633 4.65508L16.2633 4.65508C17.4211 5.47728 18 5.88838 18 6.45868C18 6.79388 17.8001 7.07408 17.4003 7.41498");
}
</style><g class="hntgybcog"><path class="xpa6z1s3z"/><path class="ba8i5jbnc"/><path class="hxkmyn9jf"/><path class="oagpnabue"/><path class="oe-k8ktaf"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:bluetooth-off-broken",
	});
}

export default Component;
