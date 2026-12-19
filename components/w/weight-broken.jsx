import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i-ygqob7a.css';
import '../../css/f/fc589fk_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i-ygqob7a"/><path class="fc589fk_k"/></g>`,
		"fallback": "fmicon:weight-broken",
	});
}

export default Component;
