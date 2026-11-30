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
		"content": `<style>.carbjn3yg {
  d: path("M12.5 14.9122C12.5 16.7071 11.0449 18.1622 9.25 18.1622C7.4551 18.1622 6 16.7071 6 14.9122C6 13.1173 7.4551 11.6622 9.25 11.6622C11.0449 11.6622 12.5 13.1173 12.5 14.9122Z");
}

.d9ic9bccx {
  d: path("M22.0001 14V13.5629C22.0001 11.8083 22.0001 10.931 21.6541 10.1541C21.3081 9.3772 20.656 8.7903 19.3518 7.6165L15.393 4.0537C14.2652 3.0386 13.7013 2.531 13.0093 2.2655C12.3174 2 11.5549 2 10.0299 2C6.23876 2 4.34316 2 3.17166 3.1716C2.51846 3.8247 2.22946 4.6999 2.10156 6");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.mf8pd3hnx {
  d: path("M2 10V14C2 17.7712 2 19.6569 3.1716 20.8284C4.3431 22 6.2288 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C21.4816 20.1752 21.7706 19.3001 21.8985 18");
}

.p2l-bobsr {
  d: path("M13 2.2627V5.0003C13 7.3573 13 8.5358 13.7322 9.2681C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58");
}

.rqwc3_b7v {
  d: path("M9.25 13.6124V14.8124L9.9 15.5624");
}
</style><g class="hntgybcog"><path class="p2l-bobsr"/><path class="mf8pd3hnx"/><path class="d9ic9bccx"/><path class="carbjn3yg"/><path class="rqwc3_b7v"/></g>`,
		"fallback": "solar:file-clock-broken",
	});
}

export default Component;
