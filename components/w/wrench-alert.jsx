import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c-n4xqb_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c-n4xqb_r"/>`,
		"fallback": "nodo:wrench-alert",
	});
}

export default Component;
