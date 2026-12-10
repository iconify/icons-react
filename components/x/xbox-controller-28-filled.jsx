import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":28,"height":28};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.deeoh8bhd {
  fill: currentColor;
  d: path("M17.34 4.4a2.94 2.94 0 0 1 2.043-.352l1.927.37c.887.17 1.649.742 2.06 1.549c1.945 3.823 3.395 6.892 3.916 9.481c.264 1.311.298 2.534.022 3.694c-.279 1.165-.86 2.221-1.758 3.21c-.87.957-2.297.792-3.068-.082c-.728-.828-1.58-1.814-2.426-2.803a2.76 2.76 0 0 0-2.097-.967h-7.92c-.806 0-1.572.353-2.098.967a275 275 0 0 1-2.427 2.803c-.771.875-2.198 1.04-3.068.084c-.898-.99-1.48-2.046-1.758-3.211c-.276-1.16-.242-2.383.022-3.694c.52-2.589 1.971-5.657 3.917-9.48a2.94 2.94 0 0 1 2.06-1.55l1.927-.37c.7-.134 1.427-.01 2.042.352l.373.22c.423.248.904.379 1.394.379h3.148c.49 0 .972-.13 1.394-.379zM14 8.25a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5");
}
</style><path class="deeoh8bhd"/>`,
		"fallback": "fluent:xbox-controller-28-filled",
	});
}

export default Component;
