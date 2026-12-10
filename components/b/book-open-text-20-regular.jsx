import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.aw898ibvk {
  fill: currentColor;
  d: path("M8 3c.818 0 1.544.393 2 1c.456-.607 1.182-1 2-1h4.5A1.5 1.5 0 0 1 18 4.5v11a1.5 1.5 0 0 1-1.5 1.5H12a2.5 2.5 0 0 1-2-1c-.456.607-1.182 1-2 1H3.5A1.5 1.5 0 0 1 2 15.5v-11A1.5 1.5 0 0 1 3.5 3zM3.5 4a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5H8a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 8 4zM12 4a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 12 16h4.5a.5.5 0 0 0 .5-.5v-11a.5.5 0 0 0-.5-.5zm-4.5 7a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zm7.5 0a.5.5 0 0 1 0 1h-2.5a.5.5 0 0 1 0-1zM7.5 7a.5.5 0 0 1 0 1H5a.5.5 0 0 1 0-1zM15 7a.5.5 0 0 1 0 1h-2.5a.5.5 0 0 1 0-1z");
}
</style><path class="aw898ibvk"/>`,
		"fallback": "fluent:book-open-text-20-regular",
	});
}

export default Component;
