import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6h89bb-l.css';
import '../../css/o/oudp3c_xv.css';
import '../../css/i/iuenogdrb.css';
import '../../css/d/d31fz3s-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l6h89bb-l"/><path class="oudp3c_xv"/><path class="iuenogdrb"/><path class="d31fz3s-p"/></g>`,
		"fallback": "biskit:cash-3",
	});
}

export default Component;
