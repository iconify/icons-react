import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y-6ule63t.css';
import '../../css/a/aki8wbbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y-6ule63t"/><path class="aki8wbbny"/></g>`,
		"fallback": "iconaut:paypal",
	});
}

export default Component;
