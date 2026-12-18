import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y4cgw4bzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y4cgw4bzz"/>`,
		"fallback": "nodo:loader-circle",
	});
}

export default Component;
