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
		"content": `<style>.cl0fl6bkw {
  fill: currentColor;
  d: path("M11.293 1.293a1 1 0 0 1 1.414 0l1.5 1.5a.999.999 0 1 1-1.414 1.414L12 3.414l-.793.793a.999.999 0 1 1-1.414-1.414ZM6.929 5.656a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415L7.071 8.344c-.391.39-1.024.39-1.415 0a1 1 0 0 1 0-1.415Zm11.415 1.273c.39.391.39 1.024 0 1.415c-.391.39-1.024.39-1.415 0l-1.273-1.273a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0ZM1.293 12.707a1 1 0 0 1 0-1.414l1.5-1.5a.999.999 0 1 1 1.414 1.414L3.414 12l.793.793a.999.999 0 1 1-1.414 1.414Zm21.414-1.414a1 1 0 0 1 0 1.414l-1.5 1.5a1 1 0 1 1-1.414-1.414l.793-.793l-.793-.793a1 1 0 1 1 1.414-1.414ZM5.656 17.071a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0l1.273 1.273c.39.391.39 1.024 0 1.415c-.391.39-1.024.39-1.415 0Zm11.415 1.273c-.391.39-1.024.39-1.415 0a1 1 0 0 1 0-1.415l1.273-1.273a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415Zm-4.364 4.363a1 1 0 0 1-1.414 0l-1.5-1.5a1 1 0 1 1 1.414-1.414l.793.793l.793-.793a1 1 0 1 1 1.414 1.414Z");
}
</style><path class="cl0fl6bkw"/>`,
		"fallback": "coolicons:diamond-dashed-fill-sharp",
	});
}

export default Component;
