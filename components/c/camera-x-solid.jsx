import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uw49-ubdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uw49-ubdi"/>`,
		"fallback": "iconaut:camera-x-solid",
	});
}

export default Component;
