import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/r/r4_5fogar.css';
import '../../css/e/e725tiins.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><path class="r4_5fogar"/><path class="e725tiins"/></g>`,
		"fallback": "fmicon:call-calling-twotone",
	});
}

export default Component;
