import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.whuy45bfc {
  fill: currentColor;
  d: path("M10.5 1A2.5 2.5 0 0 1 13 3.5v9a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 3 12.5v-9A2.5 2.5 0 0 1 5.5 1zM4.64 13.729c.244.17.54.271.86.271h5a1.5 1.5 0 0 0 1.5-1.5v-9q-.001-.177-.041-.343zM5.5 2A1.5 1.5 0 0 0 4 3.5v9q0 .175.04.34l7.317-10.57A1.5 1.5 0 0 0 10.5 2z");
}
</style><path class="whuy45bfc"/>`,
		"fallback": "fluent:rectangle-portrait-slash-16-regular",
	});
}

export default Component;
