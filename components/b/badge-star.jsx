import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xt2r5pbnd.css';
import '../../css/x/xrd65c3-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xt2r5pbnd"/><path class="xrd65c3-y"/></g>`,
		"fallback": "nodo:badge-star",
	});
}

export default Component;
