import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mgkf4o9ra.css';
import '../../css/p/po7410n6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mgkf4o9ra"/><path class="po7410n6h"/></g>`,
		"fallback": "fmicon:shield-tick-broken",
	});
}

export default Component;
