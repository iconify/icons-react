import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt2r5pbnd.css';
import '../../css/x/xf4greboa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xt2r5pbnd"/><path class="xf4greboa"/></g>`,
		"fallback": "nodo:badge-question",
	});
}

export default Component;
