import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/napvxxxiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="napvxxxiq"/><line x1="5.5" x2="12.5" y1="12" y2="12"/></g>`,
		"fallback": "nodo:progress-bar",
	});
}

export default Component;
