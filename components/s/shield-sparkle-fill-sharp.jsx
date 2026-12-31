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
		"content": `<style>.fybku9b6l {
  fill: currentColor;
  d: path("M21 6v4c-.001 5.712-3.495 9.647-8.594 11.914a1 1 0 0 1-.812 0C6.495 19.647 3.001 15.712 3 10V6a1 1 0 0 1 1-1c2.738-.001 5.246-1.185 7.4-2.8a1 1 0 0 1 1.2 0C14.754 3.815 17.262 4.999 20 5a1 1 0 0 1 1 1m-9 1a1 1 0 0 0-1 1c0 .363-.097.718-.25 1.046a3.5 3.5 0 0 1-.707.997a3.5 3.5 0 0 1-.997.707c-.328.153-.683.25-1.046.25a1 1 0 0 0 0 2c.363 0 .718.097 1.046.25c.371.175.709.415.997.707c.292.288.532.626.707.997c.153.328.25.683.25 1.046a1 1 0 0 0 2 0c0-.363.097-.718.25-1.046c.175-.371.415-.709.707-.997c.288-.292.626-.532.997-.707c.328-.153.683-.25 1.046-.25a1 1 0 0 0 0-2c-.363 0-.718-.097-1.046-.25a3.5 3.5 0 0 1-.997-.707a3.5 3.5 0 0 1-.707-.997A2.5 2.5 0 0 1 13 8a1 1 0 0 0-1-1");
}
</style><path class="fybku9b6l"/>`,
		"fallback": "coolicons:shield-sparkle-fill-sharp",
	});
}

export default Component;
