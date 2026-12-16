import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vy25bznog.css';
import '../../css/l/l888ssy_d.css';
import '../../css/y/ydj9ilbxo.css';
import '../../css/f/f9yhj6bhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vy25bznog"/><circle class="l888ssy_d wm-s"/><circle class="wm-s ydj9ilbxo"/><circle class="f9yhj6bhg wm-s"/></g>`,
		"fallback": "withicons:mistletoe",
	});
}

export default Component;
