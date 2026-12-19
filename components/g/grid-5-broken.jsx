import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzxol-ozf.css';
import '../../css/v/v910qkrbf.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mzxol-ozf"/><path class="v910qkrbf"/><path class="c9wiuybfl"/></g>`,
		"fallback": "fmicon:grid-5-broken",
	});
}

export default Component;
