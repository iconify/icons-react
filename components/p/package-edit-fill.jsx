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
		"content": `<style>.f0k8szd9e {
  fill: currentColor;
  d: path("M7 3h10c1.348.001 2.357 1.478 2.894 2.553L20.618 7H3.382l.724-1.447C4.643 4.478 5.652 3.001 7 3m14 6v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9Zm-9.293 9.707L15 15.414a2 2 0 0 0 0-2.828L14.414 12a2 2 0 0 0-2.828 0l-3.293 3.293A1 1 0 0 0 8 16v2a1 1 0 0 0 1 1h2c.265 0 .52-.105.707-.293");
}
</style><path class="f0k8szd9e"/>`,
		"fallback": "coolicons:package-edit-fill",
	});
}

export default Component;
