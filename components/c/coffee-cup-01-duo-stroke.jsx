import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aq3fixbww.css';
import '../../css/k/ky7hjb8wt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aq3fixbww"/><path class="ky7hjb8wt"/>`,
		"fallback": "pikaicons:coffee-cup-01-duo-stroke",
	});
}

export default Component;
