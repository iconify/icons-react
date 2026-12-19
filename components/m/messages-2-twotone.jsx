import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r0h7ld3nw.css';
import '../../css/s/sqxxueb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r0h7ld3nw"/><path class="sqxxueb5v"/></g>`,
		"fallback": "fmicon:messages-2-twotone",
	});
}

export default Component;
