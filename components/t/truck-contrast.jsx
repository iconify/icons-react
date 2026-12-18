import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nur9po_9e.css';
import '../../css/s/sq_u8wbsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nur9po_9e"/><path class="sq_u8wbsb"/>`,
		"fallback": "pikaicons:truck-contrast",
	});
}

export default Component;
