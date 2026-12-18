import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/edjv6vb5r.css';
import '../../css/m/mmysfpbgj.css';
import '../../css/b/bskiqbbud.css';
import '../../css/v/vz3a3-bkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="edjv6vb5r"/><path class="mmysfpbgj"/><path class="bskiqbbud"/><path class="vz3a3-bkk"/></g>`,
		"fallback": "biskit:cash-out",
	});
}

export default Component;
