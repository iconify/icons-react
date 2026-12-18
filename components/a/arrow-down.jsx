import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnd71l6wh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnd71l6wh"/>`,
		"fallback": "pikaicons:arrow-down",
	});
}

export default Component;
