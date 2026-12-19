import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jvhge_bcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jvhge_bcb"/>`,
		"fallback": "siunta:restock",
	});
}

export default Component;
