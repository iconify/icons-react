import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zln4qwbxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zln4qwbxe"/>`,
		"fallback": "nodo:alpha",
	});
}

export default Component;
