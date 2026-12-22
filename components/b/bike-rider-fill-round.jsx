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
		"content": `<style>.z3zs5cc6w {
  fill: currentColor;
  d: path("M14.158 3.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M11 18v-3.465l-5.555-3.703a1 1 0 0 1 .108-1.726l6-3a1 1 0 0 1 1.154.187L16.414 10H20a1 1 0 0 1 0 2h-4a1 1 0 0 1-.707-.293l-3.49-3.49l-3.815 1.907l4.567 3.044A1 1 0 0 1 13 14v4a1 1 0 0 1-2 0m-8.685-1.557a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114m12 0a4.001 4.001 0 0 1 7.37 3.114a4.001 4.001 0 0 1-7.37-3.114M6 19a1 1 0 1 0 0-2a1 1 0 0 0 0 2m12 0a1 1 0 1 0 0-2a1 1 0 0 0 0 2");
}
</style><path class="z3zs5cc6w"/>`,
		"fallback": "coolicons:bike-rider-fill-round",
	});
}

export default Component;
