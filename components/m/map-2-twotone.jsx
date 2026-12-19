import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i-r--m14x.css';
import '../../css/y/yd-vrw0wi.css';
import '../../css/c/chn6mibow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i-r--m14x"/><path class="yd-vrw0wi"/><path class="chn6mibow"/></g>`,
		"fallback": "fmicon:map-2-twotone",
	});
}

export default Component;
