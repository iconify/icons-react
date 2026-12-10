import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b061kbcwl {
  fill: currentColor;
  d: path("M15.995 30c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.111 4 16.005V7.258c0-.52.4-.95.92-1c.05 0 4.548-.43 10.565-4.108c.32-.2.72-.2 1.04 0C22.532 5.819 27.04 6.248 27.08 6.258c.52.04.92.48.92 1v8.747C28 26.121 16.785 29.8 16.315 29.95c-.1.03-.2.05-.3.05z");
}
</style><path class="b061kbcwl"/>`,
		"fallback": "fluent:shield-32-filled",
	});
}

export default Component;
