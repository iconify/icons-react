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
		"content": `<style>.k1pck-bti {
  fill: currentColor;
  d: path("M22 17v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-.707-.293c-.524-.524-1.011-1.088-1.496-1.648a39 39 0 0 0-1.662-1.83a13.5 13.5 0 0 0-1.902-1.623A8.85 8.85 0 0 0 4 14.048V20a1 1 0 0 1-2 0V4a1 1 0 0 1 1.857-.514c1.358 2.261 3.017 4.357 5.038 6.062a17.75 17.75 0 0 0 6.378 3.49c.556.147 1.117.276 1.678.404c.566.128 1.134.256 1.693.411c1.008.28 2.128.669 2.8 1.518A2.6 2.6 0 0 1 22 17");
}
</style><path class="k1pck-bti"/>`,
		"fallback": "coolicons:high-heel-fill-sharp",
	});
}

export default Component;
