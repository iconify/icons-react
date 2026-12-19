import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgygmreni.css';
import '../../css/w/wzo47nbfh.css';
import '../../css/x/xhys59bxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fgygmreni"/><path class="wzo47nbfh"/><path class="xhys59bxu"/></g>`,
		"fallback": "fmicon:slider-vertical-broken",
	});
}

export default Component;
