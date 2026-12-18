import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q6a71hbuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q6a71hbuw"/><line x1="9" x2="15" y1="10.25" y2="10.25"/><line x1="9" x2="15" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:symbol-constant",
	});
}

export default Component;
