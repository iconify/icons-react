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
		"content": `<style>.t1_n564ao {
  fill: currentColor;
  d: path("M19.945 10H12V7a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h.804a1.002 1.002 0 0 1 .914 1.406a5 5 0 0 0-.328.644a4.8 4.8 0 0 0-.39 1.884v.024c-.011.395.06.788.208 1.154l.588 1.469a.997.997 0 0 1-.82 1.366a9 9 0 0 1-2.68-.109a8.99 8.99 0 0 1-7.124-7.084A9 9 0 1 1 19.945 10m-5.709 4.832A3 3 0 1 1 17 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 16 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M17.01 20a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Z");
}
</style><path class="t1_n564ao"/>`,
		"fallback": "coolicons:clock-help-fill-sharp",
	});
}

export default Component;
