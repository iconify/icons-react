import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xuj4s9hhz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xuj4s9hhz"/>`,
		"fallback": "nodo:data-transfer",
	});
}

export default Component;
