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
		"content": `<style>.n_ekmibju {
  fill: currentColor;
  d: path("m13.168 5.445l1.445-2.168a1.69 1.69 0 0 1 2.782-.045l3.837 5.373A1.515 1.515 0 0 1 20 11h-.483l2.008 4.687A1.66 1.66 0 0 1 20 18h-2v3a1 1 0 0 1-2 0v-4a1 1 0 0 1 1-1h2.483l-2.402-5.606A.997.997 0 0 1 18 9h1.057l-3.029-4.24l-1.196 1.795a1 1 0 0 1-1.664-1.11m-1.603 6.449l1.882 3.764A1.618 1.618 0 0 1 12 18H9v3a1 1 0 0 1-2 0v-3H4a1.616 1.616 0 0 1-1.447-2.342l1.882-3.764a1.54 1.54 0 0 1-.902-.968a1.55 1.55 0 0 1 .19-1.313l2.89-4.336a1.67 1.67 0 0 1 2.774 0l2.89 4.336c.258.386.329.866.192 1.309c-.138.443-.473.8-.904.972");
}
</style><path class="n_ekmibju"/>`,
		"fallback": "coolicons:trees-fill",
	});
}

export default Component;
