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
		"content": `<style>.bggrynbln {
  fill: currentColor;
  d: path("M18 2a1 1 0 0 1 1 1v1.593c1.67 1.753 2.999 3.915 3 6.407c0 1.582-.223 3.173-.783 4.658C19.548 20.078 15.531 21.999 11 22c-1.724 0-3.465-.219-5.092-.81c-1.437-.523-2.78-1.354-3.708-2.59a1 1 0 0 1-.149-.916l1-3a1 1 0 0 1 1.032-.681c1.264.106 2.547.058 3.786-.227C10.786 13.102 12.999 11.147 13 8V3a1 1 0 0 1 1-1Zm1 9a1 1 0 0 0-2 0a5.98 5.98 0 0 1-1.757 4.243A5.98 5.98 0 0 1 11 17a1 1 0 0 0 0 2a7.9 7.9 0 0 0 3.114-.629a8 8 0 0 0 2.543-1.714A7.98 7.98 0 0 0 19 11");
}
</style><path class="bggrynbln"/>`,
		"fallback": "coolicons:banana-fill-sharp",
	});
}

export default Component;
