import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h93h9cblx.css';
import '../../css/r/r8-glbbsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h93h9cblx"/><path class="r8-glbbsi"/>`,
		"fallback": "pikaicons:eraser-line-duo-stroke",
	});
}

export default Component;
