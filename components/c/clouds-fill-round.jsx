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
		"content": `<style>.u6aigmbae {
  fill: currentColor;
  d: path("M9.409 5.171a5.34 5.34 0 0 1 2.2-2.42a5.47 5.47 0 0 1 3.512-.643c1.928.29 3.511 1.557 4.181 3.395q.23.632.312 1.3a3.335 3.335 0 0 1-.947 6.53a1 1 0 1 1 0-2a1.333 1.333 0 0 0 0-2.666a1 1 0 0 1-1-1c-.001-.925-.242-1.829-.866-2.532a3.1 3.1 0 0 0-.896-.698a3.5 3.5 0 0 0-3.306.052c-.757.431-1.265 1.118-1.539 1.938a1 1 0 0 1-.949.684a2.11 2.11 0 0 0-2.022 1.503a1 1 0 0 1-1.916-.576a4.12 4.12 0 0 1 3.236-2.867m-4 8.666a5.34 5.34 0 0 1 2.2-2.42a5.48 5.48 0 0 1 3.512-.642c1.928.29 3.511 1.557 4.181 3.394q.23.633.312 1.301a3.333 3.333 0 0 1-.947 6.53H6.111a4.111 4.111 0 0 1-.702-8.163");
}
</style><path class="u6aigmbae"/>`,
		"fallback": "coolicons:clouds-fill-round",
	});
}

export default Component;
