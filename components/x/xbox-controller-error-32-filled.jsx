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
		"content": `<style>.u-2_ee3ri {
  fill: currentColor;
  d: path("M24 14.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 0 1 0-15M24 25a1 1 0 1 0 0 2a1 1 0 0 0 0-2M19.168 5.04a4 4 0 0 1 2.77-.475l1.943.372h-.002a4 4 0 0 1 2.806 2.103c1.758 3.442 3.17 6.373 3.997 8.932A8.98 8.98 0 0 0 24 12.999c-4.62 0-8.424 3.481-8.939 7.963h-2.504c-.877 0-1.712.385-2.285 1.053a386 386 0 0 1-3.465 3.991c-1.037 1.173-2.985 1.427-4.151.085C.587 23.708.126 21.09.77 17.986c.625-3.012 2.305-6.565 4.542-10.945A4 4 0 0 1 8.118 4.94l1.942-.371a4 4 0 0 1 2.77.474l.872.511c.459.268.982.41 1.514.41h1.562c.532 0 1.055-.142 1.514-.41zM24 17a.75.75 0 0 0-.75.75v5.5a.75.75 0 0 0 1.5 0v-5.5A.75.75 0 0 0 24 17m-7.995-7a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="u-2_ee3ri"/>`,
		"fallback": "fluent:xbox-controller-error-32-filled",
	});
}

export default Component;
