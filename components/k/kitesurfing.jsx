import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mid7zccim.css';
import '../../css/v/vcu02ibun.css';
import '../../css/e/e6d13mbxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mid7zccim"/><circle class="vcu02ibun"/><path class="e6d13mbxy"/><line x1="11.5" x2="20.75" y1="20.25" y2="18.75"/></g>`,
		"fallback": "nodo:kitesurfing",
	});
}

export default Component;
