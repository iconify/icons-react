import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zggie-bju.css';
import '../../css/w/w-8ev8b8g.css';
import '../../css/v/vy4a331uk.css';
import '../../css/q/qd_-lobrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zggie-bju"/><path class="w-8ev8b8g"/><path class="vy4a331uk"/><path class="qd_-lobrj"/></g>`,
		"fallback": "fmicon:receipt-minus-broken",
	});
}

export default Component;
