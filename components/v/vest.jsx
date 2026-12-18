import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rcsg1dgiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rcsg1dgiw"/><line x1="12" x2="12" y1="11.5" y2="19"/><line x1="7.75" x2="9.75" y1="15.25" y2="15.25"/><line x1="14.25" x2="16.25" y1="15.25" y2="15.25"/></g>`,
		"fallback": "nodo:vest",
	});
}

export default Component;
