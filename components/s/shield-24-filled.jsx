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
		"content": `<style>.h2ayb_u-y {
  fill: currentColor;
  d: path("M12.01 22c-.07 0-.15-.01-.22-.03C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97A.8.8 0 0 1 12 22z");
}
</style><path class="h2ayb_u-y"/>`,
		"fallback": "fluent:shield-24-filled",
	});
}

export default Component;
