import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uxh4amb8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uxh4amb8p"/>`,
		"fallback": "nodo:quarter-circle",
	});
}

export default Component;
