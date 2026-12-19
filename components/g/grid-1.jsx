import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/c/cgez51bru.css';
import '../../css/q/qha2xmbob.css';
import '../../css/q/qtoj5ih5j.css';
import '../../css/z/zh9rmeazc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="cgez51bru"/><path class="qha2xmbob"/><path class="qtoj5ih5j"/><path class="zh9rmeazc"/></g>`,
		"fallback": "fmicon:grid-1",
	});
}

export default Component;
