import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fi8wtzbsr.css';
import '../../css/y/y66vqht-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fi8wtzbsr"/><path class="y66vqht-f"/></g>`,
		"fallback": "nodo:whiteboard",
	});
}

export default Component;
