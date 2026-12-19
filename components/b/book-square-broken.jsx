import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/f/f47cw98gv.css';
import '../../css/o/oyn4l9urr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="f47cw98gv"/><path class="oyn4l9urr"/></g>`,
		"fallback": "fmicon:book-square-broken",
	});
}

export default Component;
