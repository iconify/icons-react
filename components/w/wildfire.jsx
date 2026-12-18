import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q70pah9jb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q70pah9jb"/>`,
		"fallback": "nodo:wildfire",
	});
}

export default Component;
