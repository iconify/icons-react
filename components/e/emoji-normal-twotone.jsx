import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/q/ql5n6q7zi.css';
import '../../css/q/qkzh-pojr.css';
import '../../css/y/ydw7gxb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="ql5n6q7zi"/><path class="qkzh-pojr"/><path class="ydw7gxb8j"/></g>`,
		"fallback": "fmicon:emoji-normal-twotone",
	});
}

export default Component;
