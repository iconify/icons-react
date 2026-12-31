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
		"content": `<style>.au1eqacsw {
  fill: currentColor;
  d: path("M12 15.618V6.382l4.553-2.276c1.12-.56 2.457-.597 3.583-.034c.534.267.996.658 1.328 1.154C21.816 5.753 22 6.367 22 7v8c0 .633-.184 1.247-.536 1.774a3.44 3.44 0 0 1-1.328 1.154c-1.126.563-2.463.526-3.583-.034ZM10 7v6H5a3 3 0 0 1 0-6Zm0 8v4a3 3 0 1 1-6 0v-4Z");
}
</style><path class="au1eqacsw"/>`,
		"fallback": "coolicons:megaphone-fill-round",
	});
}

export default Component;
