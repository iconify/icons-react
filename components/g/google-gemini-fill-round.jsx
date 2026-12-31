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
		"content": `<style>.jxw_sibco {
  fill: currentColor;
  d: path("M12 2a1 1 0 0 1 1 1c0 .894.338 1.76.754 2.538c.531.992 1.233 1.885 2.028 2.68s1.688 1.497 2.68 2.028c.778.416 1.644.754 2.538.754a1 1 0 0 1 0 2c-.894 0-1.76.338-2.538.754c-.992.531-1.885 1.233-2.68 2.028s-1.497 1.688-2.028 2.68C13.338 19.24 13 20.106 13 21a1 1 0 0 1-2 0c0-.894-.338-1.76-.754-2.538c-.531-.992-1.233-1.885-2.028-2.68s-1.688-1.497-2.68-2.028C4.76 13.338 3.894 13 3 13a1 1 0 0 1 0-2c.894 0 1.76-.338 2.538-.754c.992-.531 1.885-1.233 2.68-2.028s1.497-1.688 2.028-2.68C10.662 4.76 11 3.894 11 3a1 1 0 0 1 1-1");
}
</style><path class="jxw_sibco"/>`,
		"fallback": "coolicons:google-gemini-fill-round",
	});
}

export default Component;
