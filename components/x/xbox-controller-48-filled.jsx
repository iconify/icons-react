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
		"content": `<style>.i6bf1sbhf {
  fill: currentColor;
  d: path("M28.863 8.79a5.75 5.75 0 0 1 3.992-.687l2.458.471l.322.072a5.74 5.74 0 0 1 3.711 2.96c3.021 5.938 5.293 10.768 6.206 14.87c.934 4.193.475 7.756-2.06 11.008c-1.75 2.243-4.884 1.799-6.51-.058a545 545 0 0 1-3.897-4.506a4.77 4.77 0 0 0-3.622-1.671H18.536c-1.39 0-2.713.612-3.62 1.67c-.664.776-1.336 1.558-1.992 2.318l-1.905 2.19c-1.627 1.857-4.763 2.3-6.512.057c-2.534-3.252-2.993-6.815-2.06-11.008c.915-4.101 3.187-8.93 6.208-14.87l.158-.29a5.75 5.75 0 0 1 3.875-2.741l2.457-.472a5.75 5.75 0 0 1 3.992.688l.52.306a4.75 4.75 0 0 0 2.403.652h3.88a4.75 4.75 0 0 0 2.403-.652zM24.001 15A2 2 0 1 0 24 19a2 2 0 0 0 0-4.001");
}
</style><path class="i6bf1sbhf"/>`,
		"fallback": "fluent:xbox-controller-48-filled",
	});
}

export default Component;
