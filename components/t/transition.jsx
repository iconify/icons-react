import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><line x1="13.5" x2="10.5" y1="4.5" y2="19.5"/></g>`,
		"fallback": "nodo:transition",
	});
}

export default Component;
