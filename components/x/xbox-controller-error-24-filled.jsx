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
		"content": `<style>.n8dh98brr {
  fill: currentColor;
  d: path("M17.5 11a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0 7.875a.625.625 0 1 0 0 1.25a.625.625 0 0 0 0-1.25M7.82 4.047a2.86 2.86 0 0 1 1.974.338l.558.325c.327.191.7.292 1.079.292h1.141c.38 0 .751-.101 1.078-.292l.558-.324a2.86 2.86 0 0 1 1.974-.338l1.384.264a2.86 2.86 0 0 1 2.003 1.499c1.288 2.513 2.316 4.644 2.899 6.499a6.5 6.5 0 0 0-11.441 3.62H9.404c-.624 0-1.22.274-1.629.749c-.78.905-1.585 1.833-2.274 2.61c-.74.835-2.129 1.017-2.962.06c-1.474-1.693-1.802-3.556-1.344-5.762c.446-2.14 1.642-4.666 3.237-7.777a2.86 2.86 0 0 1 2.004-1.5zM17.5 13a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 1 0v-4a.5.5 0 0 0-.5-.5M12 8a1.001 1.001 0 0 0 0 2a1 1 0 0 0 0-2");
}
</style><path class="n8dh98brr"/>`,
		"fallback": "fluent:xbox-controller-error-24-filled",
	});
}

export default Component;
