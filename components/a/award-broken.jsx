import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9m0ztpsc.css';
import '../../css/g/gq1jjnbrf.css';
import '../../css/e/e-55ylbla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e9m0ztpsc"/><path class="gq1jjnbrf"/><path class="e-55ylbla"/></g>`,
		"fallback": "fmicon:award-broken",
	});
}

export default Component;
