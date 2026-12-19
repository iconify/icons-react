import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ef6rhqobi.css';
import '../../css/n/n4b2l_bjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="ef6rhqobi"/><path class="n4b2l_bjv"/></g>`,
		"fallback": "fmicon:compass-broken",
	});
}

export default Component;
