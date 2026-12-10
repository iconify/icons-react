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
		"content": `<style>.j2pb_euok {
  fill: currentColor;
  d: path("M23 14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3v1.5h.25a.75.75 0 0 1 .746.824l.004.051c0 .276-.349.625-.625.625h-3.75c-.276 0-.625-.349-.625-.625q0-.026.004-.05L16 23.25a.75.75 0 0 1 .75-.75H17V21h-3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM17.917 3.004A3.25 3.25 0 0 1 21 6.25V13h-1V6.25A2.25 2.25 0 0 0 17.75 4H6.25A2.25 2.25 0 0 0 4 6.25v11.5c0 .31.063.607.177.876l6.243-6.001a2.3 2.3 0 0 1 3.169-.018l.418.393H14a2 2 0 0 0-1.102.331a1.3 1.3 0 0 0-1.785.015l-6.342 6.096A2.24 2.24 0 0 0 6.25 20H12c0 .365.1.706.27 1H6.25A3.25 3.25 0 0 1 3 17.75V6.25a3.25 3.25 0 0 1 3.083-3.246L6.25 3h11.5zM15.5 6a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5m0 1a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="j2pb_euok"/>`,
		"fallback": "fluent:image-desktop-24-light",
	});
}

export default Component;
