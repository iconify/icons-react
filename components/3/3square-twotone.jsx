import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d675g0bxe.css';
import '../../css/i/i7h1_i5gy.css';
import '../../css/x/xkqulkbud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d675g0bxe"/><path class="i7h1_i5gy"/><path class="xkqulkbud"/></g>`,
		"fallback": "fmicon:3square-twotone",
	});
}

export default Component;
