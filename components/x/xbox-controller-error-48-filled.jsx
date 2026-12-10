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
		"content": `<style>.ljnyhqbvn {
  fill: currentColor;
  d: path("M35 22c6.075 0 11 4.925 11 11s-4.925 11-11 11s-11-4.925-11-11s4.925-11 11-11m0 15.75a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5M28.863 8.79a5.76 5.76 0 0 1 3.992-.687l2.458.471l.322.072a5.74 5.74 0 0 1 3.711 2.96c2.633 5.176 4.696 9.51 5.787 13.254A12.98 12.98 0 0 0 35 20c-6.586 0-12.027 4.898-12.882 11.249h-3.583c-1.39 0-2.713.612-3.62 1.67c-.664.776-1.336 1.558-1.992 2.318l-1.905 2.19c-1.627 1.857-4.763 2.3-6.512.057c-2.534-3.252-2.993-6.815-2.06-11.007c.915-4.102 3.187-8.932 6.208-14.87l.158-.29a5.75 5.75 0 0 1 3.875-2.742l2.457-.472a5.76 5.76 0 0 1 3.992.688l.52.306a4.75 4.75 0 0 0 2.403.652h3.88c.844 0 1.675-.225 2.403-.652zM35 26a1 1 0 0 0-1 1v8a1 1 0 0 0 2 0v-8a1 1 0 0 0-1-1M24 15a2.001 2.001 0 0 0 0 4a2 2 0 0 0 0-4");
}
</style><path class="ljnyhqbvn"/>`,
		"fallback": "fluent:xbox-controller-error-48-filled",
	});
}

export default Component;
