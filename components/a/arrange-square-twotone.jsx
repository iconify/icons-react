import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/i/i6h_i6goy.css';
import '../../css/a/a6292eb_s.css';
import '../../css/a/a0-3j6bru.css';
import '../../css/c/cddfoacna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="fj-6xh4wb"><path class="i6h_i6goy"/><path class="a6292eb_s"/><path class="a0-3j6bru"/><path class="cddfoacna"/></g></g>`,
		"fallback": "fmicon:arrange-square-twotone",
	});
}

export default Component;
