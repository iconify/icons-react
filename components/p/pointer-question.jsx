import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cd8cftb1i.css';
import '../../css/x/xf4greboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cd8cftb1i"/><path class="xf4greboa"/></g>`,
		"fallback": "nodo:pointer-question",
	});
}

export default Component;
