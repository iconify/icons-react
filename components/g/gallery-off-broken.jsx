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

.b86rpkbpc {
  d: path("M18 8C18 9.1046 17.1046 10 16 10C14.8954 10 14 9.1046 14 8C14 6.8954 14.8954 6 16 6C17.1046 6 18 6.8954 18 8Z");
}

.hgv3kacsm {
  d: path("M22.0009 12.3544C22.0003 14.9804 21.9877 16.8489 21.6895 18.233");
}

.hjgg1hbjv {
  d: path("M2 12.5001L3.7516 10.9675C4.6629 10.1702 6.0363 10.2159 6.8925 11.0721L11.1822 15.3618C11.8694 16.0491 12.9512 16.1428 13.7464 15.5839L14.0446 15.3744C14.3247 15.1775 14.6291 15.0344 14.9443 14.9443");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ue43fsb3n {
  d: path("M5.76758 2.3113C7.21328 2 9.18718 2 12.0007 2C16.7147 2 19.0718 2 20.5362 3.4645C21.6442 4.5724 21.9139 6.1911 21.9796 8.9549");
}

.zlmdacclo {
  d: path("M20.5355 20.5356C19.0711 22.0001 16.714 22.0001 12 22.0001C7.2859 22.0001 4.9289 22.0001 3.4645 20.5356C2 19.0712 2 16.7141 2 12.0001C2 7.286 2 4.929 3.4645 3.4646");
}
</style><g class="hntgybcog"><path class="zlmdacclo"/><path class="ue43fsb3n"/><path class="hgv3kacsm"/><path class="b86rpkbpc"/><path class="hjgg1hbjv"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:gallery-off-broken",
	});
}

export default Component;
