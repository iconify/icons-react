import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc5v8kbon.css';
import '../../css/j/jwdhipbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gc5v8kbon"/><line x1="9" x2="10" y1="3" y2="3"/><line x1="3" x2="3" y1="9" y2="10"/><line x1="16" x2="16" y1="9" y2="10"/><line x1="9" x2="10" y1="16" y2="16"/><circle class="jwdhipbso"/><line x1="18.75" x2="21" y1="18.75" y2="21"/></g>`,
		"fallback": "nodo:zoom-area",
	});
}

export default Component;
