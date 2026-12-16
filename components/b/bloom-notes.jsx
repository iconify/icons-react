import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dmyfm9b5h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.341 20.244a4.48 4.48 0 0 0-5.5-3.143l-8.362 2.28v-8.666a4.48 4.48 0 0 0-8.958 0v8.666l-8.362-2.28a4.479 4.479 0 1 0-2.357 8.643l7.983 2.177l-4.633 6.856a4.478 4.478 0 0 0 3.707 6.987c1.437 0 2.85-.69 3.715-1.97L24 33.244l4.426 6.55a4.473 4.473 0 0 0 6.22 1.202a4.48 4.48 0 0 0 1.202-6.219l-4.633-6.856l7.983-2.177a4.48 4.48 0 0 0 3.143-5.5");
}
</style><path class="dmyfm9b5h"/>`,
		"fallback": "arcticons:bloom-notes",
	});
}

export default Component;
