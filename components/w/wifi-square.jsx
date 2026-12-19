import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_l7qlrwh.css';
import '../../css/n/nyqlbs27s.css';
import '../../css/g/g685xl_fa.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="w_l7qlrwh"/><path class="nyqlbs27s"/><path class="g685xl_fa"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:wifi-square",
	});
}

export default Component;
