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
		"content": `<style>.f23zukq1w {
  d: path("M7.9108 9.8931L12 12M12 12L16.0892 9.8931M12 12L12 16.6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.vxtye3bgg {
  stroke-opacity: 0.4;
  d: path("M8.7922 3.3891L11.0925 2.2178C11.6627 1.9274 12.3373 1.9274 12.9075 2.2178L15.2078 3.3891M19.2384 5.4415L20.9075 6.2914C21.5779 6.6328 22 7.3214 22 8.0737L22 9.95M22 14.05L22 15.9263C22 16.6786 21.5779 17.3672 20.9075 17.7086L19.2384 18.5585M15.2078 20.6109L12.9075 21.7822C12.3373 22.0726 11.6627 22.0726 11.0925 21.7822L8.7922 20.6109M4.7616 18.5585L3.0925 17.7086C2.4221 17.3672 2 16.6786 2 15.9263L2 14.05M2 9.95L2 8.0737C2 7.3214 2.4221 6.6328 3.0925 6.2914L4.7616 5.4415");
}
</style><g class="nrj6p8qat"><path class="vxtye3bgg"/><path class="f23zukq1w"/></g>`,
		"fallback": "keyline-icons:box-dashed-two-tone",
	});
}

export default Component;
