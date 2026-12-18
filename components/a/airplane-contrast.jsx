import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hsnaqvbxv.css';
import '../../css/j/j05ziqbbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hsnaqvbxv"/><path class="j05ziqbbn"/>`,
		"fallback": "pikaicons:airplane-contrast",
	});
}

export default Component;
