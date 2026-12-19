import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o4tg6r2ad.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a40407g9k.css';
import '../../css/v/v54wj49kx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o4tg6r2ad secondary"/><g class="dt0cm9dhy primary"><path class="a40407g9k"/><path class="v54wj49kx"/></g>`,
		"fallback": "iconaut:filter-check-duo",
	});
}

export default Component;
