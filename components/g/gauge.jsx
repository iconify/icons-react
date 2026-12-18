import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-l7nbcvx.css';
import '../../css/n/nxcjk5gco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-l7nbcvx"/><circle class="nxcjk5gco"/><line x1="13.25" x2="16.5" y1="12.75" y2="9.5"/></g>`,
		"fallback": "nodo:gauge",
	});
}

export default Component;
