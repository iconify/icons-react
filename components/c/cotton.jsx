import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/porpps_7c.css';
import '../../css/q/qi-wfdbpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="porpps_7c"/><path class="qi-wfdbpm"/><line x1="12" x2="12" y1="16.75" y2="21.25"/></g>`,
		"fallback": "nodo:cotton",
	});
}

export default Component;
