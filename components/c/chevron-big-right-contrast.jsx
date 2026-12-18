import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/du8l99e2s.css';
import '../../css/k/ktf1s6csc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="du8l99e2s"/><path class="ktf1s6csc"/>`,
		"fallback": "pikaicons:chevron-big-right-contrast",
	});
}

export default Component;
