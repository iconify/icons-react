import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ejp5rzbnm.css';
import '../../css/z/zgnc8vwkq.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ejp5rzbnm"/><path class="zgnc8vwkq"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:trend-up",
	});
}

export default Component;
