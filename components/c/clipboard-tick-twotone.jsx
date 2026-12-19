import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r4x9s9ziu.css';
import '../../css/l/l8-zwrtvm.css';
import '../../css/w/w_gzu9bub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r4x9s9ziu"/><path class="l8-zwrtvm"/><path class="w_gzu9bub"/></g>`,
		"fallback": "fmicon:clipboard-tick-twotone",
	});
}

export default Component;
