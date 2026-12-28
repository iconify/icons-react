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
		"content": `<style>.ydm_y5bdv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M11.1259 2.5144C11.5069 1.8285 12.4931 1.8285 12.8741 2.5144L22.8727 20.5144C23.243 21.1809 22.761 22 21.9986 22L2.0014 22C1.239 22 0.757 21.1809 1.1273 20.5144ZM13.2075 10.4645L11.4925 9.4355L9.0925 13.4355C8.9993 13.5909 8.95 13.7688 8.95 13.95C8.95 14.5023 9.3977 14.95 9.95 14.95L12.2838 14.95L10.7925 17.4355L12.5075 18.4645L14.9075 14.4645C15.0007 14.3091 15.05 14.1312 15.05 13.95C15.05 13.3977 14.6023 12.95 14.05 12.95L11.7162 12.95Z");
}
</style><path clip-rule="evenodd" class="ydm_y5bdv"/>`,
		"fallback": "keyline-icons:triangle-zap-sharp-fill",
	});
}

export default Component;
