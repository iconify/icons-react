import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfasu5bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfasu5bsq"/><line x1="6.5" x2="6.5" y1="8" y2="10.5"/><line x1="10" x2="10" y1="8" y2="12"/><line x1="13.5" x2="13.5" y1="8" y2="10.5"/><line x1="17" x2="17" y1="8" y2="12"/></g>`,
		"fallback": "nodo:ruler",
	});
}

export default Component;
