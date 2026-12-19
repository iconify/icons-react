import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w4swecqke.css';
import '../../css/l/l82lltb4z.css';
import '../../css/y/yfjgh6siq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w4swecqke"/><path class="l82lltb4z"/><path class="yfjgh6siq"/></g>`,
		"fallback": "fmicon:dislike-broken",
	});
}

export default Component;
