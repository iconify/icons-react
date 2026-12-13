import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g9lc89qqm.css';
import '../../css/l/l9z65i5xm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g9lc89qqm"/><path class="l9z65i5xm"/></g>`,
		"fallback": "iconaut:firefox",
	});
}

export default Component;
