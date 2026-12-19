import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/t/t9hobebzt.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vzs3zzbns"/><path class="t9hobebzt"/><path class="c9wiuybfl"/></g>`,
		"fallback": "fmicon:grid-7-broken",
	});
}

export default Component;
