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
		"content": `<style>.onj5p0b0m {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414l-1.903-1.902c-.452.13-.92.196-1.39.195H7a5 5 0 0 1-5-5V6c0-.448.099-.889.292-1.293l-.999-1a.999.999 0 1 1 1.414-1.414m18.768 15.94L6.243 3H10c.265 0 .52.105.707.293L12.414 5H17a5 5 0 0 1 5 5v6a5 5 0 0 1-.525 2.233");
}
</style><path class="onj5p0b0m"/>`,
		"fallback": "coolicons:folder-off-fill-round",
	});
}

export default Component;
