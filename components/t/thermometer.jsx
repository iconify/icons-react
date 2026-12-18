import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dpvb92b8b.css';
import '../../css/q/qi_kosbhm.css';
import '../../css/i/ikfwtxb1w.css';
import '../../css/h/h5fs9hw_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dpvb92b8b"/><path class="qi_kosbhm"/><path class="ikfwtxb1w"/><path class="h5fs9hw_k"/></g>`,
		"fallback": "biskit:thermometer",
	});
}

export default Component;
