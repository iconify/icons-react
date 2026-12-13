import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xz--4oblu.css';
import '../../css/z/z6l4fsg8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xz--4oblu"/><path class="z6l4fsg8q"/></g>`,
		"fallback": "iconaut:flutter",
	});
}

export default Component;
