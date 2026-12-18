import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ljl0n5d7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ljl0n5d7b"/>`,
		"fallback": "nodo:key-settings",
	});
}

export default Component;
