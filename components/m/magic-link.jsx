import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g4mlzebby.css';
import '../../css/y/y-goz0msp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g4mlzebby"/><path class="y-goz0msp"/></g>`,
		"fallback": "nodo:magic-link",
	});
}

export default Component;
