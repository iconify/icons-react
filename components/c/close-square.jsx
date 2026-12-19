import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ruxklj_0d.css';
import '../../css/p/p4dnzpbmh.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ruxklj_0d"/><path class="p4dnzpbmh"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:close-square",
	});
}

export default Component;
