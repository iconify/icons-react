import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1r_qwbhb.css';
import '../../css/i/ie5r39b5z.css';
import '../../css/f/fl0m9wbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n1r_qwbhb"/><path class="ie5r39b5z"/><path class="fl0m9wbat"/></g>`,
		"fallback": "fmicon:medal-star-twotone",
	});
}

export default Component;
