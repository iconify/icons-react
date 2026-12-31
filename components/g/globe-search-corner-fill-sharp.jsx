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
		"content": `<style>.vdw9urb2c {
  fill: currentColor;
  d: path("M14.949 10.261a6 6 0 0 0-1.96.739H9.017q.05-1.574.286-3.132c.192-1.252.476-2.503.951-3.68c.239-.592.528-1.185.947-1.672c.192-.223.48-.516.799-.516s.607.293.799.516c.501.582.831 1.334 1.09 2.046c.388 1.068.636 2.184.808 3.306q.183 1.19.252 2.393M8.824 2.513c-.437.84-.753 1.748-1.001 2.66c-.512 1.89-.746 3.874-.808 5.827H2.046a10.02 10.02 0 0 1 6.778-8.487m8.128 7.73c-.096-1.706-.328-3.419-.775-5.069c-.248-.913-.563-1.82-1-2.66A10.03 10.03 0 0 1 21.95 11h-2.938a6 6 0 0 0-2.06-.757m2.369 7.664l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414M2.045 13h4.973l.003.162l.063 1.13l.102 1.093l.14 1.051l.176 1.003l.21.952l.243.895l.276.836l.309.771l.29.595A10.03 10.03 0 0 1 2.045 13m15.65 3.689a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}
</style><path class="vdw9urb2c"/>`,
		"fallback": "coolicons:globe-search-corner-fill-sharp",
	});
}

export default Component;
