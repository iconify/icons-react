import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zicdxebcx.css';
import '../../css/r/r2l0tfbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zicdxebcx"/><path class="r2l0tfbye"/></g>`,
		"fallback": "fmicon:receipt-square-broken",
	});
}

export default Component;
