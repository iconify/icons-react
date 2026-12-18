import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sh3e3bcew.css';
import '../../css/q/qj0uadb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sh3e3bcew"/><path class="qj0uadb9r"/>`,
		"fallback": "pikaicons:ufo-duo-stroke",
	});
}

export default Component;
